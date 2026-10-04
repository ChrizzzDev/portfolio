import type { Metadata } from "next";
import { JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { cn } from "@/lib/utils";
import BackgroundLayer from "@/components/BackgroundLayer";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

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
  alternates: {
    canonical: "/",
  },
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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hector Morett",
  url: "https://ttomer.vercel.app",
  jobTitle: "Software Engineer",
  knowsAbout: [
    "Backend architecture",
    "Product engineering",
    "TypeScript",
    "Next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(jetbrainsMono.variable, "font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <BackgroundLayer />

        <div className="relative z-10">
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
          </ThemeProvider>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <SpeedInsights />
      </body>
    </html>
  );
}
