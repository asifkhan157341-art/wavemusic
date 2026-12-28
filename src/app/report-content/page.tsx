import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ReportContentClient } from "@/components/ReportContentClient";

export const metadata: Metadata = {
  title: "Report content on Wave Music",
  description:
    "Report content on Wave Music that violates our Platform Rules, intellectual property rights, or is otherwise illegal.",
};

export default function ReportContentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121212]" />}>
      <ReportContentClient />
    </Suspense>
  );
}
