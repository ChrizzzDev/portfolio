import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#0f0f10] lg:flex lg:flex-row">
      <AdminSidebar />
      <main className="min-w-0 flex-1">
        {children}
      </main>
    </div>
  );
}