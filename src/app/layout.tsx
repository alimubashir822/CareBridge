import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { CareDataProvider } from "@/context/CareDataContext";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CareBridge AI - The Intelligent Care Coordination Platform",
  description:
    "CareBridge AI connects seniors, family members, caregivers, nurses, and organizations into a unified, intelligent healthcare coordination operating system. Managing medication compliance, wellness tracking, schedules, and secure messaging.",
  keywords: [
    "senior care",
    "care coordination",
    "medication tracking",
    "family portal",
    "caregiver scheduler",
    "nurse dashboard",
    "elder care management",
    "AI healthcare SaaS",
  ],
  authors: [{ name: "CareBridge AI Team" }],
  openGraph: {
    title: "CareBridge AI - The Intelligent Care Coordination Platform",
    description: "The complete Care Coordination Operating System for modern elder care.",
    type: "website",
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
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-200">
        <CareDataProvider>{children}</CareDataProvider>
      </body>
    </html>
  );
}
