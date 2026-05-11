'use client';

import { authClient } from "@/lib/auth/auth-client";

export default function AdminPage() {
    async function signOut() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    window.location.href = '/';
                }
            }
        });
    }

    return (
        <main>
            <h1>Dashboard</h1>
            <button onClick={signOut}>
                Sign out
            </button>
        </main>
    );
}