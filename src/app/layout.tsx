import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Course Catalog",
  description: "Advanced Web Technologies Course Catalog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Пастельный крем-бэкграунд (bg-stone-50) */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-stone-50 text-slate-800 min-h-screen`}>
        <nav className="flex gap-3 px-8 py-4 border-b border-stone-200/80 bg-white/80 backdrop-blur-sm">
          <Link href="/" className="px-4 py-2 rounded-lg font-bold text-slate-700 hover:bg-amber-100/60 hover:text-amber-900 transition-colors">
            Home
          </Link>
          <Link href="/courses" className="px-4 py-2 rounded-lg font-bold text-slate-700 hover:bg-amber-100/60 hover:text-amber-900 transition-colors">
            Courses
          </Link>
          <Link href="/filter" className="px-4 py-2 rounded-lg font-bold text-slate-700 hover:bg-amber-100/60 hover:text-amber-900 transition-colors">
            Filter
          </Link>
          <Link href="/about" className="px-4 py-2 rounded-lg font-bold text-slate-700 hover:bg-amber-100/60 hover:text-amber-900 transition-colors">
            About
          </Link>
        </nav>
        {children}
      </body>
    </html>
  );
}