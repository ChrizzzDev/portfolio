import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { db } from "@/lib/db/database";
import { passkey } from "@better-auth/passkey";

const vUrl = process.env.NEXT_PUBLIC_VERCEL_URL;
const isPreview = process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

const AUTH_ORIGIN =
  isPreview && vUrl
    ? `https://${vUrl}`
    : process.env.NEXT_PUBLIC_AUTH_ORIGIN || "http://localhost:3000";

const AUTH_RPID =
  isPreview && vUrl ? vUrl : process.env.NEXT_PUBLIC_AUTH_RPID || "localhost";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "sqlite",
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    passkey({
      rpID: AUTH_RPID,

      rpName: "Core Admin",

      origin: AUTH_ORIGIN,

      authenticatorSelection: {
        authenticatorAttachment: "cross-platform",
        residentKey: "preferred",
        userVerification: "preferred",
      },
    }),
  ],
});
