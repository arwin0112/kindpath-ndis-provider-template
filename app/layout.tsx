import type { Metadata, Viewport } from "next";
import { isPortfolioDemo, siteUrl } from "@/lib/portfolio";
import "./globals.css";

const title = isPortfolioDemo
  ? "KindPath | NDIS Provider Landing Page Concept"
  : "KindPath Community Support | NDIS Provider Website";
const description =
  "A fictional portfolio concept exploring a participant-first landing page for Australian disability support providers.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "KindPath Community Support",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_AU",
    siteName: "KindPath Community Support",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: isPortfolioDemo
    ? {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false, noimageindex: true },
      }
    : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f3ea",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
