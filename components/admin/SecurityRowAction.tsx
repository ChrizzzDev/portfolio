"use client";

import { useTransition } from "react";
import { deletePasskeyAction, revokeSessionAction } from "@/actions/security";
import { Trash2 } from "lucide-react";
import Tooltip from "../ToolTip";
import { cn } from "@/lib/utils";

interface SecurityRowProps {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  type: "passkey" | "session";
  isCurrent?: boolean;
  icon: React.ReactNode;
}

export default function SecurityRowAction({
  id,
  title,
  subtitle,
  badge,
  type,
  isCurrent,
  icon,
}: SecurityRowProps) {
  const [isPending, startTransition] = useTransition();

  const handleExecution = () => {
    const warningMsg =
      type === "passkey"
        ? "Are you sure you want to delete this Passkey? You will lose biometric login access from this device."
        : "Terminate this session? The device will be forcefully logged out immediately.";

    if (confirm(warningMsg)) {
      startTransition(async () => {
        if (type === "passkey") {
          await deletePasskeyAction(id);
        } else {
          await revokeSessionAction(id);
        }
      });
    }
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 relative",
        "dark:border-white/5 dark:bg-neutral-500/5 bg-white/50 border-black/3",
        isCurrent &&
          "border-emerald-500/20 dark:border-emerald-500/20 bg-emerald-500/1",
        isPending && "opacity-40 pointer-events-none",
      )}
    >
      <div className="flex items-center gap-4 pr-4 min-w-0">
        <div
          className={cn(
            "p-2.5 rounded-xl bg-black/5 dark:bg-white/5 shrink-0",
            isCurrent ? "text-emerald-500" : "text-neutral-400",
          )}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold text-neutral-800 dark:text-white truncate">
              {title}
            </h3>
            {isCurrent && (
              <span className="text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-1.5 py-0.5 rounded-md shrink-0">
                CURRENT_DEVICE
              </span>
            )}
          </div>
          <p className="text-[11px] font-mono text-neutral-400 mt-0.5 truncate">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="text-[10px] font-mono text-neutral-400 hidden sm:inline bg-black/5 dark:bg-white/5 px-2 py-1 rounded-md">
          {badge}
        </span>

        {!isCurrent ? (
          <Tooltip
            content={type === "passkey" ? "Remove Passkey" : "Terminate Lease"}
          >
            <button
              disabled={isPending}
              onClick={handleExecution}
              className="p-2 rounded-xl border border-red-500/10 text-red-500/70 hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
            >
              <Trash2 size={14} />
            </button>
          </Tooltip>
        ) : (
          <div className="w-8 h-8" />
        )}
      </div>
    </div>
  );
}
