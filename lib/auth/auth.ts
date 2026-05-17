import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { db } from "@/lib/db/database";
import { passkey } from "@better-auth/passkey";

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
      rpID: process.env.NEXT_PUBLIC_AUTH_RPID || "localhost",

      rpName: "Core Admin",

      origin: process.env.NEXT_PUBLIC_AUTH_ORIGIN || "http://localhost:3000",

      authenticatorSelection: {
        authenticatorAttachment: "cross-platform",
        residentKey: "preferred",
        userVerification: "preferred",
      },
    }),
  ],
});
