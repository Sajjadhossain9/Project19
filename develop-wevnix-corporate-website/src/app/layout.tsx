import type { Metadata } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatBot from "@/components/ChatBot";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const hind = Hind_Siliguri({ weight: ["400", "500", "600", "700"], subsets: ["bengali"], variable: "--font-bengali" });

export const metadata: Metadata = {
  title: "Wevnix — Software Services Company in Bangladesh",
  description: "Wevnix delivers web development, mobile apps, AI automation, e-commerce, and digital solutions. 8+ years experience, 24/7 support. Dhaka, Bangladesh.",
  keywords: ["Wevnix", "software company Bangladesh", "web development", "app development", "AI automation", "ecommerce", "Dhaka"],
  authors: [{ name: "Wevnix" }],
  openGraph: {
    title: "Wevnix — Premium Software Services",
    description: "Build, automate, and scale with Wevnix. Web, app, AI, and digital marketing solutions.",
    url: "https://wevnix.com",
    siteName: "Wevnix",
    type: "website",
  },
  metadataBase: new URL("https://wevnix.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${hind.variable} font-sans antialiased bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <LanguageProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <WhatsAppButton />
            <ChatBot />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}