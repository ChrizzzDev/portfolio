import { db } from "@/lib/db/database";
import { posts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm";

export default async function EditPostPage(
  props: PageProps<"/admin/posts/[id]">,
) {
  const { id } = await props.params;

  const post = await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(id, 10)),
  });

  if (!post) notFound();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold font-mono mb-6">
        UNIT_EDITOR_CORE // ID: {id}
      </h1>
      <PostForm initialData={post} isEditing />
    </div>
  );
}
