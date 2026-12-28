import type { Metadata } from "next";
import { HowItWorksClient } from "@/components/HowItWorksClient";

export const metadata: Metadata = {
  title: "How Wave Music Works — Streaming Pipeline, ML Engine & Cloud Sync",
  description:
    "Understand how Wave Music works end-to-end: 4-step adaptive streaming pipeline, WaveMusicML Phase 2 engine, 3-layer language detection, and local-first cloud sync.",
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
