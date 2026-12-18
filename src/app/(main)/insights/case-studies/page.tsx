import type { Metadata } from "next";
import { USCtaSection } from "@/components/us/cta-section";
import {
  CaseStudiesList,
  type CaseStudyCard,
} from "@/components/us/insights/case-studies-list";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "See how energy retailers modernize operations, customer experience, and digital self-service with Tally+.",
};

const caseStudies: CaseStudyCard[] = [
  {
    slug: "modernizing-customer-digital-experience",
    title: "Modernizing Customer Digital Experience",
    sectors: ["Retail Energy", "Electricity"],
    results: [
      "Established a clear roadmap for modernizing digital customer experience",
      "Designed enhanced web and mobile self-service capabilities",
      "Developed a structured migration plan for approximately 66,800 existing portal users",
    ],
    quote:
      "Modernizing our digital experience while keeping day-to-day operations reliable requires a partner that understands both our technology and our business. Tally brings that understanding.",
    attribution: "Head of Information Technology, Electricity Retailer",
    href: "/insights/case-studies/modernizing-customer-digital-experience",
  },
  {
    slug: "modernizing-operations-customer-experience",
    title: "Modernizing Operations & Customer Experience with Tally+",
    sectors: ["Retail Energy", "Electricity", "Gas"],
    results: [
      "Completed migration to Tally+ while maintaining customer continuity",
      "Improved customer experience through enhanced digital self-service",
      "Increased automation and created a pathway to lower cost-to-serve",
    ],
    quote:
      "Traditional CRMs were built for a different era – manual, screen-driven, and not built to scale with the complexity our customers face today. Now live on Tally+, we’re moving toward a genuinely AI-native way of running our contact center.",
    attribution: "CEO, Energy Retailer",
    href: "/insights/case-studies/modernizing-operations-customer-experience",
  },
];

export default function USCaseStudiesPage() {
  return (
    <>
      <section
        className="relative overflow-hidden pt-[120px] pb-[56px] lg:pt-[160px] lg:pb-[80px] border-b border-stroke1"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 15% 0%, rgba(0,210,162,0.06), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        <div className="max-w-[1240px] mx-auto px-8">
          <h1 className="text-[36px] lg:text-[56px] font-light leading-[1.1] tracking-[-0.025em] text-navy max-w-[26ch] m-0">
            Case studies
          </h1>
          <p className="mt-[20px] text-[17px] leading-[1.75] text-fg2 max-w-[60ch] m-0">
            See how energy retailers modernize operations, customer experience,
            and digital self-service with Tally+.
          </p>
        </div>
      </section>

      <CaseStudiesList studies={caseStudies} />

      <USCtaSection
        eyebrow="Next steps"
        title="Let's talk about how Tally+ can support your business."
        description="Reach out about operational challenges, market strategy, or platform-adoption plans."
      />
    </>
  );
}
