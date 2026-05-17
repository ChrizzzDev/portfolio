"use client";

import { authClient } from "@/lib/auth/auth-client";
import { Fingerprint, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  async function login() {
    await authClient.signIn.passkey({
      autoFill: false,
      fetchOptions: {
        onSuccess() {
          window.location.href = "/admin";
        },
      },
    });
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#09090b] p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div
        className={cn(
          "w-full max-w-md p-8 rounded-[32px] border relative z-10 text-center",
          "bg-neutral-900/60 border-white/8 backdrop-blur-2xl shadow-2xl shadow-black/50",
        )}
      >
        <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
          <KeyRound size={22} />
        </div>

        <h1 className="text-xl font-bold text-white tracking-tight mb-2">
          Admin Terminal Gate
        </h1>
        <p className="text-xs text-neutral-400 max-w-xs mx-auto mb-8 leading-relaxed">
          Biometric handshake required to gain cryptographic access to core
          systems.
        </p>

        <button
          onClick={login}
          className={cn(
            "w-full h-12 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer",
            "bg-white text-black hover:bg-neutral-200 active:scale-[0.98]",
            "shadow-lg shadow-white/5",
          )}
        >
          <Fingerprint size={18} />
          Sign in with Passkey
        </button>

        <div className="mt-8 text-[10px] font-mono text-neutral-600 tracking-wider uppercase">
          SECURE ENCLAVE ACTIVE
        </div>
      </div>
    </main>
  );
}
