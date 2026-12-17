import type { Metadata } from "next";
import { MarketingLink } from "@/components/marketing/marketing-link";
import { USCtaSection } from "@/components/us/cta-section";

export const metadata: Metadata = {
  title: "Modernizing Customer Digital Experience | Case study",
  description:
    "How a medium-sized electricity retailer defined a clear path to Tally’s next-generation digital platform, including web and mobile self-service and a migration plan for approximately 66,800 portal users.",
};

const sectors = ["Retail Energy", "Electricity"];

const discoveryAreas = [
  {
    title: "Discovery and assessment",
    body: "Platform capability assessments, customer journey analysis, business impact workshops and operational reviews.",
  },
  {
    title: "Architecture and integration",
    body: "Design for the target solution and its connectivity with billing, identity, payment and service processes.",
  },
  {
    title: "Migration planning",
    body: "A structured approach for migrating approximately 66,800 existing customer portal users while maintaining service continuity.",
  },
  {
    title: "Delivery roadmap",
    body: "UX designs, implementation schedules, operational policies, migration strategy and an implementation statement of work.",
  },
];

const solutionAreas = [
  {
    title: "Customer self-service",
    body: "Registration and secure login, account and profile management, billing and payment services, usage and meter information, and customer account tools.",
  },
  {
    title: "Modern digital channels",
    body: "A progressive web application, native iOS and Android applications, and customer experiences aligned with the retailer’s brand.",
  },
  {
    title: "Enterprise integration",
    body: "Integration with Tally’s billing platform, third party payment processor, and existing operational and customer service processes.",
  },
  {
    title: "Customer migration",
    body: "A planned transition from the existing portal environment, designed to maintain continuity and minimize disruption.",
  },
];

const outcomes = [
  {
    title: "Modern digital foundation",
    body: "A clear platform strategy aligned to the retailer’s future customer experience needs.",
  },
  {
    title: "Self-service capability",
    body: "Web and mobile channels designed to simplify how customers manage their energy accounts.",
  },
  {
    title: "Controlled migration",
    body: "A structured approach for approximately 66,800 existing portal users.",
  },
  {
    title: "Reduced delivery risk",
    body: "Collaborative discovery, architecture and planning completed before implementation.",
  },
  {
    title: "Future-ready foundation",
    body: "A scalable foundation for future digital services and customer experience enhancements.",
  },
  {
    title: "Operational continuity",
    body: "Managed services and operational support continuing alongside transformation.",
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

export default function ModernizingCustomerDigitalExperiencePage() {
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
              Modernizing Customer Digital Experience
            </h1>

            <p className="mt-[20px] text-[17px] leading-[1.75] text-fg2 max-w-[62ch] m-0">
              A medium-sized electricity retailer defined a clear path to
              Tally’s next-generation digital platform — including modern web
              and mobile self-service and a controlled migration for
              approximately 66,800 existing portal users.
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
                A medium-sized electricity retailer serving mass market
                customers wanted to modernize its customer-facing digital
                experience. The customer, already operating in a Tally-managed
                billing and online services environment, was seeking a clear
                path to Tally’s next-generation digital platform.
              </p>
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                The retailer needed to improve customer self-service, provide
                contemporary web and mobile experiences, integrate with existing
                billing, identity and payment systems, and create a scalable
                foundation for future enhancements. It also required a
                controlled implementation and migration path that minimized
                disruption and aligned with operational, regulatory and security
                requirements.
              </p>
            </div>

            <ArticleHeading id="pathway">
              A structured pathway to transformation
            </ArticleHeading>
            <p className="text-[16px] leading-[1.75] text-fg2 m-0 mb-[20px]">
              Tally and the retailer undertook a structured discovery and
              transformation program to ensure business, operational and
              technical requirements were thoroughly understood before
              implementation commenced. Using a collaborative workshop model,
              the teams assessed opportunities, validated requirements and
              defined a practical delivery approach balancing customer outcomes,
              operational efficiency and implementation risk.
            </p>
            <ul className="flex flex-col gap-[16px] list-none p-0 m-0">
              {discoveryAreas.map((area) => (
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
                Modernizing our digital experience while keeping day-to-day
                operations reliable requires a partner that understands both our
                technology and our business. Tally brings that understanding,
                helping us improve our web and mobile services through a
                structured approach that maintains continuity for our customers.
              </blockquote>
              <p className="mt-[20px] text-[13.5px] leading-[1.5] text-fg2 m-0">
                <strong className="font-semibold text-fg1">
                  Head of Information Technology, Electricity Retailer
                </strong>
              </p>
            </aside>

            <ArticleHeading id="solution">The solution</ArticleHeading>
            <p className="text-[16px] leading-[1.75] text-fg2 m-0 mb-[20px]">
              Tally is delivering a retailer-branded implementation of the
              Tally+ Mass Market Digital platform, designed to provide a modern
              self-service experience across web and mobile channels.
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

            <ArticleHeading id="partnership">
              Success through partnership
            </ArticleHeading>
            <div className="flex flex-col gap-[16px]">
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                In partnership with the retailer’s IT and operations staff,
                Tally is consistently meeting or exceeding all service KPIs
                requiring corrective action, demonstrating the maturity and
                stability of the ongoing service relationship.
              </p>
              <p className="text-[16px] leading-[1.75] text-fg2 m-0">
                The KPIs include delivery reporting across solution
                availability, incident and change management, backups,
                management reporting, billing operations, allocations and
                reconciliations, billing response times, and billing exception
                management.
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
