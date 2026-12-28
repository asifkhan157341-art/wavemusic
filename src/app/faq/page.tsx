import type { Metadata } from "next";
import { FaqClient } from "@/components/FaqClient";

export const metadata: Metadata = {
  title: "FAQ & Support — Wave Music",
  description:
    "Frequently asked questions and troubleshooting for Wave Music: playback, HLS audio, Google sync, Taste Setup, playlists, lyrics, Creator Studio uploads, PWA setup, and privacy.",
};

export default function FaqPage() {
  return <FaqClient />;
}
