import { getGroupedMediaLibrary } from "@/actions/media";
import MediaFolderSection from "@/components/admin/MediaFolderSelection";
import { FolderGit } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const response = await getGroupedMediaLibrary();

  const library = response.data || { covers: [], embedded: [], others: [] };

  return (
    <div className="p-6 lg:p-8 max-w-400 mx-auto space-y-8">
      <header className="flex flex-col gap-1 border-b border-black/5 dark:border-white/10 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
          <FolderGit size={14} />
          <span>CENTRAL_MEDIA_STORAGE</span>
        </div>
        <h1 className="text-2xl font-bold font-mono tracking-tight text-neutral-900 dark:text-white">
          ASSET_WORKSPACE_CORE
        </h1>
      </header>

      <MediaFolderSection
        title="Post Covers Directory"
        folderKey="covers"
        files={library.covers}
      />

      <MediaFolderSection
        title="Inline Markdown Attachments"
        folderKey="embedded"
        files={library.embedded}
      />
    </div>
  );
}
