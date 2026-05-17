import Header from "@/components/Header";
import NowPlaying from "@/components/NowPlaying";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="antialiased mx-5 pt-24">
      <Header />
      {children}
      <NowPlaying />
    </main>
  );
}
