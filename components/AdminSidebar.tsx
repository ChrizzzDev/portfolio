import { Cog, KeyRound, LayoutDashboard, LogIn, Newspaper, PenBox } from "lucide-react";
import Link from 'next/link';

export default function AdminSidebar() {
    return (
        <aside className="w-full shrink-0 border-b border-black/10 bg-white/10 p-8 backdrop-blur-md lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r dark:border-white/10 dark:bg-neutral-500/10">
            <h2 className="text-2xl font-bold mb-16">
                <Link href="/admin" className="sidebar-link">
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                </Link>
            </h2>
            <nav className="flex-1" aria-label="Admin navigation">
                <ul className="space-y-4">
                    <li>
                        <h3 className="text-xl font-bold">
                            <Link href="/admin/posts" className="sidebar-link">
                                <Newspaper className="w-5 h-5" />
                                Posts   
                            </Link>
                        </h3>
                        <ul className="space-y-2 ml-4 mt-2">
                            <li>
                                <Link
                                    href="/admin/posts/new"
                                    className="sidebar-link"
                                >
                                    <PenBox className="w-5 h-5" />
                                    New
                                </Link>
                            </li>
                        </ul>
                    </li>   
                    <li>
                        <h3 className="text-xl font-bold">
                            <Link href="/admin/security" className="sidebar-link">
                                <Cog className="w-5 h-5" />
                                Settings
                            </Link>
                        </h3>
                        <ul className="space-y-2 ml-4 mt-2">
                            <li>
                                <Link
                                    href="/admin/security#passkeys"
                                    className="sidebar-link"
                                >
                                    <KeyRound className="w-5 h-5" />
                                    Passkeys
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/admin/security#sessions"
                                    className="sidebar-link"
                                >
                                    <LogIn className="w-5 h-5" />
                                    Sessions
                                </Link>
                            </li>
                        </ul>
                    </li>
                </ul>
            </nav>
            <div className="absolute bottom-10 -translate-x-1/4 left-1/2 w-full px-4">
                <Link href="/admin/logout" className="sidebar-link bg-red-500/30 text-white flex items-center justify-center p-2 rounded-lg">
                    <LogIn className="w-5 h-5" />
                    Logout
                </Link>
            </div>
        </aside>
    );
}