import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteNavbar from "./_components/site-navbar";
import { ErrorWrapper } from "./error-wrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://agentic-console.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Agentic Console",
    template: "%s | Agentic Console",
  },
  description:
    "One-click orchestration dashboard for AI workflows with explicit lifecycle states and observability.",
  applicationName: "Agentic Console",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Agentic Console",
    title: "Agentic Console",
    description:
      "Control, start, stop, and monitor full-fledge AI workflows with clear operational telemetry.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Console",
    description:
      "Run AI workflow operations with one click and monitor token usage, runtime, and status transitions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        <SiteNavbar />
        <div className="flex-1">
          <ErrorWrapper>{children}</ErrorWrapper>
        </div>
      </body>
    </html>
  );
}
