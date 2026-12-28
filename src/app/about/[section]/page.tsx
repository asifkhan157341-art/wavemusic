import { redirect, notFound } from "next/navigation";
import { ABOUT_DYNAMIC_SLUGS } from "@/data/aboutData";

interface LegacyAboutSectionProps {
  params: Promise<{ section: string }>;
}

export function generateStaticParams() {
  return ABOUT_DYNAMIC_SLUGS.map((section) => ({ section }));
}

export default async function LegacyAboutSectionRedirect({
  params,
}: LegacyAboutSectionProps) {
  const { section } = await params;
  if (!ABOUT_DYNAMIC_SLUGS.includes(section as (typeof ABOUT_DYNAMIC_SLUGS)[number])) {
    notFound();
  }
  redirect(`/docs/${section}`);
}
