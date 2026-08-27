import type { MetadataRoute } from "next";
import { questions } from "@/data/questions";
import { articles } from "@/data/community";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.thevisakh.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/expertise",
    "/projects",
    "/knowledge",
    "/community",
    "/community/questions",
    "/community/ask",
    "/community/engineers",
    "/community/tags",
    "/contact",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const questionRoutes = questions.map((q) => ({
    url: `${siteUrl}/community/questions/${q.id}`,
    lastModified: new Date(q.date),
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${siteUrl}/knowledge/${a.id}`,
    lastModified: new Date(a.date),
  }));

  return [...staticRoutes, ...questionRoutes, ...articleRoutes];
}
