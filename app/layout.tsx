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
    "Quorel grades every agent response for hallucination, prompt injection, PII leaks and unverified handoffs before it ships. MCP-native eval gating. Join the waitlist.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${raleway.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
