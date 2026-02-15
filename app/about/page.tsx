import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "Product Leader with 10+ years building fintech B2B and API products. Head of Product at AZA Finance, leading teams across 15+ African markets.",
  openGraph: {
    title: "About Arnau Giró",
    description:
      "Product Leader with 10+ years building fintech B2B and API products in Africa.",
  },
};

function AboutSection({
  title,
  accentColor,
  children,
}: {
  title: string;
  accentColor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="about-section">
      <div className="flex flex-col md:flex-row gap-4 md:gap-0">
        <div className="md:w-[15%] shrink-0">
          <div
            className="section-divider"
            style={{ backgroundColor: accentColor }}
          />
          <h4
            className="font-normal font-[family-name:var(--font-slab)]"
            style={{ color: accentColor, fontSize: "28px" }}
          >
            {title}
          </h4>
        </div>
        <div className="md:w-[85%]">{children}</div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="about-page -mx-6 -mt-8">
      {/* Title section */}
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-0">
          {/* Left column: portrait */}
          <div className="md:w-[15%] shrink-0">
            <Image
              src="/images/arnau-portrait.png"
              alt="Arnau Giró"
              width={150}
              height={150}
              className="w-full max-w-[120px] h-auto"
            />
          </div>
          {/* Right column: name + social */}
          <div className="md:w-[85%]">
            <div className="flex items-center gap-4">
              <h1
                className="font-bold leading-tight"
                style={{ fontSize: "3rem", color: "#1a1a1a" }}
              >
                I&apos;m Arnau Gir&oacute;
              </h1>
              {/* Social links */}
              <div className="flex items-center gap-3">
                <a
                  href="https://x.com/arnaugiro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center"
                  aria-label="X"
                >
                  <svg
                    className="w-5 h-5"
                    fill="#1a1a1a"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/arnaugiro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center"
                  aria-label="LinkedIn"
                >
                  <svg
                    className="w-5 h-5"
                    fill="#1a1a1a"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content sections */}
      <div className="max-w-6xl mx-auto px-6">
        {/* Bio section */}
        <AboutSection title="Bio" accentColor="#e8488b">
          <div style={{ color: "#1a1a1a" }}>
            <h5 className="font-bold text-xl mb-3" style={{ color: "#1a1a1a" }}>
              Product Leader building fintech in Africa
            </h5>
            <p className="text-base mb-3 leading-relaxed">
              10+ years building fintech B2B and API products. Formed and led
              Product, Design and Data teams of 20+ people. Passionate about
              startups, crypto enthusiast and AI student.
            </p>
            <p className="text-base mb-3 leading-relaxed">
              I love the energy that comes with startups &ndash; the innovation
              and the disruption of the status quo, challenging how people live
              and work.
            </p>
            <p className="text-base mb-3 leading-relaxed">
              My focus is on African markets, where I see great potential over
              the next 50 years driven by the growing young population.
            </p>
            <p className="text-base mb-3 leading-relaxed">
              I believe crypto and stablecoins are financial game changers in
              emerging markets.
            </p>
            <p className="text-base mb-5 leading-relaxed">
              Currently exploring AI to capture this platform shift opportunity.
            </p>
            <p className="text-base mb-1">Experience in:</p>
            <ul className="text-base list-disc pl-4 space-y-0.5">
              <li>B2B fintech product development</li>
              <li>API strategy and implementation</li>
              <li>Leading product and design teams at scale</li>
              <li>Startup scaling and product leadership</li>
              <li>African market expansion and penetration</li>
            </ul>
          </div>
        </AboutSection>

        {/* Experience section */}
        <AboutSection title="Exp" accentColor="#43acf1">
          <div className="space-y-6" style={{ color: "#1a1a1a" }}>
            <div>
              <h5 className="font-bold text-xl mb-0.5" style={{ color: "#1a1a1a" }}>
                Head of Product | AZA Finance
              </h5>
              <p className="text-sm mb-0.5" style={{ color: "#999" }}>
                Oct 2019 &ndash; Dec 2025 &middot; Nairobi, Kenya
              </p>
              <p className="text-sm mb-3" style={{ color: "#999" }}>
                azafinance.com &middot; FX, Payments and Treasury for African
                markets
              </p>
              <p className="text-base mb-3 leading-relaxed">
                Leading Product, Design, and Data departments for
                Africa&apos;s leading B2B &amp; B2B2C cross-border payments
                platform. Responsible for product vision, strategy, and
                portfolio management across 15+ African markets, driving
                partnerships with blue-chip financial institutions.
              </p>
              <p className="text-base mb-1 font-medium">Key Achievements:</p>
              <ul className="text-base list-disc pl-4 space-y-0.5">
                <li>Scaled API product from inception to $300M monthly transaction volume with 500+ transactions/month</li>
                <li>Expanded market penetration across 5 core African markets from $100K to $10M in transaction value</li>
                <li>Successfully launched 10+ new African markets, establishing AZA as one of the continent&apos;s leading FX, payments and treasury solutions</li>
                <li>Enhanced OTC platform efficiency from 10% to 70% process automation, reducing operational costs by half</li>
                <li>Built and structured the Product division from the ground up, establishing processes, culture, and collaboration frameworks for 20+ product people</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-xl mb-0.5" style={{ color: "#1a1a1a" }}>
                Lead Product Manager | BitPesa
              </h5>
              <p className="text-sm mb-0.5" style={{ color: "#999" }}>
                Jan 2019 &ndash; Oct 2019 &middot; London, UK
              </p>
              <p className="text-sm mb-3" style={{ color: "#999" }}>
                bitpesa.co &middot; Blockchain-based cross-border payments in
                Africa
              </p>
              <p className="text-base mb-3 leading-relaxed">
                Led a 6-person Product and Analytics team, developing product
                strategy for Africa&apos;s pioneering blockchain-based payment
                platform. Managed end-to-end product portfolio and drove
                innovation initiatives during the company&apos;s expansion
                phase.
              </p>
              <p className="text-base mb-1 font-medium">Key Achievements:</p>
              <ul className="text-base list-disc pl-4 space-y-0.5">
                <li>Scaled team by 3x in one quarter while maintaining product velocity and quality standards</li>
                <li>Successfully relaunched TradeBFX product, expanding trading capabilities for institutional clients</li>
                <li>Established product management best practices and agile methodologies across the organisation</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-xl mb-0.5" style={{ color: "#1a1a1a" }}>
                Product Analytics Manager | BitPesa
              </h5>
              <p className="text-sm mb-0.5" style={{ color: "#999" }}>
                Oct 2017 &ndash; Dec 2018 &middot; London, UK
              </p>
              <p className="text-sm mb-3" style={{ color: "#999" }}>
                bitpesa.co &middot; Blockchain-based cross-border payments in
                Africa
              </p>
              <p className="text-base mb-3 leading-relaxed">
                Data architecture and analytics optimisation. Discovery and
                delivery using agile. Architected comprehensive data infrastructure and analytics
                optimisation strategies. Led discovery and delivery processes
                using agile methodologies to drive data-informed product
                decisions across the company.
              </p>
              <p className="text-base mb-1 font-medium">Key Achievements:</p>
              <ul className="text-base list-disc pl-4 space-y-0.5">
                <li>Created a robust data events ecosystem, enabling real-time analytics and business intelligence</li>
                <li>Led BFX product launch and internal tooling revamp, improving user experience and transaction efficiency</li>
                <li>Implemented advanced analytics frameworks that reduced decision-making cycles by 50%</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-xl mb-0.5" style={{ color: "#1a1a1a" }}>
                Product Owner | Bandit
              </h5>
              <p className="text-sm mb-0.5" style={{ color: "#999" }}>
                Jan 2016 &ndash; Aug 2017 &middot; Barcelona, Spain
              </p>
              <p className="text-sm mb-3" style={{ color: "#999" }}>
                bandit.io &middot; HR platform for top digital talent
              </p>
              <p className="text-base mb-3 leading-relaxed">
                Drove end-to-end product vision, discovery, and delivery for an
                innovative HR talent platform. Managed product backlog
                optimisation and prioritisation strategies focused and user
                retention and acquisition.
              </p>
              <p className="text-base mb-1 font-medium">Key Achievements:</p>
              <ul className="text-base list-disc pl-4 space-y-0.5">
                <li>Orchestrated successful Nubelo-to-Freelancer acquisition, managing user migration</li>
                <li>Launched Bandit platform from concept to market (web and mobile applications) with 100K+ registered users</li>
                <li>Developed growth hacking Chrome extensions that increased time-efficiency by 150%</li>
                <li>Integrated Salesforce CRM, improving lead conversion rates by 50% and overall sales team efficiency</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-xl mb-0.5" style={{ color: "#1a1a1a" }}>
                Product Manager | Nubelo
              </h5>
              <p className="text-sm mb-0.5" style={{ color: "#999" }}>
                Feb 2015 &ndash; Dec 2016 &middot; Barcelona, Spain
              </p>
              <p className="text-sm mb-3" style={{ color: "#999" }}>
                nubelo.com &middot; Freelance Marketplace
              </p>
              <p className="text-base mb-3 leading-relaxed">
                Managed product strategy for leading freelance marketplace
                serving 1M+ professionals globally. Conducted comprehensive
                benchmarking, user feedback analysis, and A/B testing to define
                and develop new functionalities across multiple device
                platforms.
              </p>
              <p className="text-base mb-1 font-medium">Key Achievements:</p>
              <ul className="text-base list-disc pl-4 space-y-0.5">
                <li>Executed a major strategic pivot integrating full-time job opportunities, triplicating the total addressable market</li>
                <li>Launched a hybrid mobile application (iOS and Android), achieving 100K+ downloads in the first year</li>
                <li>Introduced company review feature, improving platform trust scores by 100%</li>
                <li>Implemented data-driven product development processes that decreased time-to-market by 30%</li>
              </ul>
            </div>
          </div>
        </AboutSection>

        {/* Skills section */}
        <AboutSection title="Skills" accentColor="#f3e941">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-bold text-xl mb-2" style={{ color: "#1a1a1a" }}>
                Product Leadership
              </h5>
              <ul className="list-disc pl-4 space-y-1 text-base" style={{ color: "#1a1a1a" }}>
                <li>Agile Frameworks</li>
                <li>Goals Setting</li>
                <li>Product Org</li>
                <li>Product Portfolio</li>
                <li>Product Strategy</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-xl mb-2" style={{ color: "#1a1a1a" }}>
                Fintech Experience
              </h5>
              <ul className="list-disc pl-4 space-y-1 text-base" style={{ color: "#1a1a1a" }}>
                <li>APIs</li>
                <li>Crypto &amp; Blockchain</li>
                <li>FX &amp; Treasury</li>
                <li>Cross-border Payments</li>
                <li>B2B Space</li>
              </ul>
            </div>
          </div>
        </AboutSection>

      </div>
    </div>
  );
}
