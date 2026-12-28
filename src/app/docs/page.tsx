import type { Metadata } from "next";
import { AboutDocumentationClient } from "@/components/AboutDocumentationClient";
import { ABOUT_PAGES_MAP } from "@/data/aboutData";

export const metadata: Metadata = {
  title: "Wave Engineering Docs — Architecture, Libraries & Stack",
  description:
    "Explore Wave Music's technical architecture, React 19 Web Player modules, Express APIs, FastAPI ML bridge, MongoDB models, and package inventory.",
};

export default function DocsOverviewPage() {
  return <AboutDocumentationClient page={ABOUT_PAGES_MAP.overview} />;
}
