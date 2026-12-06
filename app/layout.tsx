import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bittensor Wrapped 2026",
  description: "The year in Bittensor: numbers, subnets, builders, moments.",
  openGraph: { title: "Bittensor Wrapped 2026", description: "The year in Bittensor, one screen at a time." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
