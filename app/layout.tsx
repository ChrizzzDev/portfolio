import type { Metadata } from "next";
import { JetBrains_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ThemeProvider } from "@/components/theme-provider";
import AuroraBackground from "@/components/AuroraBackground";
import NowPlaying from "@/components/NowPlaying";
import { SpeedInsights } from '@vercel/speed-insights/next';

const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' });

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal portfolio showcasing my projects, skills, and experience in software development. Explore my work, read my blog, and get in touch!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="antialiased mx-5 pt-24"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <Header />
          {children}
        </ThemeProvider>

        <AuroraBackground />
        <NowPlaying />
        <SpeedInsights />
      </body>
    </html>
  );
}
