import BlogPostCard from "@/components/BlogCardPost";
import { db } from '@/lib/db/database';

export default async function Blog() {
  const entries = await db.query.posts.findMany({
    where: ({ published }, { eq }) => eq(published, true),
    orderBy: (p, { desc }) => [desc(p.createdAt)],
  });

  const processedEntries = entries.map((entry, index) => ({
    ...entry,
    href: `/blog/${entry.slug}`,
    image: entry.coverImage || `https://picsum.photos/400/300?${index}`,
  }));

  // const blogPosts = [
  //   {
  //     title: "My Journey into Software Development",
  //     description: "A personal account of how I got started in software development and the lessons I've learned along the way.",
  //     href: "#",
  //     stack: ["Personal", "Career"],
  //     image: "https://picsum.photos/800/400",
  //     isLarge: false,
  //     readingTime: "8 min"
  //   },
  //   {
  //     title: "Understanding Backend Architecture",
  //     description: "An in-depth look at backend architecture, including microservices, monoliths, and serverless approaches.",
  //     href: "#",
  //     stack: ["Technical", "Backend"],
  //     image: "https://picsum.photos/400/300",
  //     isLarge: false,
  //     readingTime: "10 min"
  //   },
  //   {
  //     title: "Top 10 Programming Languages in 2026",
  //     description: "A rundown of the most popular programming languages in 2026 and why they are trending.",
  //     href: "#",
  //     stack: ["Technical", "Trends"],
  //     image: "https://picsum.photos/400/300?2",
  //     isLarge: false,
  //     readingTime: "6 min"
  //   },
  //   {
  //     title: "How to Build a REST API with Node.js",
  //     description: "A step-by-step guide to building a RESTful API using Node.js and Express.",
  //     href: "#",
  //     stack: ["Technical", "Backend"],
  //     image: "https://picsum.photos/400/300?3",
  //     isLarge: true,
  //     readingTime: "12 min"
  //   }
  // ];

  return (
    <section className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 grid-flow-row-dense">
        {processedEntries.map((post) => (
          <BlogPostCard post={post} key={post.id} />
        ))}
        {processedEntries.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">
            No blog posts found. Please check back later.
          </p>
        )}
      </div>
    </section>
  );
}