import type { Metadata } from "next";
import { DownloadClient } from "@/components/DownloadClient";

export const metadata: Metadata = {
  title: "Download Wave Music — Get Desktop App & Mobile Preview",
  description:
    "Download Wave Music for Windows, Mac, and PC. Official native mobile app coming soon to Google Play and Apple App Store. Play millions of lossless songs everywhere.",
};

export default function DownloadPage() {
  return <DownloadClient />;
}
