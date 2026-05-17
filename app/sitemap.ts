import { MetadataRoute } from "next";
import { db } from "@/lib/db/database";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://ttomer.vercel.app";

  const staticRoutes = [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
    { url: `${baseUrl}/works`, lastModified: new Date() },
    { url: `${baseUrl}/about`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
  ];

  const publishedPosts = await db.query.posts.findMany({
    where: ({ published }, { eq }) => eq(published, true),
  });

  const blogRoutes = publishedPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt || post.createdAt!),
  }));

  return [...staticRoutes, ...blogRoutes];
}
