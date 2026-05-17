import { db } from "@/lib/db/database";
import { posts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const publishedPost = await db.query.posts.findMany({
    where: ({ published }, { eq }) => eq(published, true),
  });

  return publishedPost.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  const post = await db.query.posts.findFirst({
    where: eq(posts.slug, slug),
  });

  return {
    title: `${post?.title} | Blog`,
    description:
      post?.description || post?.excerpt || "Software development articles.",
    openGraph: {
      images: post?.coverImage ? [post.coverImage] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;

  const post = await db.query.posts.findFirst({
    where: eq(posts.slug, slug),
  });

  if (!post || !post.published) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    image: post.coverImage,
    datePublished: post.publishedAt
      ? new Date(post.publishedAt).toISOString()
      : new Date(post.createdAt!).toISOString(),
    dateModified: new Date(post.createdAt!).toISOString(),
    description: post.description,
    author: {
      "@type": "Person",
      name: "Hector Morett",
      url: "https://ttomer.vercel.app",
    },
    publisher: {
      "@type": "Organization",
      name: "Hector Morett",
      logo: {
        "@type": "ImageObject",
        url: "https://ttomer.vercel.app/favicon.ico",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://ttomer.vercel.app/blog/${post.slug}`,
    },
  };

  return (
    <article className="min-h-screen bg-[#f7f7f7]/60 backdrop-blur-md dark:bg-[#0f0f10]/60 rounded-lg text-black dark:text-white">
      <script
        type="application/json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_40%)]" />

      <section className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-center">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl md:w-[320px] shrink-0">
            <Image
              priority
              src={post.coverImage!}
              alt={post.title}
              width={800}
              height={450}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Text container */}
          <div className="flex flex-1 flex-col justify-center">
            {/* Metadata */}
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-black/50 dark:text-white/50">
              <span>
                {post.publishedAt instanceof Date
                  ? post.publishedAt.toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                      day: "numeric",
                      timeZone: "UTC",
                    })
                  : "00/00/0000"}
              </span>

              <span>•</span>

              <span>{post.readingTime} min read</span>

              {post.stack && (
                <>
                  <span>•</span>

                  <span className="rounded-full bg-white/10 px-3 py-1">
                    {post.stack.join(" • ")}
                  </span>
                </>
              )}
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {post.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/70 dark:text-white/70 md:text-lg">
              {post.excerpt}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-32 pt-12 md:pt-20">
        <article className="prose prose-invert max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              img: ({ src, alt }) => {
                return (
                  <Image
                    src={src as string}
                    alt={alt || "Article embedded asset"}
                    sizes="(max-width: 768px) 100vw, 768px"
                    width={800}
                    height={450}
                    className="relative w-full aspect-video rounded-xl border border-black/5 dark:border-white/5 shadow-sm"
                    priority={false}
                  />
                );
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </article>
      </section>
    </article>
  );
}
