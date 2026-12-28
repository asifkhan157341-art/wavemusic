import type { Metadata } from "next";
import { TipsAndTricksClient } from "@/components/TipsAndTricksClient";

export const metadata: Metadata = {
  title: "Wave Music Tips & Tricks — Complete Page-by-Page Guide",
  description:
    "Learn how to master every Wave Music page: search tips, creating playlists, adding songs, Home recommendations, synced lyrics, Creator Studio uploads, and verified keyboard shortcuts.",
};

export default function TipsAndTricksPage() {
  return <TipsAndTricksClient />;
}
