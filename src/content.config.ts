import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** The sentence on the project card. Text in **double asterisks** is the bold metric. */
    outcome: z.string(),
    featured: z.boolean(),
    order: z.number(),
    publishedAt: z.date(),
    role: z.string(),
    domain: z.string(),
    headlineMetric: z.string(),
    stack: z.array(z.string()).min(3).max(6),
    repoUrl: z.url(),
    demoUrl: z.url().optional(),
    hasTraceExplorer: z.boolean(),
    costProfile: z.object({ latency: z.string(), cost: z.string(), hardware: z.string() }),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.date(),
    tags: z.array(z.string()).min(1),
  }),
});

export const collections = { projects, writing };
