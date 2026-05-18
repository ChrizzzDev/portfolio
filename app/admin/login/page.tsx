"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/auth-client";

import {
  Terminal,
  Lock,
  User,
  Loader2,
  Fingerprint,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passkeyPending, setPasskeyPending] = useState(false);

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);
    setError(null);

    await authClient.signIn.email(
      {
        email,
        password,
      },
      {
        onSuccess() {
          router.push("/admin/posts");
          router.refresh();
        },
        onError(ctx) {
          setError(ctx.error.message || "Invalid credentials.");
          setIsPending(false);
        },
      },
    );
  }

  useEffect(() => {
    async function preloadPasskey() {
      if (
        typeof window === "undefined" ||
        !window.PublicKeyCredential ||
        !PublicKeyCredential.isConditionalMediationAvailable
      ) {
        return;
      }

      const available =
        await PublicKeyCredential.isConditionalMediationAvailable();

      if (!available) {
        return;
      }

      await authClient.signIn.passkey({
        autoFill: true,
        fetchOptions: {
          onSuccess() {
            router.push("/admin/posts");
            router.refresh();
          },
        },
      });
    }

    preloadPasskey();
  }, [router]);

  async function loginWithPasskey() {
    try {
      setPasskeyPending(true);

      await authClient.signIn.passkey({
        autoFill: false,
        fetchOptions: {
          onSuccess() {
            router.push("/admin/posts");
            router.refresh();
          },
        },
      });
    } catch (err) {
      console.error(err);
    } finally {
      setPasskeyPending(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] flex items-center justify-center p-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-blue-500/10 rounded-full blur-[140px]" />
      <div className="absolute top-[20%] left-[30%] w-60 h-60 bg-cyan-500/10 rounded-full blur-[100px]" />

      <div
        className={cn(
          "relative z-10 w-full max-w-md rounded-[32px]",
          "border border-white/10 bg-neutral-900/70",
          "backdrop-blur-2xl shadow-2xl shadow-black/40",
          "p-8",
        )}
      >
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500 tracking-wider">
            <Terminal size={13} />
            <span>SYS://AUTH_GATEWAY</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="w-24 h-14 rounded-2xl border border-blue-500/20 bg-blue-500/10 flex items-center justify-center text-blue-400">
              <ShieldCheck size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Control Access
              </h1>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Secure authentication required for privileged system access.
              </p>
            </div>
          </div>
        </header>

        {/* PASSKEY */}
        <div className="mt-8">
          <button
            onClick={loginWithPasskey}
            disabled={passkeyPending}
            type="button"
            className={cn(
              "w-full h-12 rounded-xl",
              "bg-white text-black",
              "hover:bg-neutral-200 active:scale-[0.99]",
              "transition-all duration-300",
              "flex items-center justify-center gap-2",
              "font-medium text-sm",
              "shadow-lg shadow-white/5",
            )}
          >
            {passkeyPending ? (
              <>
                <Loader2 size={18} className="animate-spin" />
              </>
            ) : (
              <>
                <Fingerprint size={18} />
                Sign in with Passkey
              </>
            )}
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-[0.25em] font-mono">
              <span className="bg-neutral-900/90 backdrop-blur-sm px-3 text-neutral-600">
                fallback auth
              </span>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="username"
              className="block text-[10px] uppercase tracking-widest font-mono font-bold text-neutral-500"
            >
              Operator_Email
            </label>

            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500 pointer-events-none" />
              <input
                id="username"
                name="username"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username webauthn"
                required
                disabled={isPending}
                placeholder="admin@site.com"
                className={cn(
                  "w-full rounded-xl",
                  "bg-black/30 border border-white/10",
                  "py-2.5 pl-8! pr-4",
                  "text-sm text-white",
                  "placeholder:text-neutral-600",
                  "outline-none",
                  "focus:border-blue-500/40",
                  "transition-colors",
                  "disabled:opacity-50",
                )}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-[10px] uppercase tracking-widest font-mono font-bold text-neutral-500"
            >
              Passkey_String
            </label>

            <div className="relative flex items-center">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500 pointer-events-none" />
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password webauthn"
                required
                disabled={isPending}
                placeholder="••••••••••"
                className={cn(
                  "w-full rounded-xl",
                  "bg-black/30 border border-white/10",
                  "py-2.5 pl-8! pr-4",
                  "text-sm text-white",
                  "placeholder:text-neutral-600",
                  "outline-none",
                  "focus:border-blue-500/40",
                  "transition-colors",
                  "disabled:opacity-50",
                )}
              />
            </div>
          </div>

          {error && (
            <div
              className={cn(
                "rounded-xl border px-3 py-2.5",
                "border-red-500/20 bg-red-500/10",
                "text-center font-mono text-[11px]",
                "text-red-300",
              )}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className={cn(
              "w-full h-11 rounded-xl",
              "border border-white/10",
              "bg-neutral-800 hover:bg-neutral-700",
              "text-white",
              "transition-all duration-300",
              "font-medium text-sm font-mono",
              "flex items-center justify-center gap-2",
              "disabled:opacity-50",
            )}
          >
            {isPending ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                VERIFYING...
              </>
            ) : (
              "EXECUTE_SIGN_IN"
            )}
          </button>
        </form>

        <footer className="mt-8 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-mono text-neutral-600">
          <span>Secure Enclave Active</span>
          <span>v1.0.3</span>
        </footer>
        {process.env.NODE_ENV === "development" && (
          <button
            onClick={async () => {
              await authClient.signIn.email({
                email: process.env.NEXT_PUBLIC_ADMIN_EMAIL!,
                password: process.env.NEXT_PUBLIC_ADMIN_PASSWORD!,
              });

              router.push("/admin");
              router.refresh();
            }}
            className="
              mt-4 w-full rounded-xl border border-yellow-500/20
              bg-yellow-500/10 py-2 text-xs font-mono
              text-yellow-300 transition hover:bg-yellow-500/20
            "
          >
            DEV_LOGIN
          </button>
        )}
      </div>
    </main>
  );
}
