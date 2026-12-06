"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Compass,
  DollarSign,
  ExternalLink,
  Factory,
  GraduationCap,
  Search,
  ShieldAlert,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  BENCHMARKS,
  COUNTY_PROFILES,
  ETHNIC_DEMOGRAPHICS,
  HERO_SIGNALS,
  PLAYBOOK_STRATEGIES,
  SOURCES,
  type LensCategory,
} from "@/data/njData";

const LENS_OPTIONS: { id: LensCategory; label: string; icon: React.ReactNode }[] = [
  { id: "all", label: "All Intelligence", icon: <Compass className="h-3.5 w-3.5" /> },
  { id: "wealth", label: "Wealth & Capital", icon: <DollarSign className="h-3.5 w-3.5" /> },
  { id: "talent", label: "Talent & Education", icon: <GraduationCap className="h-3.5 w-3.5" /> },
  { id: "demographics", label: "Demographics", icon: <Users className="h-3.5 w-3.5" /> },
  { id: "industry", label: "Industry & Corridor", icon: <Factory className="h-3.5 w-3.5" /> },
  { id: "friction", label: "Tax & Friction", icon: <ShieldAlert className="h-3.5 w-3.5" /> },
];

export default function DashboardClient() {
  const [activeLens, setActiveLens] = useState<LensCategory>("all");
  const [query, setQuery] = useState("");
  const [corridorFilter, setCorridorFilter] = useState<string>("All");
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string>(
    PLAYBOOK_STRATEGIES[0].id
  );
  const [sourceCategoryFilter, setSourceCategoryFilter] = useState<string>("All");

  const filteredBenchmarks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BENCHMARKS.filter((item) => {
      const matchesLens = activeLens === "all" || item.category === activeLens;
      const matchesQuery =
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.insight.toLowerCase().includes(q) ||
        item.njValue.toLowerCase().includes(q) ||
        item.survey.toLowerCase().includes(q);
      return matchesLens && matchesQuery;
    });
  }, [activeLens, query]);

  const filteredCounties = useMemo(() => {
    if (corridorFilter === "All") return COUNTY_PROFILES;
    return COUNTY_PROFILES.filter((c) => c.corridor === corridorFilter);
  }, [corridorFilter]);

  const activePlaybook = useMemo(
    () =>
      PLAYBOOK_STRATEGIES.find((p) => p.id === selectedPlaybookId) ??
      PLAYBOOK_STRATEGIES[0],
    [selectedPlaybookId]
  );

  const filteredSources = useMemo(() => {
    if (sourceCategoryFilter === "All") return SOURCES;
    return SOURCES.filter((s) => s.category === sourceCategoryFilter);
  }, [sourceCategoryFilter]);

  const sourceMap = useMemo(() => {
    const map = new Map<string, (typeof SOURCES)[number]>();
    for (const s of SOURCES) map.set(s.id, s);
    return map;
  }, []);

  return (
    <div className="min-h-screen bg-[#07090d] text-[#f3f5f8]">
      {/* HERO BRIEFING */}
      <section className="relative border-b border-[#1e2633] grid-backdrop">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded border border-[#2d384b] bg-[#0d1117] px-3 py-1 font-mono text-[11px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                STATE INTELLIGENCE BRIEF // NJ vs. US BASELINE (2024–2026)
              </div>
              <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#f3f5f8] sm:text-5xl sm:leading-[1.08]">
                New Jersey is a compressed, high-income market disguised as a corridor state.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                9.55 million residents packed into 8,722 square miles—the highest density in America—earning{" "}
                <span className="font-mono text-emerald-400 font-medium">+27.8%</span> above the U.S. median household income, with{" "}
                <span className="font-mono text-emerald-400 font-medium">22%</span> of households clearing $200k+. Below is the unvarnished playbook: where the wealth sits, where the talent clusters, and how to price in the tax friction.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#benchmarks"
                  className="inline-flex items-center gap-2 rounded bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#07090d] hover:bg-emerald-400 transition-colors"
                >
                  Explore NJ vs. US Spreads
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#playbook"
                  className="inline-flex items-center gap-2 rounded border border-[#2d384b] bg-[#0d1117] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-[#131922] transition-colors"
                >
                  Jump to Business Playbook
                </a>
                <Link
                  href="/south-jersey"
                  className="inline-flex items-center gap-2 rounded border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  South Jersey / 08081 Brief →
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  26 Verified Sources →
                </Link>
              </div>
            </div>

            {/* 4-CELL SIGNAL STRIP */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#1e2633] bg-[#1e2633] sm:grid-cols-2">
                {HERO_SIGNALS.map((sig) => (
                  <div key={sig.label} className="bg-[#0d1117] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {sig.label}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {sig.note}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
                      {sig.nj}
                    </div>
                    <div className="mt-2 flex items-center justify-between border-t border-[#1e2633] pt-2 font-mono text-xs">
                      <span className="text-slate-400 tabular-nums">US: {sig.us}</span>
                      <span
                        className={
                          sig.tone === "alpha"
                            ? "font-semibold text-emerald-400"
                            : "font-semibold text-amber-400"
                        }
                      >
                        {sig.spread}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENCHMARK MATRIX */}
      <section id="benchmarks" className="border-b border-[#1e2633] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                NJ vs. U.S. Benchmark Spreads
              </h2>
              <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
                Every metric pairs New Jersey against the national baseline so you can isolate real structural advantages from high-cost friction.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter metrics (e.g. income, VC, tax)..."
                className="w-full rounded border border-[#2d384b] bg-[#0d1117] py-2 pl-9 pr-3 font-mono text-xs text-slate-200 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* LENS TABS */}
          <div className="mt-6 flex flex-wrap gap-2">
            {LENS_OPTIONS.map((opt) => {
              const active = activeLens === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setActiveLens(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                      : "border-[#1e2633] bg-[#0d1117] text-slate-400 hover:border-[#2d384b] hover:text-slate-200"
                  }`}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* BENCHMARK GRID */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredBenchmarks.map((item) => {
              const src = sourceMap.get(item.sourceId);
              const badgeClass =
                item.deltaTone === "alpha"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : item.deltaTone === "friction"
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                  : "border-sky-500/30 bg-sky-500/10 text-sky-400";

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-[#1e2633] bg-[#0d1117] p-5 hover:border-[#2d384b] transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {item.label}
                        </h3>
                        <span className="font-mono text-[11px] text-slate-500">
                          {item.survey}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded border px-2 py-0.5 font-mono text-xs font-medium tabular-nums ${badgeClass}`}
                      >
                        {item.delta}
                      </span>
                    </div>

                    {/* COMPARISON BARS */}
                    <div className="mt-4 space-y-2.5 font-mono text-xs">
                      <div>
                        <div className="mb-1 flex justify-between">
                          <span className="text-slate-300 font-medium">New Jersey</span>
                          <span className="text-white font-semibold tabular-nums">
                            {item.njValue}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-sm bg-[#131922]">
                          <div
                            className={`h-full rounded-sm ${
                              item.deltaTone === "friction"
                                ? "bg-amber-400"
                                : "bg-emerald-400"
                            }`}
                            style={{ width: `${item.njBarPct}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="mb-1 flex justify-between">
                          <span className="text-slate-500">U.S. Baseline</span>
                          <span className="text-slate-400 tabular-nums">
                            {item.usValue}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-sm bg-[#131922]">
                          <div
                            className="h-full rounded-sm bg-sky-400/70"
                            style={{ width: `${item.usBarPct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {item.insight}
                    </p>
                  </div>

                  {src && (
                    <div className="mt-4 flex items-center justify-between border-t border-[#1e2633] pt-3 font-mono text-[11px] text-slate-500">
                      <span className="truncate pr-2">Source: {src.publisher}</span>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors"
                      >
                        Verify
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {filteredBenchmarks.length === 0 && (
            <div className="mt-6 rounded-lg border border-[#1e2633] bg-[#0d1117] p-8 text-center font-mono text-sm text-slate-400">
              No metrics matched &ldquo;{query}&rdquo;. Clear the search or switch lens.
            </div>
          )}
        </div>
      </section>

      {/* DUAL-METRO & DEMOGRAPHIC COMPOSITION */}
      <section className="border-b border-[#1e2633] bg-[#090c12] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* DEMOGRAPHIC MIX */}
            <div className="lg:col-span-6 rounded-lg border border-[#1e2633] bg-[#0d1117] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">
                  Demographic &amp; Talent Composition
                </h2>
                <span className="font-mono text-xs text-slate-400">2024 ACS</span>
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                NJ is significantly more international (23.9% foreign-born vs. 14.3% US) and slightly older (40.1 median age vs. 39.2 US), creating a high-earning, diverse test market.
              </p>

              <div className="mt-6 space-y-4">
                {ETHNIC_DEMOGRAPHICS.map((row) => (
                  <div key={row.group} className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-slate-200">{row.group}</span>
                      <span className="tabular-nums text-slate-400">
                        <strong className="text-emerald-400">{row.nj}%</strong> NJ{" "}
                        <span className="text-slate-600">|</span>{" "}
                        <span className="text-sky-400">{row.us}%</span> US
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-2 overflow-hidden rounded-sm bg-[#131922]">
                        <div
                          className="h-full bg-emerald-400"
                          style={{ width: `${row.nj}%` }}
                        />
                      </div>
                      <div className="h-2 overflow-hidden rounded-sm bg-[#131922]">
                        <div
                          className="h-full bg-sky-400/75"
                          style={{ width: `${row.us}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* DUAL METRO + MIGRATION DYNAMICS */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="rounded-lg border border-[#1e2633] bg-[#0d1117] p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-white">
                    The Dual-Metro Arbitrage
                  </h2>
                  <span className="font-mono text-xs text-sky-400">~$5.8T Corridor</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  New Jersey is the only state split directly across two Tier-1 East Coast metros—giving businesses simultaneous access to{" "}
                  <strong className="text-white">60M+ consumers within 250 miles</strong> (~1/3 of U.S. GDP).
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 font-mono text-xs">
                  <div className="rounded border border-[#1e2633] bg-[#131922] p-3.5">
                    <div className="text-slate-400">North &amp; Central NJ</div>
                    <div className="mt-1 text-base font-semibold text-white">
                      NYC–Newark–Jersey City MSA
                    </div>
                    <div className="mt-1 text-emerald-400 tabular-nums">
                      19.9M Pop • 450k+ Daily NY Commuters
                    </div>
                  </div>
                  <div className="rounded border border-[#1e2633] bg-[#131922] p-3.5">
                    <div className="text-slate-400">South NJ</div>
                    <div className="mt-1 text-base font-semibold text-white">
                      Philly–Camden–Wilmington MSA
                    </div>
                    <div className="mt-1 text-sky-400 tabular-nums">
                      6.3M Pop • Lower Commercial Basis
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#1e2633] bg-[#0d1117] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">
                    Capital Flow Reality (IRS SOI Migration)
                  </h3>
                  <span className="font-mono text-xs text-amber-400">
                    -$2.56B Net AGI / yr
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Don&apos;t misread the headlines: NJ loses net AGI primarily to{" "}
                  <strong className="text-white">Florida (&gt;$2B/yr)</strong> and TX/NC among retirees and tax-sensitive filers—while{" "}
                  <strong className="text-emerald-400">
                    gaining strong high-income inflows from New York City
                  </strong>{" "}
                  as prime-age earners trade Manhattan apartments for NJ school districts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTY WEALTH & ARBITRAGE TABLE */}
      <section id="counties" className="border-b border-[#1e2633] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                County Wealth &amp; Corridor Matrix
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Top-earning NJ counties (ACS) paired with strategic operational hubs (Hudson &amp; Middlesex).
              </p>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {["All", "NYC Metro", "Central / Corridor"].map((c) => (
                <button
                  key={c}
                  onClick={() => setCorridorFilter(c)}
                  className={`rounded border px-3 py-1.5 transition-colors cursor-pointer ${
                    corridorFilter === c
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                      : "border-[#1e2633] bg-[#0d1117] text-slate-400 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-[#1e2633] bg-[#0d1117]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1e2633] bg-[#131922] font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">County</th>
                  <th className="px-4 py-3">Median Income / Profile</th>
                  <th className="px-4 py-3">vs. US</th>
                  <th className="px-4 py-3">Corridor</th>
                  <th className="px-4 py-3">Primary Edge &amp; Hubs</th>
                  <th className="px-4 py-3">Target Business Play</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2633] text-sm">
                {filteredCounties.map((county) => (
                  <tr
                    key={county.name}
                    className="hover:bg-[#131922]/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-white whitespace-nowrap">
                      {county.name}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-emerald-400 font-semibold tabular-nums whitespace-nowrap">
                      {county.medianIncomeDisplay}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap">
                      {county.vsUsMultiple}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-sky-400 whitespace-nowrap">
                      {county.corridor}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-medium text-slate-200">
                        {county.primaryEdge}
                      </div>
                      <div className="font-mono text-xs text-slate-500">
                        {county.keyHubs}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-300 max-w-xs">
                      {county.targetPlay}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PLAYBOOK */}
      <section id="playbook" className="border-b border-[#1e2633] bg-[#090c12] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              The NJ Financial &amp; Business Playbook
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Select an operating thesis to see the exact corridors, hard benchmarks, and NJEDA tax-credit offsets that make New Jersey pencil out.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* STRATEGY SELECTOR */}
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              {PLAYBOOK_STRATEGIES.map((strat) => {
                const selected = strat.id === activePlaybook.id;
                return (
                  <button
                    key={strat.id}
                    onClick={() => setSelectedPlaybookId(strat.id)}
                    className={`rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-emerald-500/60 bg-[#0d1117]"
                        : "border-[#1e2633] bg-[#0d1117]/60 hover:border-[#2d384b]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-semibold text-sm ${
                          selected ? "text-emerald-400" : "text-white"
                        }`}
                      >
                        {strat.name}
                      </span>
                      <TrendingUp
                        className={`h-4 w-4 shrink-0 ${
                          selected ? "text-emerald-400" : "text-slate-600"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                      {strat.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* STRATEGY DOSSIER PANEL */}
            <div className="lg:col-span-8 rounded-lg border border-[#1e2633] bg-[#0d1117] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e2633] pb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {activePlaybook.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {activePlaybook.tagline}
                  </p>
                </div>
                <Building2 className="h-5 w-5 text-emerald-400 hidden sm:block" />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {activePlaybook.keyMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded border border-[#1e2633] bg-[#131922] p-3.5"
                  >
                    <div className="font-mono text-[11px] text-slate-400">
                      {m.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Target Corridors
                  </div>
                  <ul className="mt-2 space-y-1.5 font-mono text-xs text-sky-300">
                    {activePlaybook.targetCorridors.map((c) => (
                      <li key={c} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    State Tax-Credit Offsets (NJEDA)
                  </div>
                  <ul className="mt-2 space-y-1.5 font-mono text-xs text-emerald-300">
                    {activePlaybook.incentives.map((inc) => (
                      <li key={inc} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded border border-emerald-500/20 bg-emerald-500/5 p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  Execution Edge
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activePlaybook.executionEdge}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOURCES & CITATIONS AT BOTTOM OF PAGE */}
      <section id="sources" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Verified Sources &amp; Citations
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                All figures are anchored to primary federal, state, and institutional releases (2024–2026).{" "}
                <Link href="/about" className="text-emerald-400 hover:underline">
                  View full methodology on About page →
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              {[
                "All",
                "Demographics & Income",
                "Education & Talent",
                "Industry & Real Estate",
                "Taxes, Migration & Incentives",
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSourceCategoryFilter(cat)}
                  className={`rounded border px-2.5 py-1 transition-colors cursor-pointer ${
                    sourceCategoryFilter === cat
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                      : "border-[#1e2633] bg-[#0d1117] text-slate-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSources.map((src, idx) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded border border-[#1e2633] bg-[#0d1117] p-4 hover:border-emerald-500/40 hover:bg-[#131922] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    <span>
                      [{String(idx + 1).padStart(2, "0")}] {src.category}
                    </span>
                    <span>{src.year}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-slate-200 group-hover:text-emerald-300 transition-colors">
                    {src.title}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span className="truncate pr-2">{src.publisher}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-emerald-400" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
