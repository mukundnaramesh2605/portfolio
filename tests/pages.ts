import { projects } from "../content/projects";

export const pages = [
  { name: "home", path: "/" },
  { name: "RAG case study", path: `/work/${projects.rag.slug}` },
  { name: "Repo Polisher case study", path: `/work/${projects.repoPolisher.slug}` },
] as const;

export const [, ragPage, polisherPage] = pages;
