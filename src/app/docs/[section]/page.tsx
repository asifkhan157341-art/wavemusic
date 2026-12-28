import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutDocumentationClient } from "@/components/AboutDocumentationClient";
import { ABOUT_DYNAMIC_SLUGS, ABOUT_PAGES_MAP } from "@/data/aboutData";

interface DocsSectionProps {
  params: Promise<{ section: string }>;
}

export function generateStaticParams() {
  return ABOUT_DYNAMIC_SLUGS.map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: DocsSectionProps): Promise<Metadata> {
  const { section } = await params;
  const page = ABOUT_PAGES_MAP[section];
  if (!page) {
    return { title: "Wave Docs — Wave Music" };
  }
  return {
    title: `${page.title} — Wave Docs`,
    description: page.intro,
  };
}

export default async function DocsSectionPage({ params }: DocsSectionProps) {
  const { section } = await params;
  const page = ABOUT_PAGES_MAP[section];
  if (!page) {
    notFound();
  }
  return <AboutDocumentationClient page={page} />;
}
