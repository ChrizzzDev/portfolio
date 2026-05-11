import { betterAuth } from 'better-auth';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { db } from '@/lib/db/database';
import { passkey } from '@better-auth/passkey';

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "sqlite"
    }),
    emailAndPassword: {
        enabled: true
    },
    plugins: [
        passkey({
            rpID: process.env.NODE_ENV === "development"
            ? "localhost"
            : "ttomer.vercel.app",

            rpName: "ttomer CMS",

            origin: process.env.NODE_ENV === "development"
            ? "http://localhost:3000"
            : "https://ttomer.vercel.app",

            authenticatorSelection: {
                authenticatorAttachment: "platform",
                residentKey: "preferred",
                userVerification: "required"
            }
        })
    ]
});