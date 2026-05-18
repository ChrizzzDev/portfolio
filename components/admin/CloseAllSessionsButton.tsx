"use client";

import { revokeSessionAction } from "@/actions/security";
import { LogOut } from "lucide-react";
import { useTransition } from "react";

interface Session {
  id: string;
  device: string;
  browser: string;
  ip: string;
  isCurrent: boolean;
  date: string;
}

export default function CloseAllSessionsButton({
  sessions,
}: {
  sessions: Session[];
}) {
  const [isPending, startTransition] = useTransition();

  const handleExecution = () => {
    if (
      confirm(
        "Terminate all sessions? The actual session (current device) will not be terminated.",
      )
    ) {
      startTransition(async () => {
        sessions
          .filter((s) => !s.isCurrent)
          .forEach(async (s) => await revokeSessionAction(s.id));
      });
    }
  };

  return (
    <button
      onClick={handleExecution}
      disabled={isPending}
      className="h-10 px-4 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10 cursor-pointer"
    >
      <LogOut size={14} />
      Close all sessions
    </button>
  );
}
