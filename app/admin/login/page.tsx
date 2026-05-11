"use client";

import { authClient } from "@/lib/auth/auth-client";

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
    <main className="min-h-screen flex items-center justify-center">
      <button onClick={login}>
        Sign in with Passkey
      </button>
    </main>
  );
}