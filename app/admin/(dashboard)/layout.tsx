import AdminSidebar from "@/components/admin/AdminSidebar";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#09090b] dark:bg-[#09090b] text-neutral-900 dark:text-neutral-100 lg:flex">
      <AdminSidebar />

      <main className="min-w-0 flex-1 p-4 lg:p-8 overflow-y-auto">
        <div
          className={cn(
            "h-full w-full rounded-[32px] p-6 lg:p-8 border",
            "bg-white/50 dark:bg-neutral-900/40 backdrop-blur-md",
            "border-black/3 dark:border-white/5 shadow-sm",
          )}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
