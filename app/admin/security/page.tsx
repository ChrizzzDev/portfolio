"use client";

import { authClient } from "@/lib/auth/auth-client";

export default function SecurityPage() {
  async function registerPasskey() {
    const result =
      await authClient.passkey.addPasskey({
        name: "Mi Laptop",
        authenticatorAttachment: "platform",
      });

    if (result.error) {
      console.error(result.error.message);
      return;
    }

    alert("Passkey registrada");
  }

  return (
    <button onClick={registerPasskey}>
      Registrar Passkey
    </button>
  );
}