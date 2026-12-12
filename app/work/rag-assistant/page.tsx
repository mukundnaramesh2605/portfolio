import type { Metadata } from "next";
import { CaseStudyLayout } from "@/components/case-study/layout";
import CaseStudy from "@/content/case-studies/rag-assistant.mdx";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: `${projects.rag.title} (${projects.rag.kind})`,
  description: projects.rag.summary,
  alternates: { canonical: `/work/${projects.rag.slug}` },
};

export default function RagAssistantPage() {
  return (
    <CaseStudyLayout project={projects.rag} next={projects.repoPolisher}>
      <CaseStudy />
    </CaseStudyLayout>
  );
}
