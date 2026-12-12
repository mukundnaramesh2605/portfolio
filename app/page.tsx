import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { PathTimeline } from "@/components/path-timeline";
import { Principles } from "@/components/principles";
import { ReportSection } from "@/components/report-section";
import { Work } from "@/components/work";
import { sections, site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  sameAs: [site.linkedin, site.github],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <ReportSection {...sections.work} wide>
        <Work />
      </ReportSection>
      <ReportSection {...sections.method}>
        <Principles />
      </ReportSection>
      <ReportSection {...sections.path} wide>
        <PathTimeline />
      </ReportSection>
      <ReportSection {...sections.contact}>
        <Contact />
      </ReportSection>
    </>
  );
}
