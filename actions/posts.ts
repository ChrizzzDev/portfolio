"use server";

import { db } from "@/lib/db/database";
import { posts } from "@/lib/db/schema";
import * as z from 'zod';
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { requireSession } from "@/lib/auth/session";

const createPostSchema = z.object({
    title: z.string().min(1).max(160),
    content: z.string().min(1),
    excerpt: z.string().optional(),
    coverImage: z.url({ normalize: true }).optional().default(""),
    description: z.string().optional(),
    readingTime: z.number().int().positive().default(0), // Placeholder, will be calculated based on content
});

export async function createPost(prevState: any, formData: FormData) {
    try {
        await requireSession();

        const parsed = createPostSchema.safeParse({
            title: formData.get("title"),
            content: formData.get("content"),
            excerpt: formData.get("excerpt") ?? "",
            coverImage: formData.get("cover_image") ?? "",
            description: formData.get("description") ?? "",
        });

        const intent = formData.get("intent") as 'draft' | 'publish';

        if (!parsed.success) {
            return { error: "Invalid input: " + parsed.error.issues.map(e => e.message).join(", ") };
        }

        const { title, content, excerpt, coverImage, description } = parsed.data;
        const published = intent === "publish";

        const res = await db.insert(posts).values({
            title,
            content,
            excerpt,
            slug: await generateSlug(title),
            coverImage,
            description,
            readingTime: calculateReadingTime(content),
            published
        });

        triggerPublishedAt(published, res.columns.)

        revalidatePath("/admin/posts");

        return { success: true };
    } catch (err) {
        console.error(err);
        return { error: "Something went wrong" };
    }
}

export async function updatePost(postId: string, formData: FormData) {
    try {
        await requireSession();

        const parsedId = z.coerce.number().int().positive().safeParse(postId);
        if (!parsedId.success) {
            return { error: "Invalid post ID" };
        }

        
        const parsedData = createPostSchema.partial().safeParse({
            title: formData.get("title"),
            content: formData.get("content"),
            excerpt: formData.get("excerpt"),
            coverImage: formData.get("cover_image"),
            description: formData.get("description"), 
        });

        if (!parsedData.success) {
            return {
                error: parsedData.error.issues.map(e => e.message).join(", ")
            };
        }

        const existing = await db.query.posts.findFirst({
            where: eq(posts.id, parsedId.data)
        });

        if (!existing) {
            return { error: "Post not found" };
        }

        const updateData = Object.fromEntries(
            Object.entries(parsedData.data).filter(([_, value]) => value !== undefined)
        );

        if ("title" in updateData) {
            updateData.slug = await generateSlug(updateData.title as string);
        }

        if ("content" in updateData) {
            updateData.readingTime = calculateReadingTime(updateData.content as string);
        }

        if (Object.keys(updateData).length === 0) {
            return { error: "No valid fields to update" };
        }

        await db.update(posts).set(updateData).where(eq(posts.id, parsedId.data));

        revalidatePath("/admin/posts");

        return { success: true };
    } catch (err) {
        console.error(err);
        return { error: "Something went wrong" };
    }
}

export async function deletePost(postId: string) {
    try {
        await requireSession();

        let parsed = z.coerce.number().int().positive().safeParse(postId);
        if (!parsed.success) {
            return { error: "Invalid post ID" };
        }

        await db.delete(posts).where(eq(posts.id, parsed.data));

        revalidatePath("/admin/posts");

        return { success: true };
    } catch (err) {
        console.error(err);
        return { error: "Something went wrong" };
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
        columns: { slug: true }
    });

    if (!existingSlugs.length) {
        return base;
    }

    const similar = existingSlugs.map(p => p.slug).filter(slug => slug?.startsWith(base));

    return `${base}-${similar.length + 1}`;
}

function calculateReadingTime(content: string): number {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / wordsPerMinute));
}

function triggerPublishedAt(published: boolean, postId: number) {
    if (published) {
        return db.update(posts)
            .set({ publishedAt: new Date() })
            .where(eq(posts.id, postId));
    } else {
        return db.update(posts)
            .set({ publishedAt: null })
            .where(eq(posts.id, postId));
    }
}