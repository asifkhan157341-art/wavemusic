import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocumentClient } from "@/components/LegalDocumentClient";
import { LEGAL_PAGES_MAP } from "@/data/legalPagesData";

interface LegalSlugProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(LEGAL_PAGES_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: LegalSlugProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = LEGAL_PAGES_MAP[slug];
  if (!doc) {
    return { title: "Legal — Wave Music" };
  }
  return {
    title: `${doc.title} — Wave Music`,
    description: doc.intro,
  };
}

export default async function LegalSlugPage({ params }: LegalSlugProps) {
  const { slug } = await params;
  const doc = LEGAL_PAGES_MAP[slug];
  if (!doc) {
    notFound();
  }
  return <LegalDocumentClient doc={doc} />;
}
