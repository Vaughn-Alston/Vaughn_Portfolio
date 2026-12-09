import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title: "Vaughn Alston | Full-Stack Developer",
  icons: { icon: "/images/Logos.svg" },
  description:
    "Vaughn Alston's portfolio — full-stack development, cloud systems, and useful AI integrations.",
  openGraph: { type: "website", siteName: "Vaughn Alston Portfolio" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
