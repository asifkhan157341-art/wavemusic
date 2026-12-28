"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { LegalSubNav } from "@/components/LegalSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import type { LegalPageContent } from "@/data/legalPagesData";

interface LegalDocumentClientProps {
  doc: LegalPageContent;
}

export function LegalDocumentClient({ doc }: LegalDocumentClientProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      <Navbar />
      <LegalSubNav />

      <main className="flex-1 bg-white">
        <article className="max-w-[1170px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
          <div className="max-w-[920px]">
            <h1 className="text-[36px] sm:text-[48px] font-black tracking-[-0.03em] leading-[1.1] text-black">
              {doc.title}
            </h1>
            <p className="text-[15px] text-[#181818] mt-3 mb-7">
              {doc.effectiveDate}
            </p>

            <nav aria-label="Document sections" className="mb-8">
              <ul className="space-y-2.5 text-[15.5px]">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[#117a37] hover:underline font-medium"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-9">
              {doc.intro}
            </p>

            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-8 mb-10">
                <h2 className="text-[26px] sm:text-[30px] font-black tracking-[-0.02em] text-black mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc pl-6 space-y-2">
                      {section.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <p className="text-[15.5px] text-[#222222] mt-8 mb-4">
              We hope you enjoy Wave Music!
            </p>
            <p className="text-[15.5px] text-[#222222] font-medium">
              &copy; Wave Music.
            </p>
          </div>
        </article>
      </main>

      <LegalFooter />
      <ScrollToTopButton />
    </div>
  );
}
