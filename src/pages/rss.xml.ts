import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "@/data/profile";

export async function GET(context: APIContext) {
  const posts = await getCollection("writing");
  return rss({
    title: `${site.name}: writing`,
    description: "Engineering notes on testing AI systems.",
    site: context.site!,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.publishedAt,
      link: `/writing/${post.id}`,
      categories: post.data.tags,
    })),
  });
}
