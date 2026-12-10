import type { Metadata } from "next";
import { MarketingLink } from "@/components/marketing/marketing-link";
import { USCtaSection } from "@/components/us/cta-section";

export const metadata: Metadata = {
  title: "Modernizing Operations & Customer Experience with Tally+ | Case study",
  description:
    "How an electricity and gas retailer modernized billing, digital self-service, and customer operations with Tally+ while maintaining continuity for more than 120,000 accounts.",
};

const sectors = ["Retail Energy", "Electricity", "Gas"];

const outcomes = [
  {
    title: "Seamless migration",
    body: "The retailer moved into production on Tally+ while maintaining continuity for customers.",
  },
  {
    title: "Modern operating platform",
    body: "Billing, customer management and service delivery now sit on a secure foundation designed for future growth.",
  },
  {
    title: "Digital self-service",
    body: "Enhanced digital experiences provide more timely insight for customers and ease in managing their accounts.",
  },
  {
    title: "Operational efficiency",
    body: "The platform supports greater automation and a pathway to reduced cost-to-serve while maintaining service quality.",
  },
  {
    title: "AI-native pathway",
    body: "Adora AI creates a foundation for more proactive customer interactions and AI-enabled contact-center operations.",
  },
  {
    title: "Future innovation",
    body: "A scalable cloud-native ecosystem supports the retailer’s next phase of customer and operational transformation.",
  },
];

const solutionAreas = [
  {
    title: "Modern billing and customer operations",
    body: "Tally+ provides the operational foundation for customer management, billing and service delivery while supporting future innovation and automation opportunities.",
  },
  {
    title: "Digital customer experience",
    body: "Enhanced digital experiences and self-service capabilities help customers manage their accounts more easily while reducing reliance on traditional service channels.",
  },
  {
    title: "Sales and acquisition",
    body: "The partnership includes capabilities supporting sales and customer acquisition as part of the wider Tally+ ecosystem.",
  },
  {
    title: "Managed services",
    body: "Tally’s managed services capability supports the operation of the platform and the broader transformation program.",
  },
  {
    title: "AI-native customer engagement",
    body: "Through Adora AI, the retailer is modernizing customer interactions and creating a more proactive service model designed to improve customer experience and operational efficiency.",
  },
];

function ArticleHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="mt-[48px] mb-[18px] text-[24px] lg:text-[28px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy first:mt-0"
    >
      {children}
    </h2>
  );
}

export default function ModernizingOperationsCaseStudyPage() {
  return (
    <>
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 900px 600px at 15% 0%, rgba(0,210,162,0.06), transparent 60%), linear-gradient(to bottom, #F9F9FB 0%, #FFFFFF 100%)",
        }}
      >
        <div className="pt-[112px] lg:pt-[140px] pb-[12px] lg:pb-[16px]">
          <div className="max-w-[1240px] mx-auto px-8">
            <MarketingLink
              href="/insights/case-studies"
              className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-navy hover:text-turquoise transition-colors"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden
              >
                arrow_back
              </span>
              Back to all case studies
            </MarketingLink>
          </div>
        </div>

        <section className="relative pt-[24px] pb-[56px] lg:pt-[32px] lg:pb-[72px]">
          <div className="max-w-[1240px] mx-auto px-8">
            <ul
              aria-label="Sectors"
              className="flex flex-wrap gap-[8px] list-none p-0 m-0 mb-[24px]"
            >
              {sectors.map((sector) => (
                <li
                  key={sector}
                  className="inline-flex items-center px-[12px] py-[6px] rounded-full text-[12px] font-semibold tracking-[0.04em] text-navy bg-white border border-stroke1"
                >
                  {sector}
                </li>
              ))}
            </ul>

            <h1 className="text-[34px] lg:text-[52px] font-light leading-[1.15] tracking-[-0.025em] text-navy max-w-[24ch] m-0">
              Modernizing Operations &amp; Customer Experience with Tally+
            </h1>

            <p className="mt-[20px] text-[17px] leading-[1.75] text-fg2 max-w-[62ch] m-0">
              An electricity and gas retailer serving more than 120,000 customer
              accounts modernized billing, digital self-service, and customer
              operations with Tally+ while keeping service continuity through
              migration.
            </p>
          </div>
        </section>
      </div>

      <article className="bg-bg2 pt-[40px] pb-[80px] lg:pt-[48px] lg:pb-[96px]">
        <div className="max-w-[1240px] mx-auto px-8">
          <div className="max-w-[966px]">
            <ArticleHeading id="challenge">The challenge</ArticleHeading>
            <div className="flex flex-col gap-[16px]">
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                This electricity and gas retailer serves more than 120,000
                customer accounts supported by a centralized customer service
                team. The company has built its reputation as a challenger
                retailer, offering competitive products and a customer-focused
                approach to service.
              </p>
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                As customer expectations evolved and the utility sector became
                increasingly digital, the retailer needed a modern platform that
                could support future growth, modernize billing and customer
                management, improve digital self-service and enable greater
                automation across customer operations.
              </p>
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                The objective was broader than technology replacement. The
                retailer wanted to transform how customer operations were
                delivered, reduce cost-to-serve while maintaining service
                quality, and establish a scalable foundation for future
                innovation and AI adoption without disrupting existing customers
                during migration.
              </p>
            </div>

            <ArticleHeading id="why-tally">Why Tally</ArticleHeading>
            <div className="flex flex-col gap-[16px]">
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                The retailer selected Tally+ as the foundation for its next
                phase of growth and transformation. The partnership brings
                together billing, digital self-service, sales and acquisition
                capabilities, managed services and Tally’s Adora AI multi-agent
                platform within a single cloud-native ecosystem.
              </p>
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                This combination was designed to support operational efficiency
                and customer experience improvement while creating a pathway
                towards AI-native customer operations.
              </p>
            </div>

            <aside
              aria-label="Customer testimonial"
              className="mt-[48px] bg-white rounded-2xl p-[28px] lg:p-[32px] border border-stroke1"
            >
              <span
                className="material-symbols-outlined text-[32px] text-turquoise"
                aria-hidden
              >
                format_quote
              </span>
              <blockquote className="mt-[8px] m-0 text-[18px] lg:text-[20px] font-normal not-italic leading-[1.55] text-navy">
                Traditional CRMs were built for a different era –{" "}
                <strong className="font-bold">
                  manual, screen-driven, and not built to scale
                </strong>{" "}
                with the complexity our customers face today. Now live on
                Tally+, we’re moving toward a{" "}
                <strong className="font-bold">
                  genuinely AI-native way of running our contact center
                </strong>
                .
              </blockquote>
              <p className="mt-[20px] text-[13.5px] leading-[1.5] text-fg2 m-0">
                <strong className="font-semibold text-fg1">
                  CEO, Energy Retailer
                </strong>
              </p>
            </aside>

            <ArticleHeading id="solution">The solution</ArticleHeading>
            <p className="text-[16px] leading-[1.75] text-fg2 m-0 mb-[20px]">
              Tally worked with the retailer to deliver a modern retail platform
              spanning billing, digital customer engagement, sales and
              acquisition, managed services and future AI-enabled customer
              engagement.
            </p>
            <ul className="flex flex-col gap-[16px] list-none p-0 m-0">
              {solutionAreas.map((area) => (
                <li
                  key={area.title}
                  className="bg-white border border-stroke1 rounded-2xl p-[20px] lg:p-[24px]"
                >
                  <h3 className="text-[16px] font-semibold text-navy m-0">
                    {area.title}
                  </h3>
                  <p className="mt-[8px] text-[15px] leading-[1.7] text-fg2 m-0">
                    {area.body}
                  </p>
                </li>
              ))}
            </ul>

            <ArticleHeading id="transformation">
              Delivering a successful transformation
            </ArticleHeading>
            <div className="flex flex-col gap-[16px]">
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                The go-live marked the culmination of a multi-year partnership
                between the retailer and Tally. Throughout the program, both
                organizations worked closely to manage platform migration,
                customer onboarding and operational readiness while maintaining
                service continuity for customers.
              </p>
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                The successful production launch established a modern platform
                for future growth while minimizing disruption for customers and
                employees.
              </p>
            </div>

            <ArticleHeading id="outcomes">The outcomes</ArticleHeading>
            <ul className="flex flex-col gap-[14px] list-none p-0 m-0">
              {outcomes.map((outcome) => (
                <li
                  key={outcome.title}
                  className="pl-[22px] relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-[8px] before:h-[8px] before:rounded-full before:bg-turquoise"
                >
                  <p className="text-[16px] leading-[1.7] text-fg2 m-0">
                    <strong className="font-semibold text-navy">
                      {outcome.title}
                    </strong>
                    {" — "}
                    {outcome.body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-[64px] pt-[40px] border-t border-stroke1 flex flex-wrap items-center justify-between gap-[16px]">
              <MarketingLink
                href="/insights/case-studies"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-navy hover:text-turquoise transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden
                >
                  arrow_back
                </span>
                Back to all case studies
              </MarketingLink>
              <MarketingLink
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-[11px] rounded-lg text-sm font-semibold bg-navy text-white border border-navy hover:bg-navy-dark hover:border-navy-dark transition-all shadow-sm"
              >
                Book a demo
              </MarketingLink>
            </div>
          </div>
        </div>
      </article>

      <USCtaSection
        eyebrow="Next steps"
        title="Let's talk about how Tally+ can support your business."
        description="Reach out about operational challenges, market strategy, or platform-adoption plans."
      />
    </>
  );
}
