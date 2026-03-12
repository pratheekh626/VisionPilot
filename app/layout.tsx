import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Vision Pilot",
  description:
    "Challenge-based AI career discovery platform with immersive domains, adaptive roadmaps, community, and hiring pathways.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
