"use client";
import { authClient } from "@/lib/auth/auth-client";
import { LogOut } from "lucide-react";

export default function SignOutButton() {
  async function signOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          window.location.href = "/";
        },
      },
    });
  }

  return (
    <button
      onClick={signOut}
      className="h-10 px-4 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10 cursor-pointer"
    >
      <LogOut size={14} />
      DISCONNECT
    </button>
  );
}
