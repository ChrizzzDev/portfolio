"use server";

import { auth } from "@/lib/auth/auth";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { UAParser } from "ua-parser-js";

export async function getActiveSessions() {
  const authHeaders = await headers();
  const currentSession = await auth.api.getSession({
    headers: authHeaders,
  });

  const currentSessionId = currentSession?.session?.id;
  const sessions = await auth.api.listSessions({
    headers: authHeaders,
  });

  if (!sessions) return [];

  return sessions.map((session) => {
    const parser = new UAParser(session.userAgent!);
    const os = parser.getOS();
    const browser = parser.getBrowser();

    return {
      id: session.token, //something
      device:
        os.name && os.version ? `${os.name} ${os.version}` : "Unknown Device",
      browser: browser.name
        ? `${browser.name} on ${os.name}`
        : "Unknown Browser",
      ip: session.ipAddress || "0.0.0.0",
      isCurrent: session.id === currentSessionId,
      date: session.expiresAt
        ? `Expires: ${new Date(session.expiresAt).toLocaleDateString()}`
        : "Active Session",
    };
  });
}

export async function getUserPasskeys() {
  const authHeaders = await headers();
  const passkeys = await auth.api.listPasskeys({
    headers: authHeaders,
  });

  if (!passkeys) return [];

  return passkeys.map((pk) => ({
    id: pk.id,
    name: pk.name || "Unnamed Security Key",
    createdAt: pk.createdAt
      ? new Date(pk.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Unknown date",
    counter: pk.counter ?? 0,
    hardwareType:
      pk.deviceType === "singleDevice"
        ? "Platform Key (TouchID/FaceID)"
        : "Cross-Platform (Yubikey)",
  }));
}

export async function revokeSessionAction(token: string) {
  try {
    const authHeaders = await headers();
    await auth.api.revokeSession({
      headers: authHeaders,
      body: { token },
    });

    revalidatePath("/admin/security");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Incapaz de revocar el token de acceso." };
  }
}

export async function deletePasskeyAction(passkeyId: string) {
  try {
    const authHeaders = await headers();
    await auth.api.deletePasskey({
      headers: authHeaders,
      body: { id: passkeyId },
    });

    revalidatePath("/admin/security");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Error al purgar la llave criptográfica." };
  }
}
