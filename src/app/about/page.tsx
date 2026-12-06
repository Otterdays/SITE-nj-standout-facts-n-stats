import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SOURCES } from "@/data/njData";
import { SJ_SOURCES } from "@/data/southJerseyData";

export const metadata: Metadata = {
  title: "About & Sources // NJ ALPHA DOSSIER",
  description:
    "Methodology, dataset vintages, and full primary source bibliography for New Jersey vs. U.S. economic, demographic, and capital intelligence.",
};

const CATEGORIES = [
  "Demographics & Income",
  "Education & Talent",
  "Industry & Real Estate",
  "Taxes, Migration & Incentives",
] as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#07090d] text-[#f3f5f8]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Intelligence Dossier
        </Link>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          About, Methodology &amp; Primary Sources
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          <strong className="text-white">NJ // ALPHA DOSSIER</strong> is built as a decision-grade intelligence brief for founders, operators, investors, and analysts evaluating New Jersey against the U.S. national baseline. Rather than presenting isolated trivia, every metric is framed around{" "}
          <span className="font-mono text-emerald-400">Alpha</span> (purchasing power, talent density, corridor reach) versus{" "}
          <span className="font-mono text-amber-400">Friction</span> (tax burden, property taxes, domestic AGI outflow).
        </p>

        {/* METHODOLOGY GRID */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-[#1e2633] bg-[#0d1117] p-5">
            <div className="font-mono text-xs text-emerald-400">01 // BASELINE VINTAGE</div>
            <h2 className="mt-2 text-base font-semibold text-white">
              2024–2026 Releases
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Demographics, income, housing, and educational attainment draw from 2024 ACS 1-Year / 2025 Census estimates and BEA 2024–2025 personal income tables.
            </p>
          </div>

          <div className="rounded-lg border border-[#1e2633] bg-[#0d1117] p-5">
            <div className="font-mono text-xs text-sky-400">02 // CAPITAL &amp; FLOWS</div>
            <h2 className="mt-2 text-base font-semibold text-white">
              IRS SOI &amp; SBA Profiles
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Domestic AGI migration reflects IRS Statistics of Income (2022–2023 filing period). Small business employment and export shares reflect the SBA 2025 NJ Profile.
            </p>
          </div>

          <div className="rounded-lg border border-[#1e2633] bg-[#0d1117] p-5">
            <div className="font-mono text-xs text-amber-400">03 // CORRIDOR &amp; INCENTIVES</div>
            <h2 className="mt-2 text-base font-semibold text-white">
              Port, CRE &amp; NJEDA
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Industrial leasing (28.8M sq ft) and vacancy (8.9%) come from Cushman &amp; Wakefield Q4 2025; cargo TEUs from PANYNJ; tax credits from NJEDA (2024–2025).
            </p>
          </div>
        </div>

        {/* CATEGORIZED BIBLIOGRAPHY */}
        <div className="mt-12 space-y-10">
          {CATEGORIES.map((category) => {
            const items = SOURCES.filter((s) => s.category === category);
            return (
              <section key={category}>
                <div className="flex items-center justify-between border-b border-[#1e2633] pb-2">
                  <h2 className="text-lg font-semibold text-white">{category}</h2>
                  <span className="font-mono text-xs text-slate-500">
                    {items.length} sources
                  </span>
                </div>
                <div className="mt-4 divide-y divide-[#1e2633] rounded-lg border border-[#1e2633] bg-[#0d1117]">
                  {items.map((src) => (
                    <a
                      key={src.id}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-[#131922] transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-200 group-hover:text-emerald-300 transition-colors">
                          {src.title}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-slate-500">
                          {src.publisher} • {src.year}
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-emerald-400" />
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
        {/* SOUTH JERSEY & 08081 BIBLIOGRAPHY */}
        <div className="mt-14 border-t border-[#1e2633] pt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-semibold text-white">
                South Jersey &amp; ZIP 08081 Sources
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Hyper-local Census ACS, NJ DCA property tax tables, DRPA/PATCO, NJDOT, and City of Philadelphia sources powering the{" "}
                <Link href="/south-jersey" className="text-emerald-400 hover:underline">
                  South Jersey (08081) Dossier
                </Link>
                .
              </p>
            </div>
            <span className="font-mono text-xs text-emerald-400">
              {SJ_SOURCES.length} local sources
            </span>
          </div>

          <div className="mt-5 divide-y divide-[#1e2633] rounded-lg border border-[#1e2633] bg-[#0d1117]">
            {SJ_SOURCES.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-[#131922] transition-colors group"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-200 group-hover:text-emerald-300 transition-colors">
                    {src.title}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-slate-500">
                    {src.publisher} • {src.year} • {src.category}
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-emerald-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
