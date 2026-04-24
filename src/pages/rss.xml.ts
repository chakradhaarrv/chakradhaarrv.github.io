import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = (await getCollection("posts", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: "Chakradhaar Viswatmula",
    description:
      "Writing by Chakradhaar Viswatmula — marketing ML, applied stats, and notes from work.",
    site: context.site ?? "https://chakradhaarrv.github.io",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description ?? "",
      pubDate: post.data.date,
      link: `/writing/${post.slug}/`,
    })),
  });
}
