"use client";

import { useEffect, useSyncExternalStore } from "react";
import { WAVE_API_URL, WAVE_PLAYER_URL } from "@/lib/waveConfig";

export interface WaveProfileUser {
  id?: string;
  name: string;
  picture?: string;
}

const INFO_PROFILE_STORAGE_KEY = "wave_info_profile";
const INFO_EXPLICIT_LOGOUT_KEY = "wave_info_logged_out";
const listeners = new Set<() => void>();
let cachedSnapshotKey = "__init__";
let cachedSnapshotUser: WaveProfileUser | null = null;
let bridgeStarted = false;

function emitAuthChange() {
  listeners.forEach((listener) => listener());
}

function decodeHashProfile(): WaveProfileUser | null {
  if (typeof window === "undefined") return null;
  try {
    const hash = window.location.hash || "";
    const match = hash.match(/wave_profile=([^&]+)/);
    if (!match || !match[1]) return null;

    const b64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64.padEnd(b64.length + ((4 - (b64.length % 4)) % 4), "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const jsonStr = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(jsonStr);

    if (parsed && typeof parsed.name === "string" && parsed.name.trim()) {
      const cleanProfile: WaveProfileUser = {
        name: parsed.name.trim(),
        picture: typeof parsed.picture === "string" ? parsed.picture.trim() : "",
      };
      localStorage.removeItem(INFO_EXPLICIT_LOGOUT_KEY);
      localStorage.setItem(INFO_PROFILE_STORAGE_KEY, JSON.stringify(cleanProfile));
      const cleanHash = hash
        .replace(/(^#|&)wave_profile=[^&]+/g, "")
        .replace(/^&/, "#");
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search + (cleanHash === "#" ? "" : cleanHash)
      );
      return cleanProfile;
    }
  } catch {
    // Ignore malformed hash payloads gracefully.
  }
  return null;
}

function readStoredWaveUser(): WaveProfileUser | null {
  if (typeof window === "undefined") return null;
  try {
    const isLoggedIn = localStorage.getItem("wave_logged_in") === "true";
    const rawMain = localStorage.getItem("wave_auth_user");
    const userNameFallback = localStorage.getItem("wave_user_name") || "";
    const userImgFallback = localStorage.getItem("wave_user_img") || "";
    const rawInfo = localStorage.getItem(INFO_PROFILE_STORAGE_KEY);

    const nextKey = `${isLoggedIn}|${rawMain ?? ""}|${userNameFallback}|${userImgFallback}|${rawInfo ?? ""}`;
    if (nextKey === cachedSnapshotKey) {
      return cachedSnapshotUser;
    }

    let resolved: WaveProfileUser | null = null;
    if (isLoggedIn && rawMain) {
      const parsed = JSON.parse(rawMain);
      const name = (parsed?.name || parsed?.username || userNameFallback || "").trim();
      const picture = (
        parsed?.picture ||
        parsed?.profile_image ||
        parsed?.avatar ||
        userImgFallback ||
        ""
      ).trim();
      if (name) {
        resolved = { id: parsed?.id || parsed?.userId, name, picture };
      }
    }

    if (!resolved && rawInfo) {
      const parsed = JSON.parse(rawInfo);
      if (parsed && typeof parsed.name === "string" && parsed.name.trim()) {
        resolved = {
          name: parsed.name.trim(),
          picture: typeof parsed.picture === "string" ? parsed.picture.trim() : "",
        };
      }
    }

    cachedSnapshotKey = nextKey;
    cachedSnapshotUser = resolved;
    return resolved;
  } catch {
    cachedSnapshotKey = "";
    cachedSnapshotUser = null;
    return null;
  }
}

function isTrustedOpenerOrigin(origin: string): boolean {
  if (!origin) return false;
  try {
    if (origin === window.location.origin) return true;
    const expectedOrigin = new URL(WAVE_PLAYER_URL).origin;
    if (origin === expectedOrigin) return true;
    const url = new URL(origin);
    return url.hostname === "localhost" || url.hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

function ensureAuthBridge() {
  if (bridgeStarted || typeof window === "undefined") return;
  bridgeStarted = true;

  const fromHash = decodeHashProfile();
  if (fromHash) {
    emitAuthChange();
  }

  window.addEventListener("message", (event: MessageEvent) => {
    if (!isTrustedOpenerOrigin(event.origin)) return;
    const data = event.data;
    if (!data || typeof data !== "object") return;

    if (data.type === "WAVE_AUTH_PROFILE" || data.type === "WAVE_AUTH_SUCCESS") {
      const incoming = data.user;
      if (incoming && typeof incoming.name === "string" && incoming.name.trim()) {
        const cleanProfile: WaveProfileUser = {
          name: incoming.name.trim(),
          picture: (incoming.picture || incoming.profile_image || "").trim(),
        };
        try {
          localStorage.removeItem(INFO_EXPLICIT_LOGOUT_KEY);
          localStorage.setItem(INFO_PROFILE_STORAGE_KEY, JSON.stringify(cleanProfile));
        } catch {}
      } else {
        try {
          localStorage.removeItem(INFO_PROFILE_STORAGE_KEY);
        } catch {}
      }
      emitAuthChange();
    } else if (data.type === "WAVE_AUTH_LOGOUT") {
      try {
        localStorage.removeItem(INFO_PROFILE_STORAGE_KEY);
      } catch {}
      emitAuthChange();
    }
  });

  if (typeof BroadcastChannel !== "undefined") {
    try {
      const channel = new BroadcastChannel("wave_auth_sync");
      channel.onmessage = (event) => {
        if (event.data?.type === "AUTH_STATE_CHANGED") {
          emitAuthChange();
        }
      };
    } catch {}
  }

  window.addEventListener("storage", (e: StorageEvent) => {
    if (
      e.key === "wave_auth_user" ||
      e.key === "wave_logged_in" ||
      e.key === INFO_PROFILE_STORAGE_KEY
    ) {
      emitAuthChange();
    }
  });

  if (window.opener && !window.opener.closed) {
    try {
      window.opener.postMessage({ type: "WAVE_INFO_REQUEST_PROFILE" }, "*");
    } catch {}
  }

  if (!readStoredWaveUser() && localStorage.getItem(INFO_EXPLICIT_LOGOUT_KEY) !== "true") {
    fetch(`${WAVE_API_URL}/api/auth/session`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated && data?.user?.name) {
          const cleanProfile: WaveProfileUser = {
            id: data.user.id || data.user.userId,
            name: String(data.user.name).trim(),
            picture: String(data.user.profile_image || data.user.picture || "").trim(),
          };
          localStorage.removeItem(INFO_EXPLICIT_LOGOUT_KEY);
          localStorage.setItem(INFO_PROFILE_STORAGE_KEY, JSON.stringify(cleanProfile));
          emitAuthChange();
        }
      })
      .catch(() => {});
  }
}

function subscribeAuth(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getClientAuthSnapshot(): WaveProfileUser | null {
  return readStoredWaveUser();
}

function getServerAuthSnapshot(): WaveProfileUser | null {
  return null;
}

function subscribeClientReady() {
  return () => {};
}

export function useWaveAuth() {
  useEffect(() => {
    ensureAuthBridge();
    const fromHash = decodeHashProfile();
    if (fromHash) {
      emitAuthChange();
    }
  }, []);

  const ready = useSyncExternalStore(
    subscribeClientReady,
    () => true,
    () => false
  );
  const user = useSyncExternalStore(
    subscribeAuth,
    getClientAuthSnapshot,
    getServerAuthSnapshot
  );

  const logout = () => {
    try {
      localStorage.setItem(INFO_EXPLICIT_LOGOUT_KEY, "true");
      localStorage.removeItem(INFO_PROFILE_STORAGE_KEY);
      localStorage.removeItem("wave_auth_user");
      localStorage.removeItem("wave_logged_in");
      localStorage.removeItem("wave_user_name");
      localStorage.removeItem("wave_user_img");
      fetch(`${WAVE_API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      }).catch(() => {});
      if (typeof BroadcastChannel !== "undefined") {
        const ch = new BroadcastChannel("wave_auth_sync");
        ch.postMessage({ type: "AUTH_STATE_CHANGED", user: null });
        ch.close();
      }
    } catch {}
    emitAuthChange();
  };

  return {
    user,
    isAuthenticated: Boolean(user),
    ready,
    logout,
  };
}
