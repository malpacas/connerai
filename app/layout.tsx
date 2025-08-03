import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Conner Pope - Founder Building AI Team Collaboration",
  description: "Founder with 2 exits. Building AI-native team collaboration that makes Slack obsolete. Creating the future of work with autonomous AI agents.",
  openGraph: {
    title: "Conner Pope - Founder Building AI Team Collaboration",
    description: "Founder with 2 exits. Building AI-native team collaboration that makes Slack obsolete. Creating the future of work with autonomous AI agents.",
    url: "https://conner.ai",
    siteName: "conner.ai",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@digitalconner",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
