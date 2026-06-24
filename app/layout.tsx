import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AuroraBackground from "@/components/AuroraBackground";
import { ThemeProvider } from "@/components/theme-provider";
import { SpeedInsights } from "@vercel/speed-insights/next";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ttomer.vercel.app"),
  title: {
    default: "ttomer | Portfolio",
    template: "%s | ttomer",
  },
  description:
    "Personal portfolio showcasing my projects, skills, and experience in software development. Explore my work, read my blog, and get in touch!",
  keywords: [
    "Software Engineer",
    "Next.js Developer",
    "Full Stack",
    "Portfolio",
    "Web Development",
    "ttomer",
    "Developer",
  ],
  authors: [{ name: "Hector Morett" }],
  creator: "Hector Morett",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ttomer.vercel.app",
    siteName: "ttomer portfolio",
    images: {
      url: "/og-global-image.svg",
      width: 1200,
      height: 630,
      alt: "ttomer | Software Developer Portfolio",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "ttomer | Software Developer Portfolio",
    description: "Explore my work, read my blog, and get in touch!",
    images: ["/og-global-image.svg"],
  },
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
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>

        <AuroraBackground />
        <SpeedInsights />
      </body>
    </html>
  );
}
