import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { SiteFooter } from "@/components/home/siteFooter";
import { SiteHeader } from "@/components/home/siteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Biasly | News, clearly framed",
  description: "A calmer way to understand the news.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ClerkProvider>
      </body>
    </html>
  );
}
