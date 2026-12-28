import type { Metadata } from "next";
import { JioSaavnHeroClient } from "@/components/JioSaavnHeroClient";

export const metadata: Metadata = {
  title: "Wave Music × JioSaavn Audio — Music Your Way",
  description:
    "Stream 8+ crore songs at 320 kbps with zero ads through Wave Music's JioSaavn Audio Engine integration.",
};

export default function JioSaavnAudioPage() {
  return <JioSaavnHeroClient />;
}
