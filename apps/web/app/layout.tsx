import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VisionPilot — AI-Powered Career Intelligence",
    template: "%s | VisionPilot",
  },
  description:
    "VisionPilot analyzes your skills, personality, and goals to deliver personalized career recommendations, learning roadmaps, mentor matches, and placement preparation — powered by AI.",
  keywords: [
    "career guidance",
    "AI career",
    "learning roadmap",
    "skill gap analysis",
    "mentor matching",
    "placement preparation",
    "career intelligence",
  ],
  openGraph: {
    title: "VisionPilot — AI-Powered Career Intelligence",
    description: "Your career shouldn't be a guess.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
