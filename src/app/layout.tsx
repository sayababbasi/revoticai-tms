import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ScreenTimeTracker } from "@/components/ScreenTimeTracker";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Revotic TMS — Project Management & Team Collaboration",
  description: "Revotic TMS is a modern workspace for managing projects, teams, tasks, and conversations in one place.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-[#FAFAF9] text-stone-900 font-sans min-h-screen selection:bg-blue-100 selection:text-blue-900">
        <ScreenTimeTracker />
        {children}
      </body>
    </html>
  );
}
