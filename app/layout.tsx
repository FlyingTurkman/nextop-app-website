import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import LayoutSidebar from "@/components/layout/LayoutSidebar";
import MainMenu from "@/components/layout/MainMenu";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NextOP — The fullstack React framework for the desktop",
  description:
    "NextOP bundles Next.js and Electron to build desktop applications for the React ecosystem. App Router, Server Components and API routes — running live inside Electron, with native APIs one hook away. Secure by default.",
  keywords: [
    "nextop",
    "next.js",
    "electron",
    "desktop apps",
    "react desktop",
    "server components",
    "electron next.js",
  ],
  authors: {
    name: "FlyingTurkman",
    url: "https://github.com/FlyingTurkman",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", inter.variable, geistMono.variable)}>
      <body className="font-sans antialiased">
        <TooltipProvider>
          <SidebarProvider>
            <LayoutSidebar />
            <SidebarInset>
              <MainMenu />
              <div className="flex-1">{children}</div>
              <Footer />
            </SidebarInset>
          </SidebarProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
