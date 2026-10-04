"use client";

import { createPost, updatePost } from "@/actions/posts";
import { getPresignedUploadUrl } from "@/actions/media";
import React, { useState, useRef, useTransition } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Eye,
  Edit3,
  Image as ImageIcon,
  Loader2,
  UploadCloud,
  Layers,
  Hash,
  Star,
} from "lucide-react";
import Image from "next/image";
import { posts } from "@/lib/db/schema";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { MdxCodeBlock } from "../MdxCodeBlock";

type PostData = typeof posts.$inferSelect;

interface PostFormProps {
  initialData?: PostData;
  isEditing?: boolean;
}

const languages: Record<string, string> = {
  "ts": "typescript",
  "js": "javascript",
  "go": "golang",
}

export default function PostForm({
  initialData,
  isEditing = false,
}: PostFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [errorStatus, setErrorStatus] = useState<string | undefined>(undefined);

  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(
    initialData?.description || "",
  );
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [stack, setStack] = useState(initialData?.stack?.join(", ") || "");
  const [tags, setTags] = useState(initialData?.tags?.join(", ") || "");
  const [featured, setFeatured] = useState(initialData?.featured || false);

  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePasteOrDrop = async (
    e:
      | React.ClipboardEvent<HTMLTextAreaElement>
      | React.DragEvent<HTMLTextAreaElement>,
  ) => {
    let file: File | null = null;
    if (e.type === "paste") {
      file =
        (e as React.ClipboardEvent<HTMLTextAreaElement>).clipboardData
          .files?.[0] || null;
    } else if (e.type === "drop") {
      file =
        (e as React.DragEvent<HTMLTextAreaElement>).dataTransfer.files?.[0] ||
        null;
    }
    if (!file || !file.type.startsWith("image/")) return;
    e.preventDefault();

    const textarea = e.currentTarget;
    const startPos = textarea.selectionStart;
    const endPos = textarea.selectionEnd;
    const placeholder = `![Uploading ${file.name}...]()`;
    const updatedContent =
      textarea.value.substring(0, startPos) +
      placeholder +
      textarea.value.substring(endPos);
    setContent(updatedContent);

    try {
      const tokenResponse = await getPresignedUploadUrl(
        "embedded",
        file.name,
        file.type,
        file.size,
      );
      if (!tokenResponse.success || !tokenResponse.signedUrl)
        throw new Error("Handshake failed");

      const upload = await fetch(tokenResponse.signedUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!upload.ok) throw new Error("Embedded image upload failed");

      setContent((prev) =>
        prev.replace(
          placeholder,
          `![${file.name}](${tokenResponse.publicUrl})`,
        ),
      );
    } catch (err) {
      console.error(err);
      setContent((prev) => prev.replace(placeholder, ""));
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const tokenResponse = await getPresignedUploadUrl(
        "covers",
        file.name,
        file.type,
        file.size,
      );
      if (!tokenResponse.success || !tokenResponse.signedUrl)
        throw new Error("Handshake drop");

      const upload = await fetch(tokenResponse.signedUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!upload.ok) throw new Error("Cover image upload failed");
      setCoverImage(tokenResponse.publicUrl!);
    } catch (error) {
      alert("Network transmission error in R2 pool.");
    } finally {
      setIsUploading(false);
    }
  };

  const onSubmitAction = (intentValue: "draft" | "publish") => {
    setErrorStatus(undefined);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("excerpt", excerpt);
    formData.append("cover_image", coverImage);
    formData.append("content", content);
    formData.append("intent", intentValue);
    formData.append("featured", String(featured));
    formData.append("stack", stack);
    formData.append("tags", tags);

    startTransition(async () => {
      const result =
        isEditing && initialData?.id
          ? await updatePost(Number(initialData.id), formData)
          : await createPost(formData);

      if (result?.error) {
        setErrorStatus(result.error);
      } else {
        router.push("/admin/posts");
        router.refresh();
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <section className="space-y-5 lg:border-r lg:border-black/5 lg:dark:border-white/5 lg:pr-8">
        <div className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <Edit3 size={14} />
            <span>{isEditing ? "POST_EDITOR_UNIT" : "POST_CREATOR_UNIT"}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={isPending || isUploading}
              onClick={() => onSubmitAction("draft")}
              className="h-9 rounded-xl border border-black/10 dark:border-white/10 px-4 text-xs font-semibold text-neutral-600 dark:text-white/70 transition-all hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-50 cursor-pointer"
            >
              {isPending ? "Saving..." : "Save Draft"}
            </button>
            <button
              type="button"
              disabled={isPending || isUploading}
              onClick={() => onSubmitAction("publish")}
              className="h-9 rounded-xl bg-neutral-900 dark:bg-white px-4 text-xs font-semibold text-white dark:text-black transition-all hover:opacity-90 disabled:opacity-50 shadow-md cursor-pointer"
            >
              {isPending
                ? "Processing..."
                : isEditing
                  ? "Update Article"
                  : "Publish Article"}
            </button>
          </div>
        </div>

        {errorStatus && (
          <p className="text-xs text-red-500 font-mono p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50">
            {errorStatus}
          </p>
        )}

        <div className="flex items-center justify-between p-3 rounded-xl border border-black/5 dark:border-white/5 bg-black/1 dark:bg-white/1">
          <div className="flex items-center gap-2.5">
            <Star
              size={14}
              className={cn(
                "transition-colors",
                featured
                  ? "text-amber-500 fill-amber-500/20"
                  : "text-neutral-400",
              )}
            />
            <div>
              <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                Highlight Node (Featured)
              </p>
              <p className="text-[10px] font-mono text-neutral-400">
                Force visual expansion on deployment index
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFeatured(!featured)}
            className={cn(
              "w-9 h-5 rounded-full p-0.5 transition-colors duration-200 ease-in-out cursor-pointer outline-none",
              featured
                ? "bg-neutral-900 dark:bg-white"
                : "bg-neutral-200 dark:bg-neutral-800",
            )}
          >
            <div
              className={cn(
                "w-4 h-4 rounded-full bg-white dark:bg-black shadow-sm transform transition-transform duration-200 ease-in-out",
                featured
                  ? "translate-x-4 dark:bg-neutral-900"
                  : "translate-x-0",
              )}
            />
          </button>
        </div>

        <input
          type="text"
          placeholder="Post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-transparent text-4xl font-bold tracking-tight outline-none placeholder:text-neutral-200 dark:placeholder:text-white/10 border-none p-0 focus:ring-0"
        />

        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono uppercase text-neutral-400 tracking-wider">
            Card Excerpt Preview
          </label>
          <textarea
            placeholder="A short snippet that appears inside the catalog timeline card..."
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full resize-none bg-transparent text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 outline-none placeholder:text-neutral-300 dark:placeholder:text-white/10 border-none p-0 focus:ring-0"
            rows={2}
            maxLength={300}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono uppercase text-neutral-400 tracking-wider">
            SEO Core Meta Description
          </label>
          <textarea
            placeholder="Search engine precise indexing target (max 160 chars)..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full resize-none bg-transparent text-xs leading-relaxed text-neutral-400 dark:text-neutral-500 font-mono outline-none placeholder:text-neutral-300 dark:placeholder:text-white/10 border-none p-0 focus:ring-0"
            rows={2}
            maxLength={160}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] font-mono uppercase text-neutral-400 tracking-wider">
            Resource Node Cover Url
          </label>
          <div className="flex items-center gap-2 p-1 rounded-xl bg-black/2 dark:bg-white/5 border border-black/5 dark:border-white/10">
            <div className="p-2 text-neutral-400 shrink-0">
              {isUploading ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <ImageIcon size={14} />
              )}
            </div>
            <input
              type="url"
              placeholder="cdn://resolved-path-via-r2"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full bg-transparent text-xs outline-none border-none p-1.5 focus:ring-0 text-neutral-600 dark:text-neutral-300 font-mono"
            />
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="h-7 px-2.5 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 font-mono text-[10px] font-bold flex items-center gap-1 transition-all text-neutral-500 dark:text-neutral-300 cursor-pointer disabled:opacity-40 shrink-0"
            >
              <UploadCloud size={11} /> R2_PUSH
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[9px] font-mono uppercase text-neutral-400 tracking-wider flex items-center gap-1">
              <Layers size={10} /> Architecture Stack
            </label>
            <input
              type="text"
              placeholder="nextjs, tailwind, drizzle"
              value={stack}
              onChange={(e) => setStack(e.target.value)}
              className="w-full bg-transparent border-b border-black/10 dark:border-white/10 pb-1.5 text-xs outline-none font-mono focus:border-neutral-900 dark:focus:border-white transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-mono uppercase text-neutral-400 tracking-wider flex items-center gap-1">
              <Hash size={10} /> Query Filtering Tags
            </label>
            <input
              type="text"
              placeholder="tutorials, backend, server"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full bg-transparent border-b border-black/10 dark:border-white/10 pb-1.5 text-xs outline-none font-mono focus:border-neutral-900 dark:focus:border-white transition-colors"
            />
          </div>
        </div>

        <div className="h-px bg-black/5 dark:bg-white/5 my-2" />

        <textarea
          placeholder="Start drafting in Markdown syntax..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onPaste={handlePasteOrDrop}
          onDrop={handlePasteOrDrop}
          className="w-full min-h-[40vh] flex-1 resize-none bg-transparent font-mono text-sm leading-7 text-neutral-800 dark:text-neutral-200 outline-none border-none p-0 focus:ring-0"
        />
      </section>

      <section className="lg:pl-4 lg:sticky lg:top-6 max-h-[calc(100vh-80px)] overflow-y-auto pr-2 custom-scrollbar">
        <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-400 mb-6 uppercase tracking-wider border-b border-black/5 dark:border-white/5 pb-2">
          <Eye size={12} />
          <span>Live Engine Rendering</span>
        </div>

        {coverImage && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-black/5 dark:border-white/5 shadow-sm">
            <Image
              src={coverImage}
              alt="Cover preview"
              width={800}
              height={450}
              priority
              className="aspect-video w-full object-cover"
            />
          </div>
        )}

        {title && (
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            {title}
          </h1>
        )}
        {excerpt && (
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-950 p-3 rounded-xl border border-black/5 dark:border-white/5 font-sans">
            {excerpt}
          </p>
        )}

        {(title || content) && (
          <div className="my-6 h-px bg-black/5 dark:bg-white/5" />
        )}

        <article className="prose prose-neutral dark:prose-invert prose-sm max-w-none">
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
                        {/* {post.content} */}
            {content || "_Awaiting markdown input tokens..._"}
                      </ReactMarkdown>
        </article>
      </section>
    </div>
  );
}
