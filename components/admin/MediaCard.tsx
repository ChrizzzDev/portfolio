"use client";

import { useState } from "react";
import Image from "next/image";
import { Clipboard, Check, Trash2, Loader2 } from "lucide-react";
import { deleteMediaFromR2, MediaFile } from "@/actions/media";
import Tooltip from "../ToolTip";

export default function MediaCard({ file }: { file: MediaFile }) {
  const [copied, setCopied] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(file.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Buffer copy restriction:", err);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = confirm(
      `Are you sure you want to permanently delete the "${file.name}" file from R2? This action will break posts that use it.`,
    );
    if (!confirmDelete) return;

    setIsDeleting(true);

    try {
      const response = await deleteMediaFromR2(file.key);

      if (response.success) {
        setIsDeleted(true);
      } else {
        alert(response.error || "Deletition transmission rejected by cluster.");
        setIsDeleting(false);
      }
    } catch (error) {
      console.error("Deletion lifecycle failure:", error);
      alert("Network exception while transmission to R2 nodes.");
      setIsDeleting(false);
    }
  };

  if (isDeleted) return null;

  return (
    <div className="group relative aspect-square rounded-xl border border-black/5 dark:border-white/10 bg-neutral-50 dark:bg-neutral-900/50 flex flex-col justify-between shadow-sm transition-opacity duration-200">
      <div className="relative w-full flex-1 bg-neutral-100 dark:bg-neutral-950/40">
        <Image
          src={file.url}
          alt={file.name}
          fill
          sizes="(max-width: 640px) 50vw, 20vw"
          className="object-cover transition-transform duration-300 group-hover:scale-102"
        />

        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
          <Tooltip content="Delete">
            <button
              type="button"
              disabled={isDeleting}
              onClick={handleDelete}
              className="p-1.5 rounded-lg border border-red-200/50 dark:border-red-900/30 bg-white/90 dark:bg-neutral-950/90 hover:bg-red-50 dark:hover:bg-red-950/50 text-red-500 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
              title="Eliminar del almacenamiento remoto"
            >
              {isDeleting ? (
                <Loader2 size={12} className="animate-spin text-red-500" />
              ) : (
                <Trash2 size={12} />
              )}
            </button>
          </Tooltip>
        </div>
      </div>

      <div className="p-2 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-2 z-10">
        <div className="overflow-hidden min-w-0 flex-1">
          <p
            className="text-[10px] font-mono truncate text-neutral-700 dark:text-neutral-300"
            title={file.name}
          >
            {file.name}
          </p>
          <p className="text-[8px] font-mono text-neutral-400">
            {(file.size / 1024).toFixed(1)} KB
          </p>
        </div>

        <Tooltip content="Copy to clipboard">
          <button
            type="button"
            disabled={isDeleting}
            onClick={handleCopy}
            className="p-1.5 rounded-lg border border-black/5 dark:border-white/10 bg-black/2 dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer text-neutral-500 dark:text-neutral-400 shrink-0 disabled:opacity-50"
          >
            {copied ? (
              <Check size={12} className="text-emerald-500" />
            ) : (
              <Clipboard size={12} />
            )}
          </button>
        </Tooltip>
      </div>
    </div>
  );
}
