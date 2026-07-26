import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/hooks/useTheme";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ErrorBoundary } from "@/components/system/ErrorBoundary";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-mono" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Personal Engineering Platform",
  description: "DevOps & Cloud Engineering Portfolio",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plexMono.variable} ${inter.variable}`}>
      <body data-theme="dark">
        <ThemeProvider>
          <a href="#eng-main" className="eng-skip-link">Skip to content</a>
          <Header />
          <main id="eng-main">
            <ErrorBoundary>{children}</ErrorBoundary>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
