"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/auth-client";
import { Plus, Loader2 } from "lucide-react";

export default function AddPasskeyButton() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleAddPasskey = () => {
    const keyName = prompt(
      "Enter a descriptive name for this hardware passkey (e.g., 'MacBook TouchID'):",
    );

    if (!keyName || keyName.trim() === "") {
      return;
    }

    startTransition(async () => {
      try {
        const { data, error } = await authClient.passkey.addPasskey({
          name: keyName.trim(),
        });

        if (error) {
          alert(`Cryptographic registration failed: ${error.message}`);
          return;
        }

        if (data) {
          router.refresh();
        }
      } catch (err) {
        console.error("Passkey registration error:", err);
        alert("An unexpected error occurred during the WebAuthn handshake.");
      }
    });
  };

  return (
    <button
      disabled={isPending}
      onClick={handleAddPasskey}
      className="h-8 px-3 rounded-lg bg-blue-500 hover:bg-blue-600 disabled:bg-neutral-700 text-white font-mono text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm disabled:cursor-not-allowed"
    >
      {isPending ? (
        <>
          <Loader2 size={12} className="animate-spin" />
          GENERATING_KEY...
        </>
      ) : (
        <>
          <Plus size={12} />
          ADD_NEW_PASSKEY
        </>
      )}
    </button>
  );
}
