import { db } from "@/lib/db/database";
import { posts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default async function BlogPostPage(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params;

  const post = await db.query.posts.findFirst({
    where: eq(posts.slug, slug),
  });

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-[#f7f7f7]/60 backdrop-blur-md dark:bg-[#0f0f10]/60 rounded-lg text-black dark:text-white">
      {/* Hero */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_40%)]" />

      <section className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-center">

          {/* Image container */}
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl md:w-[320px] shrink-0">
            <img
              src={post.coverImage!}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Text container */}
          <div className="flex flex-1 flex-col justify-center">
            {/* Metadata */}
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-black/50 dark:text-white/50">
              <span>
                {new Date(post.publishedAt!).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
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
              {post.description}
            </p>

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-32 pt-12 md:pt-20">
        <article className="prose prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </article>
      </section>
    </article>
  );
}