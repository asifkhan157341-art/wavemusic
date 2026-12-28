import type { Metadata } from "next";
import { CookiesPolicyClient } from "@/components/CookiesPolicyClient";

export const metadata: Metadata = {
  title: "Cookie Policy — Wave Music",
  description:
    "Wave Cookie Policy: How Wave Music uses strictly necessary and optional storage technologies and how to manage your preferences.",
};

export default function CookiesPolicyPage() {
  return <CookiesPolicyClient />;
}
