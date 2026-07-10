import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MAINTAINER } from "@/lib/maintainer";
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
  metadataBase: new URL("https://webvault-official.vercel.app"),
  title: {
    default: "WebVault — Local Website Locker & Privacy Extension",
    template: "%s | WebVault",
  },
  description:
    "Protect websites locally with 3-tier PIN security, Windows Hello / Touch ID biometrics, timed access passes, and automated focus schedules—with zero tracking.",
  authors: [{ name: MAINTAINER.name, url: MAINTAINER.website }],
  creator: MAINTAINER.name,
  icons: {
    icon: [{ url: "/webvault-icon.png", type: "image/png" }],
    apple: [{ url: "/webvault-icon.png", type: "image/png" }],
  },
  openGraph: {
    title: "WebVault — Local Website Locker & Privacy Extension",
    description:
      "Lock websites locally behind a PIN, Windows Hello biometrics, focus schedules, and tab camouflage.",
    url: "https://webvault-official.vercel.app",
    siteName: "WebVault",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WebVault — Local Website Locker & Privacy Extension",
    description:
      "Lock websites locally with 3-tier PINs, hardware biometrics, and automated focus schedules.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-blue-600/15 selection:text-blue-700 dark:selection:text-blue-300">
        {children}
      </body>
    </html>
  );
}
