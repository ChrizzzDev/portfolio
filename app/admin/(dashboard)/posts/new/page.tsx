import PostForm from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <div className="p-6 lg:p-8 max-w-400 mx-auto">
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="text-xl font-bold font-mono tracking-tight text-neutral-900 dark:text-white">
          CORE_POST_FACTORY
        </h1>
        <p className="text-xs text-neutral-400 font-mono">
          Initialize a new content cluster deployment.
        </p>
      </div>

      <PostForm />
    </div>
  );
}
