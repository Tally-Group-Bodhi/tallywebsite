"use client";

import { motion } from "framer-motion";
import { MarketingLink } from "@/components/marketing/marketing-link";

export type CaseStudyCard = {
  slug: string;
  title: string;
  sectors: string[];
  results: string[];
  quote: string;
  attribution: string;
  href: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

export function CaseStudiesList({ studies }: { studies: CaseStudyCard[] }) {
  return (
    <section
      className="pt-[48px] pb-[80px] lg:pt-[56px] lg:pb-[96px]"
      aria-labelledby="case-studies-heading"
    >
      <div className="max-w-[1240px] mx-auto px-8">
        <h2 id="case-studies-heading" className="sr-only">
          Case studies
        </h2>

        {studies.length === 0 ? (
          <div
            role="status"
            className="border border-dashed border-stroke1 rounded-2xl bg-bg2 px-[24px] py-[48px] text-center"
          >
            <p className="text-base text-navy font-semibold m-0">
              No case studies to share right now
            </p>
            <p className="text-sm text-fg2 mt-[8px] m-0">
              We&apos;ll post customer stories here as they become available.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {studies.map((study, i) => (
              <motion.div
                key={study.slug}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
              >
                <CaseStudyCardItem study={study} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CaseStudyCardItem({ study }: { study: CaseStudyCard }) {
  return (
    <article className="group relative h-full bg-white border border-stroke1 rounded-2xl overflow-hidden flex flex-col transition-all hover:border-navy/30 hover:shadow-[0_12px_36px_rgba(44,54,93,0.10)]">
      <MarketingLink
        href={study.href}
        aria-label={`${study.title}: Read Their Story`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
      >
        <span className="sr-only">Read Their Story</span>
      </MarketingLink>

      <div className="p-[24px] flex flex-col flex-1">
        <h3 className="text-[18px] font-semibold leading-[1.4] tracking-[-0.01em] text-navy m-0">
          {study.title}
        </h3>

        <ul
          aria-label="Sectors"
          className="mt-[14px] flex flex-wrap gap-[8px] list-none p-0 m-0"
        >
          {study.sectors.map((sector) => (
            <li
              key={sector}
              className="inline-flex items-center px-[10px] py-[5px] rounded-full text-[11px] font-semibold tracking-[0.04em] text-navy bg-bg2 border border-stroke1"
            >
              {sector}
            </li>
          ))}
        </ul>

        <ul className="mt-[18px] flex flex-col gap-[8px] list-none p-0 m-0">
          {study.results.map((result) => (
            <li
              key={result}
              className="pl-[18px] relative text-[14px] leading-[1.6] text-fg2 before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-[7px] before:h-[7px] before:rounded-full before:border-[1.5px] before:border-turquoise before:bg-transparent"
            >
              {result}
            </li>
          ))}
        </ul>

        <blockquote className="mt-[20px] m-0 flex-1 border-l-[3px] border-turquoise pl-[14px]">
          <p className="text-[14px] leading-[1.65] text-fg1 italic m-0">
            &ldquo;{study.quote}&rdquo;
          </p>
          <footer className="mt-[10px] text-[12px] font-semibold text-fg2 not-italic">
            {study.attribution}
          </footer>
        </blockquote>

        <div className="mt-auto pt-[22px]">
          <span className="inline-flex items-center text-[14px] font-semibold text-turquoise">
            Read Their Story
          </span>
        </div>
      </div>
    </article>
  );
}
