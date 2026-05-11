import PostEntry from "@/components/PostEntry";
import ToolTip from "@/components/ToolTip";
import { db } from "@/lib/db/database";

export default async function PostsPage() {
  const allPosts = await db.query.posts.findMany({
    orderBy: (p, { desc }) => [desc(p.createdAt)],
  });

  return (
    <main>
      <h1 className="text-4xl mb-4">Posts</h1>

      <div className="flex flex-col gap-4">
        {allPosts.map((post) => (
          <PostEntry key={post.id} {...post} />
        ))}
      </div>
    </main>
  );
}