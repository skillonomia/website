import type { Metadata } from "next";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://skillonomia.ai"),
  title: {
    default: "Skillonomia — Verified skill packages",
    template: "%s | Skillonomia",
  },
  description:
    "Skillonomia is Apache-2.0 self-hosted software for signed, reviewed, verified skill packages and recorded adoption evidence.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  authors: [{ name: "Skillonomia", url: "https://skillonomia.ai" }],
  creator: "Skillonomia",
  publisher: "Skillonomia",
  keywords: [
    "Skillonomia",
    "verified skill packages",
    "self-hosted registry",
    "agent workflows",
    "MCP",
    "software supply chain",
  ],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "any" },
      { url: "/brand/skillonomia-app-icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/brand/favicon.ico",
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    title: "Skillonomia — Verified skill packages",
    description:
      "Apache-2.0 self-hosted software for signed, reviewed, verified skill packages and recorded adoption evidence.",
    url: "/",
    type: "website",
    siteName: "Skillonomia",
    images: [{ url: "/brand/skillonomia-og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skillonomia — Verified skill packages",
    description: "Self-hosted software for signed, reviewed, verified skill packages.",
    images: ["/brand/skillonomia-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
