import BlogPostCard from "@/components/BlogCardPost";

export default function Blog() {
  const blogPosts = [
    {
      title: "My Journey into Software Development",
      description: "A personal account of how I got started in software development and the lessons I've learned along the way.",
      href: "#",
      stack: ["Personal", "Career"],
      image: "https://picsum.photos/800/400",
      isLarge: true,
      readingTime: "8 min"
    },
    {
      title: "Understanding Backend Architecture",
      description: "An in-depth look at backend architecture, including microservices, monoliths, and serverless approaches.",
      href: "#",
      stack: ["Technical", "Backend"],
      image: "https://picsum.photos/400/300",
      isLarge: false,
      readingTime: "10 min"
    },
    {
      title: "Top 10 Programming Languages in 2026",
      description: "A rundown of the most popular programming languages in 2026 and why they are trending.",
      href: "#",
      stack: ["Technical", "Trends"],
      image: "https://picsum.photos/400/300?2",
      isLarge: false,
      readingTime: "6 min"
    },
    {
      title: "How to Build a REST API with Node.js",
      description: "A step-by-step guide to building a RESTful API using Node.js and Express.",
      href: "#",
      stack: ["Technical", "Backend"],
      image: "https://picsum.photos/400/300?3",
      isLarge: false,
      readingTime: "12 min"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 grid-flow-row-dense">
        {blogPosts.map((post) => (
          <BlogPostCard post={post} key={post.title} />
        ))}
      </div>
    </section>
  );
}