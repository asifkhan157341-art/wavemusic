import type { Metadata } from "next";
import { IntellectualPropertyClient } from "@/components/IntellectualPropertyClient";

export const metadata: Metadata = {
  title: "Wave Music Intellectual Property Policy — Wave Music",
  description:
    "How Wave Music handles copyright and trademark infringement claims, designated Copyright Agent notices, repeat infringer policies, and appeals.",
};

export default function IntellectualPropertyPolicyPage() {
  return <IntellectualPropertyClient />;
}
