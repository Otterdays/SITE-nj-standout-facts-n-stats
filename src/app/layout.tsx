import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "NJ // ALPHA DOSSIER — Economic, Demographic & Capital Intelligence",
  description:
    "Data-driven intelligence brief comparing New Jersey vs. the United States across wealth concentration, education density, industry clusters, taxes, and business arbitrage.",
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
      <body className="min-h-full flex flex-col bg-[#07090d] text-[#f3f5f8]">
        <header className="sticky top-0 z-40 border-b border-[#1e2633] bg-[#07090d]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded border border-emerald-500/40 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-400">
                NJ
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-tight text-[#f3f5f8] group-hover:text-emerald-400 transition-colors">
                  NJ // ALPHA DOSSIER
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Economic &amp; Capital Intelligence
                </span>
              </div>
            </Link>

            <nav className="flex items-center gap-1 sm:gap-2 font-mono text-xs">
              <Link
                href="/"
                className="rounded px-2.5 py-1.5 text-slate-300 hover:bg-[#131922] hover:text-white transition-colors"
              >
                NJ Dossier
              </Link>
              <Link
                href="/south-jersey"
                className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20 transition-colors"
              >
                South Jersey (08081)
              </Link>
              <Link
                href="/#counties"
                className="hidden md:inline-block rounded px-2.5 py-1.5 text-slate-300 hover:bg-[#131922] hover:text-white transition-colors"
              >
                Counties
              </Link>
              <Link
                href="/#playbook"
                className="hidden lg:inline-block rounded px-2.5 py-1.5 text-slate-300 hover:bg-[#131922] hover:text-white transition-colors"
              >
                Playbook
              </Link>
              <Link
                href="/about"
                className="rounded border border-[#2d384b] bg-[#131922] px-3 py-1.5 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
              >
                About &amp; Sources
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-[#1e2633] bg-[#07090d] py-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="font-mono text-xs text-slate-400">
              <span className="text-slate-200 font-semibold">NJ // ALPHA DOSSIER</span>{" "}
              — Sourced from U.S. Census ACS, BEA, IRS SOI, SBA, NJEDA &amp; Tax Foundation (2024–2026).
            </div>
            <div className="flex items-center gap-4 font-mono text-xs">
              <Link href="/south-jersey" className="text-emerald-400 hover:underline">
                South Jersey (08081)
              </Link>
              <Link href="/#sources" className="text-slate-400 hover:text-emerald-400 transition-colors">
                Page Citations
              </Link>
              <Link href="/about" className="text-slate-400 hover:text-emerald-400 transition-colors">
                Methodology &amp; Full Bibliography →
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
