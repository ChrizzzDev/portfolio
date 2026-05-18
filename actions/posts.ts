"use server";

import { db } from "@/lib/db/database";
import { posts } from "@/lib/db/schema";
import * as z from "zod";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { requireSession } from "@/lib/auth/session";

const createPostSchema = z.object({
  title: z.string().min(1, "Title operational block required").max(160),
  content: z.string().min(1, "Payload content cannot be void"),
  excerpt: z.string().max(300).optional().default(""),
  description: z.string().max(160).optional().default(""),
  coverImage: z
    .union([z.literal(""), z.url({ normalize: true })])
    .optional()
    .default(""),
  featured: z.boolean().default(false),
  stack: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});

function parseCommaSeparated(value: unknown): string[] {
  if (typeof value !== "string" || !value.trim()) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export async function createPost(formData: FormData) {
  try {
    await requireSession();

    const parsed = createPostSchema.safeParse({
      title: formData.get("title"),
      content: formData.get("content"),
      excerpt: formData.get("excerpt"),
      description: formData.get("description"),
      coverImage: formData.get("cover_image"),
      featured: formData.get("featured") === "true",
      stack: parseCommaSeparated(formData.get("stack")),
      tags: parseCommaSeparated(formData.get("tags")),
    });

    if (!parsed.success) {
      return {
        error:
          "CRITICAL_PARSE_ERR: " +
          parsed.error.issues.map((e) => `${e.path}: ${e.message}`).join(", "),
      };
    }

    const intent = formData.get("intent") as "draft" | "publish";

    const {
      title,
      content,
      excerpt,
      coverImage,
      description,
      featured,
      stack,
      tags,
    } = parsed.data;
    const published = intent === "publish";

    await db.insert(posts).values({
      title,
      content,
      excerpt,
      slug: await generateSlug(title),
      coverImage,
      description,
      readingTime: calculateReadingTime(content),
      featured,
      stack,
      tags,
      published,
      publishedAt: published ? new Date() : null,
    });

    revalidatePath("/admin/posts");
    return { success: true };
  } catch (err) {
    console.error(err);
    return { error: "Something went wrong during insertion" };
  }
}

export async function updatePost(postId: number, formData: FormData) {
  try {
    await requireSession();

    const parsedData = createPostSchema.partial().safeParse({
      title: formData.get("title"),
      content: formData.get("content"),
      excerpt: formData.get("excerpt"),
      description: formData.get("description"),
      coverImage: formData.get("cover_image"),
      featured: formData.get("featured")
        ? formData.get("featured") === "true"
        : undefined,
      stack: formData.has("stack")
        ? parseCommaSeparated(formData.get("stack"))
        : undefined,
      tags: formData.has("tags")
        ? parseCommaSeparated(formData.get("tags"))
        : undefined,
    });

    if (!parsedData.success) {
      return {
        error: parsedData.error.issues.map((e) => e.message).join(", "),
      };
    }

    const existing = await db.query.posts.findFirst({
      where: eq(posts.id, postId),
    });

    if (!existing) {
      return { error: "Post not found in system logs" };
    }

    const updateData = Object.fromEntries(
      Object.entries(parsedData.data).filter(
        ([, value]) => value !== undefined,
      ),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as Record<string, any>;

    if ("title" in updateData) {
      updateData.slug = await generateSlug(updateData.title as string);
    }

    if ("content" in updateData) {
      updateData.readingTime = calculateReadingTime(
        updateData.content as string,
      );
    }

    const intent = formData.get("intent") as "draft" | "publish";
    const willBePublished = intent ? intent === "publish" : existing.published;

    updateData.published = willBePublished;

    if (willBePublished) {
      updateData.publishedAt = existing.publishedAt ?? new Date();
    } else {
      updateData.publishedAt = null;
    }

    if (Object.keys(updateData).length === 0) {
      return { error: "No valid fields to update" };
    }

    await db.update(posts).set(updateData).where(eq(posts.id, postId));

    revalidatePath("/admin/posts");
    revalidatePath("/blog");

    return { success: true };
  } catch (err) {
    console.error(err);
    return { error: "Something went wrong during telemetry modification" };
  }
}

export async function deletePost(postId: number) {
  try {
    await requireSession();
    await db.delete(posts).where(eq(posts.id, postId));

    revalidatePath("/admin/posts");
    return { success: true };
  } catch (err) {
    console.error(err);
    return { error: "Something went wrong" };
  }
}

export async function toggleVisibility(postId: number, currentStatus: boolean) {
  try {
    await requireSession();

    await db
      .update(posts)
      .set({ published: !currentStatus, publishedAt: null })
      .where(eq(posts.id, postId));

    revalidatePath("/admin/posts");
    return { success: true };
  } catch {
    return { success: false };
  }
}

async function generateSlug(title: string): Promise<string> {
  const base = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const existingSlugs = await db.query.posts.findMany({
    where: (p, { like }) => like(p.slug, `${base}%`),
    columns: { slug: true },
  });

  if (!existingSlugs.length) {
    return base;
  }

  const similar = existingSlugs
    .map((p) => p.slug)
    .filter((slug) => slug?.startsWith(base));

  return `${base}-${similar.length + 1}`;
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
