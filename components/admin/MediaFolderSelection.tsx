"use client";

import { useRef, useState } from "react";
import { Folder, UploadCloud, Loader2 } from "lucide-react";
import { MediaFile, refreshMediaCatalog } from "@/actions/media";
import { getPresignedUploadUrl } from "@/actions/media";
import MediaCard from "./MediaCard";

interface FolderSectionProps {
  title: string;
  folderKey: "covers" | "embedded";
  files: MediaFile[];
}

export default function MediaFolderSection({
  title,
  folderKey,
  files,
}: FolderSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFolderUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const tokenResponse = await getPresignedUploadUrl(
        folderKey,
        file.name,
        file.type,
        file.size,
      );

      if (!tokenResponse.success || !tokenResponse.signedUrl) {
        throw new Error(tokenResponse.error || "Handshake reject");
      }

      const upload = await fetch(tokenResponse.signedUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });

      if (!upload.ok) throw new Error("R2 cluster write aborted");

      await refreshMediaCatalog();
    } catch (error) {
      console.error("Folder input upload crash:", error);
      alert(`Failed transmission to target node: /${folderKey}`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="space-y-4 border border-black/5 dark:border-white/5 bg-neutral-50/50 dark:bg-neutral-900/10 p-6 rounded-2xl">
      <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-3">
        <div className="flex items-center gap-2.5">
          <Folder size={16} className="text-amber-500 fill-amber-500/20" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">
            {title}{" "}
            <span className="text-neutral-400 font-normal">
              ({files.length})
            </span>
          </span>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFolderUpload}
          accept="image/*"
          className="hidden"
        />

        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
          className="h-8 px-3 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-black font-mono text-[10px] font-bold flex items-center gap-1.5 transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer shadow-sm"
        >
          {isUploading ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <UploadCloud size={12} />
          )}
          UPLOAD_TO_/{folderKey.toUpperCase()}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {files.map((file) => (
          <MediaCard key={file.key} file={file} />
        ))}
      </div>

      {files.length === 0 && (
        <div className="text-center py-8">
          <p className="text-[11px] font-mono text-neutral-400 uppercase">
            No telemetry logs located inside cluster: /{folderKey}
          </p>
        </div>
      )}
    </section>
  );
}
