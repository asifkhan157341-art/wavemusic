import type { Metadata } from "next";
import { AboutShowcaseClient } from "@/components/AboutShowcaseClient";

export const metadata: Metadata = {
  title: "About Wave Music — Weightless, Ad-Free Audio Streaming",
  description:
    "Discover Wave Music: 100% free high-fidelity streaming, 3-layer smart language taste engine, synced karaoke lyrics, and zero-ad privacy.",
};

export default function AboutPage() {
  return <AboutShowcaseClient />;
}
