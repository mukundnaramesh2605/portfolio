import type { Metadata } from "next";
import { CaseStudyLayout } from "@/components/case-study/layout";
import CaseStudy from "@/content/case-studies/repo-polisher.mdx";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: `${projects.repoPolisher.title} (${projects.repoPolisher.kind})`,
  description: projects.repoPolisher.summary,
  alternates: { canonical: `/work/${projects.repoPolisher.slug}` },
};

export default function RepoPolisherPage() {
  return (
    <CaseStudyLayout project={projects.repoPolisher} next={projects.rag}>
      <CaseStudy />
    </CaseStudyLayout>
  );
}
