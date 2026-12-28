import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us & Feedback — Wave Music",
  description:
    "Get in touch with Wave Music: official contact channels, feedback composer, bug reporting, Creator Studio support, and helpful documentation links.",
};

export default function ContactPage() {
  return <ContactClient />;
}
