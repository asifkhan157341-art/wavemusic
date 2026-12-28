import type { Metadata } from "next";
import { TermsOfUseClient } from "@/components/TermsOfUseClient";

export const metadata: Metadata = {
  title: "Wave Music Terms of Use — Wave Music",
  description:
    "Terms and Conditions of Use governing access to Wave Music's ad-free streaming service, Creator Studio, User Content rules, support, and governing law.",
};

export default function EndUserAgreementPage() {
  return <TermsOfUseClient />;
}
