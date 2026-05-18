import { headers } from "next/headers";
import { auth } from "./auth";
import { SignJWT, jwtVerify } from "jose";

export async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  return session;
}

const SECRET_KEY = new TextEncoder().encode(process.env.BETTER_AUTH_SECRET);

interface SessionPayload {
  userId: string;
  isBootstrap?: boolean;
}

export async function encryptSession(payload: SessionPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2m")
    .sign(SECRET_KEY);
}

export async function decryptSession(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    console.error(
      "CRITICAL_AUTH_FAILURE: Token status invalid or manipulated.",
    );
    return null;
  }
}
