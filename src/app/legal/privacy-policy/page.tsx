import type { Metadata } from "next";
import { PrivacyPolicyClient } from "@/components/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy — Wave Music",
  description:
    "Wave Music Privacy Policy: Learn how Wave Music processes personal data, protects audio streaming privacy, and puts you in control of your music taste.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
