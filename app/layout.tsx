import type { Metadata } from "next";
import { Raleway, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Quorel — Early Access",
  description:
    "Quorel checks agent responses for hallucination, prompt injection and PII leaks, audits handoffs, and returns a pass or block decision over REST and MCP. Join the waitlist.",
  // Absolute base for og:image URLs. Unset on Vercel, Next falls back to the production URL.
  ...(process.env.NEXT_PUBLIC_SITE_URL && { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }),
  openGraph: {
    type: "website",
    siteName: "Quorel",
    title: "Quorel — Early Access",
    description:
      "Stop finding out your agent hallucinated from a support ticket. Pass or block decisions for agent responses before they ship.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quorel — Early Access",
    description:
      "Stop finding out your agent hallucinated from a support ticket. Pass or block decisions for agent responses before they ship.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${raleway.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
