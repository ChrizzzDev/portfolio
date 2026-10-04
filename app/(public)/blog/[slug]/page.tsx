import { db } from "@/lib/db/database";
import { posts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MdxCodeBlock } from "@/components/MdxCodeBlock";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { materialDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Metadata } from "next";
import Link from "next/link";
import { Terminal, ArrowLeft, CalendarDays, Clock, Tag } from "lucide-react";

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
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const post = await db.query.posts.findFirst({
    where: eq(posts.slug, slug),
  });

  if (!post || !post.published) {
    notFound();
  }

  return {
    title: post.title,
    description: post.description || post.excerpt || "Software development articles.",
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description || post.excerpt || "Software development articles.",
      url: `/blog/${post.slug}`,
      images: post.coverImage ? [post.coverImage] : [],
    },
  };
}

function formatDate(date: Date | null | undefined) {
  if (!date) return "00/00/0000";
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

const languages: Record<string, string> = {
  "ts": "typescript",
  "js": "javascript",
  "go": "golang",
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
  const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <article className="max-w-6xl mx-auto px-6 py-10 space-y-10">
      <script
        type="application/json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />

      {/* Terminal header */}
      <header className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
          <Terminal size={14} />
          <span>DIR://ROOT/PUBLIC_NODE/{post.slug}</span>
        </div>
        <div className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-bold">
          NODE_ID: {post.slug}
        </div>
      </header>

      {/* Hero */}
      <section className="relative rounded-[32px] overflow-hidden border border-black/5 dark:border-white/5 min-h-[20rem] flex items-end">
        {post.coverImage && (
          <>
            <Image
              priority
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover -z-10"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 -z-10" />
          </>
        )}

        <div className="w-full p-8 md:p-12 space-y-6">
          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono text-white/60">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={12} />
              {formatDate(post.publishedAt)}
            </span>
            {post.readingTime && (
              <span className="flex items-center gap-1.5">
                <Clock size={12} />
                {post.readingTime}M READ
              </span>
            )}
            {post.tags && post.tags.length > 0 && (
              <span className="flex items-center gap-1.5">
                <Tag size={12} />
                {post.tags.join(", ")}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-4xl">
            {post.title}
          </h1>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-sm md:text-base text-white/70 max-w-2xl leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {/* Stack */}
          {post.stack && post.stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {post.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full bg-white/10 font-mono text-[10px] text-white/80 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article content */}
      <section className="max-w-3xl mx-auto w-full">
        <div className="glass-card">
          <article className="prose prose-sm sm:prose-base dark:prose-invert max-w-none prose-neutral">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ src, alt }) => {
                  if (!src) return null;
                  return (
                    <Image
                      src={src as string}
                      alt={alt || "Article embedded asset"}
                      sizes="(max-width: 768px) 100vw, 768px"
                      width={800}
                      height={450}
                      className="relative w-full aspect-video rounded-xl border border-black/5 dark:border-white/5 shadow-sm my-8"
                    />
                  );
                },
                code: ({ className, children, ...props }) => {
                  const match = /language-(\w+)/.exec(className || '');
                  if (match) {
                    let cleanCode = String(children).trim();

                    if (cleanCode.startsWith('`') && cleanCode.endsWith('`')) {
                      cleanCode = cleanCode.slice(1, -1);
                    }

                    cleanCode = cleanCode.replace(/\n$/, "");
                    const detectedLanguage = match[1].toLowerCase();
                    const finalLanguage = languages[detectedLanguage] || detectedLanguage;

                    return (
                      <div className="my-6 rounded-xl overflow-hidden border border-black/5 dark:border-white/5">
                        <div className="flex items-center gap-2 px-4 py-2 bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5">
                          <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                            <span className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                          </div>
                          <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider ml-2">
                            {match[1]}
                          </span>
                        </div>
                        <MdxCodeBlock cleanCode={cleanCode} language={finalLanguage} />
                      </div>
                    );
                  }
                  return (
                    <code
                      className="px-1.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 font-mono text-sm text-blue-600 dark:text-blue-400"
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => <>{children}</>,
                h2: ({ children, ...props }) => (
                  <h2
                    className="flex items-center gap-3 !font-bold tracking-tight border-b border-black/5 dark:border-white/10 pb-3 !mt-12 !mb-6"
                    {...props}
                  >
                    <span className="w-1 h-6 rounded-full bg-blue-500/50 shrink-0" />
                    {children}
                  </h2>
                ),
                h3: ({ children, ...props }) => (
                  <h3
                    className="flex items-center gap-2.5 !font-semibold !mt-8 !mb-4"
                    {...props}
                  >
                    <span className="w-0.5 h-4 rounded-full bg-blue-400/40 shrink-0" />
                    {children}
                  </h3>
                ),
                blockquote: ({ children, ...props }) => (
                  <blockquote
                    className="!border-l-2 !border-blue-500/30 !bg-blue-500/5 !px-5 !py-4 !rounded-r-xl !not-italic !my-8"
                    {...props}
                  >
                    <div className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {children}
                    </div>
                  </blockquote>
                ),
                a: ({ children, href, ...props }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 underline decoration-blue-300/30 dark:decoration-blue-700/30 underline-offset-2 hover:decoration-blue-500/60 dark:hover:decoration-blue-400/60 transition-all"
                    {...props}
                  >
                    {children}
                  </a>
                ),
                hr: () => (
                  <hr className="!border-t !border-dashed !border-black/10 dark:!border-white/10 !my-12" />
                ),
                ul: ({ children, ...props }) => (
                  <ul
                    className="!list-none !space-y-2 !my-6"
                    {...props}
                  >
                    {children}
                  </ul>
                ),
                li: ({ children, ...props }) => (
                  <li
                    className="!flex items-start gap-2.5 before:content-['>'] before:font-mono before:text-blue-400 before:text-sm before:mt-0.5 before:shrink-0 [&>p]:my-0"
                    {...props}
                  >
                    {children}
                  </li>
                ),
                table: ({ children, ...props }) => (
                  <div className="my-6 rounded-xl overflow-hidden border border-black/5 dark:border-white/5">
                    <table
                      className="!my-0 !border-0 w-full text-sm"
                      {...props}
                    >
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children, ...props }) => (
                  <th
                    className="bg-black/5 dark:bg-white/5 font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 !px-4 !py-3 !border-0 text-left"
                    {...props}
                  >
                    {children}
                  </th>
                ),
                td: ({ children, ...props }) => (
                  <td
                    className="!px-4 !py-3 !border-0 !border-b !border-black/5 dark:!border-white/5 text-sm"
                    {...props}
                  >
                    {children}
                  </td>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </article>
        </div>
      </section>

      {/* Footer navigation */}
      <footer className="max-w-3xl mx-auto w-full border-t border-black/5 dark:border-white/10 pt-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-mono text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors group"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-1"
          />
          <span className="text-[10px] uppercase tracking-wider font-bold">
            <span className="text-neutral-300 dark:text-neutral-600">// </span>
            BACK TO INDEX
          </span>
        </Link>
      </footer>
    </article>
  );
}
