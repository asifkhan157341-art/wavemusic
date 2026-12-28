import type { Metadata } from "next";
import { AccessibilityClient } from "@/components/AccessibilityClient";

export const metadata: Metadata = {
  title: "Accessibility Statement — Wave Music",
  description:
    "Wave Music Accessibility Statement: keyboard navigation, semantic ARIA support, synced lyrics alternatives, reduced motion preferences, known limitations, and how to report barriers.",
};

export default function AccessibilityPage() {
  return <AccessibilityClient />;
}
