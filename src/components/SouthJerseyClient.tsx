"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpDown,
  Building2,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Train,
  TrendingUp,
} from "lucide-react";
import {
  LOCAL_AFFLUENT_RING,
  SJ_ANCHORS,
  SJ_ARBITRAGE_HACKS,
  SJ_SEVEN_COUNTIES,
  SJ_SOURCES,
  ZIP_08081_DEMOGRAPHICS,
  ZIP_08081_SIGNALS,
} from "@/data/southJerseyData";

export default function SouthJerseyClient() {
  const [countyFilter, setCountyFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"income" | "home">("income");
  const [anchorFilter, setAnchorFilter] = useState<string>("All");
  const [selectedHackId, setSelectedHackId] = useState<string>(
    SJ_ARBITRAGE_HACKS[0].id
  );
  const [sourceCat, setSourceCat] = useState<string>("All");

  const sourceMap = useMemo(() => {
    const m = new Map<string, (typeof SJ_SOURCES)[number]>();
    for (const s of SJ_SOURCES) m.set(s.id, s);
    return m;
  }, []);

  const ringRows = useMemo(() => {
    const base =
      countyFilter === "All"
        ? LOCAL_AFFLUENT_RING
        : LOCAL_AFFLUENT_RING.filter((t) => t.county === countyFilter);
    return [...base].sort((a, b) =>
      sortBy === "income"
        ? b.medianIncome - a.medianIncome
        : b.medianHomeValue - a.medianHomeValue
    );
  }, [countyFilter, sortBy]);

  const filteredAnchors = useMemo(() => {
    if (anchorFilter === "All") return SJ_ANCHORS;
    return SJ_ANCHORS.filter((a) => a.category === anchorFilter);
  }, [anchorFilter]);

  const activeHack = useMemo(
    () =>
      SJ_ARBITRAGE_HACKS.find((h) => h.id === selectedHackId) ??
      SJ_ARBITRAGE_HACKS[0],
    [selectedHackId]
  );

  const filteredSources = useMemo(() => {
    if (sourceCat === "All") return SJ_SOURCES;
    return SJ_SOURCES.filter((s) => s.category === sourceCat);
  }, [sourceCat]);

  return (
    <div className="min-h-screen bg-[#07090d] text-[#f3f5f8]">
      {/* HERO BRIEFING */}
      <section className="relative border-b border-[#1e2633] grid-backdrop">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Statewide NJ Dossier
            </Link>
            <span className="inline-flex items-center gap-2 rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-400">
              <MapPin className="h-3.5 w-3.5" />
              HYPER-LOCAL BRIEF // ZIP 08081 (SICKLERVILLE / ERIAL) + 7-COUNTY SOUTH JERSEY
            </span>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
                08081 is one of New Jersey&apos;s cleanest income-to-cost arbitrage zones.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Sicklerville / Erial (<span className="font-mono text-white">50,264</span> residents, median age{" "}
                <span className="font-mono text-white">37.9</span>) clears{" "}
                <span className="font-mono text-emerald-400 font-medium">$105,800</span> median household income—above the NJ statewide median—on a{" "}
                <span className="font-mono text-emerald-400 font-medium">$286,200</span> median home value (<span className="font-mono text-white">2.71x</span> price-to-income vs. <span className="font-mono text-slate-400">4.72x</span> statewide). You sit 10–25 minutes from seven $105k–$200k+ suburbs, Rowan&apos;s $2.9B engine, PATCO into Center City, and I-295 logistics.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#affluent-ring"
                  className="inline-flex items-center gap-2 rounded bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#07090d] hover:bg-emerald-400 transition-colors"
                >
                  15–30 Min Wealth Ring
                </a>
                <a
                  href="#sj-hacks"
                  className="inline-flex items-center gap-2 rounded border border-[#2d384b] bg-[#0d1117] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-[#131922] transition-colors"
                >
                  08081 Arbitrage Hacks
                </a>
                <a
                  href="#sj-sources"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {SJ_SOURCES.length} Local Sources →
                </a>
              </div>
            </div>

            {/* 4-CELL 08081 SIGNAL GRID */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#1e2633] bg-[#1e2633] sm:grid-cols-2">
                {ZIP_08081_SIGNALS.map((sig) => (
                  <div key={sig.label} className="bg-[#0d1117] p-4 sm:p-5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {sig.label}
                    </div>
                    <div className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
                      {sig.value}
                    </div>
                    <div className="mt-2 flex flex-col gap-1 border-t border-[#1e2633] pt-2 font-mono text-[11px]">
                      <span className="text-slate-400 tabular-nums">{sig.compare}</span>
                      <span
                        className={
                          sig.tone === "alpha"
                            ? "font-semibold text-emerald-400"
                            : "font-semibold text-sky-400"
                        }
                      >
                        {sig.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15-30 MIN AFFLUENT RING AROUND 08081 */}
      <section id="affluent-ring" className="border-b border-[#1e2633] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                The 15–30 Minute Wealth Ring Around 08081
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
                Live on 08081&apos;s lower cost basis while selling high-ticket B2C, trades, medical, or B2B services into these surrounding pockets.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {["All", "Camden", "Gloucester", "Burlington"].map((c) => (
                <button
                  key={c}
                  onClick={() => setCountyFilter(c)}
                  className={`rounded border px-3 py-1.5 transition-colors cursor-pointer ${
                    countyFilter === c
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                      : "border-[#1e2633] bg-[#0d1117] text-slate-400 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              ))}
              <button
                onClick={() =>
                  setSortBy((prev) => (prev === "income" ? "home" : "income"))
                }
                className="inline-flex items-center gap-1.5 rounded border border-[#2d384b] bg-[#131922] px-3 py-1.5 text-sky-400 hover:border-sky-400/50 transition-colors cursor-pointer"
              >
                <ArrowUpDown className="h-3.5 w-3.5" />
                Sort: {sortBy === "income" ? "Income" : "Home Value"}
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-lg border border-[#1e2633] bg-[#0d1117]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1e2633] bg-[#131922] font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Municipality</th>
                  <th className="px-4 py-3">Drive from 08081</th>
                  <th className="px-4 py-3">Median Income</th>
                  <th className="px-4 py-3">Median Home</th>
                  <th className="px-4 py-3">Price / Income</th>
                  <th className="px-4 py-3">Strategic Angle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2633] text-sm">
                {ringRows.map((town) => {
                  const isHome = town.driveFrom08081 === "Home Base";
                  return (
                    <tr
                      key={town.name}
                      className={
                        isHome
                          ? "bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors"
                          : "hover:bg-[#131922]/70 transition-colors"
                      }
                    >
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="font-semibold text-white">
                          {town.name}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500">
                          {town.county} County
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap">
                        <span
                          className={
                            isHome
                              ? "rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-emerald-300"
                              : "text-sky-400"
                          }
                        >
                          {town.driveFrom08081}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-mono font-semibold text-emerald-400 tabular-nums whitespace-nowrap">
                        {town.medianIncomeDisplay}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-slate-200 tabular-nums whitespace-nowrap">
                        {town.medianHomeDisplay}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap">
                        {town.priceToIncome}
                      </td>
                      <td className="px-4 py-3.5 text-slate-300 max-w-md">
                        {town.angle}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 08081 PROFILE + 7-COUNTY SOUTH JERSEY MACRO */}
      <section className="border-b border-[#1e2633] bg-[#090c12] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* 08081 BREAKDOWN */}
            <div className="lg:col-span-5 rounded-lg border border-[#1e2633] bg-[#0d1117] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">
                  ZIP 08081 Deep Profile
                </h2>
                <span className="font-mono text-xs text-emerald-400">
                  Pop: 50,264
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                Spans parts of <strong className="text-slate-200">Gloucester Twp</strong> (~66.5k pop, $7,920 avg tax in &apos;25) and{" "}
                <strong className="text-slate-200">Winslow Twp</strong> (~40.1k pop, $6,562 avg tax in &apos;25).
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded border border-[#1e2633] bg-[#131922] p-3">
                  <div className="text-slate-400">Bachelor&apos;s+ (25+)</div>
                  <div className="mt-1 text-lg font-semibold text-white tabular-nums">
                    36%
                  </div>
                  <div className="text-[11px] text-slate-500">
                    22% Bach • 14% Grad
                  </div>
                </div>
                <div className="rounded border border-[#1e2633] bg-[#131922] p-3">
                  <div className="text-slate-400">Median Age</div>
                  <div className="mt-1 text-lg font-semibold text-white tabular-nums">
                    37.9 yrs
                  </div>
                  <div className="text-[11px] text-emerald-400">
                    2.2 yrs younger than NJ
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  08081 Racial &amp; Ethnic Mix (ACS)
                </div>
                {ZIP_08081_DEMOGRAPHICS.map((row) => (
                  <div key={row.group} className="space-y-1">
                    <div className="flex justify-between font-mono text-xs">
                      <span className="text-slate-300">{row.group}</span>
                      <span className="text-emerald-400 tabular-nums">
                        {row.pct}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-sm bg-[#131922]">
                      <div
                        className="h-full bg-emerald-400/85"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7-COUNTY SOUTH JERSEY TABLE */}
            <div className="lg:col-span-7 rounded-lg border border-[#1e2633] bg-[#0d1117] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    7-County South Jersey Footprint
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Combined Vintage 2024 population:{" "}
                    <span className="font-mono font-semibold text-white tabular-nums">
                      1,915,827
                    </span>{" "}
                    (~20% of New Jersey).
                  </p>
                </div>
                <span className="font-mono text-xs text-sky-400">
                  Census 2024 / NJ DCA
                </span>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#1e2633] font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      <th className="py-2 pr-3">County</th>
                      <th className="py-2 px-2">Pop (&apos;24)</th>
                      <th className="py-2 px-2">Med. Income</th>
                      <th className="py-2 pl-2">Tax &amp; Economic Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1e2633] text-xs">
                    {SJ_SEVEN_COUNTIES.map((c) => (
                      <tr key={c.name} className="hover:bg-[#131922]/60">
                        <td className="py-3 pr-3 font-semibold text-white whitespace-nowrap">
                          {c.name}
                        </td>
                        <td className="py-3 px-2 font-mono text-slate-300 tabular-nums whitespace-nowrap">
                          {c.populationDisplay}
                        </td>
                        <td className="py-3 px-2 font-mono font-semibold text-emerald-400 tabular-nums whitespace-nowrap">
                          {c.medianIncomeDisplay}
                        </td>
                        <td className="py-3 pl-2">
                          <div className="text-slate-300">{c.role}</div>
                          <div className="mt-0.5 font-mono text-[11px] text-amber-400/90">
                            Tax: {c.propertyTaxNote}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOUTH JERSEY POWER ANCHORS */}
      <section className="border-b border-[#1e2633] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Who Drives the Payrolls &amp; Capital in South Jersey
              </h2>
              <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
                Institutional anchors generating multi-billion-dollar capex, steady high-salaried employment, and B2B contracting around 08081.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {[
                "All",
                "Higher Ed & R&D",
                "Healthcare",
                "Defense & Aviation",
                "Corporate HQ",
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setAnchorFilter(cat)}
                  className={`rounded border px-2.5 py-1.5 transition-colors cursor-pointer ${
                    anchorFilter === cat
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                      : "border-[#1e2633] bg-[#0d1117] text-slate-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredAnchors.map((anchor) => {
              const src = sourceMap.get(anchor.sourceId);
              return (
                <article
                  key={anchor.id}
                  className="flex flex-col justify-between rounded-lg border border-[#1e2633] bg-[#0d1117] p-5 hover:border-[#2d384b] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-sky-400">
                      <span>{anchor.category}</span>
                      <Building2 className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {anchor.name}
                    </h3>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {anchor.location}
                    </div>
                    <div className="mt-3 rounded border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 font-mono text-xs font-semibold text-emerald-300">
                      {anchor.headlineStat}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {anchor.details}
                    </p>
                    <p className="mt-3 border-t border-[#1e2633] pt-3 text-xs leading-relaxed text-slate-400">
                      <strong className="text-slate-200">08081 Edge:</strong>{" "}
                      {anchor.localEdge}
                    </p>
                  </div>

                  {src && (
                    <div className="mt-4 flex items-center justify-between border-t border-[#1e2633] pt-3 font-mono text-[11px] text-slate-500">
                      <span className="truncate pr-2">{src.publisher}</span>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors"
                      >
                        Verify <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08081 OPERATOR ARBITRAGE HACKS */}
      <section
        id="sj-hacks"
        className="border-b border-[#1e2633] bg-[#090c12] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              08081 Operator&apos;s Arbitrage Playbook
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Four concrete financial, tax, logistics, and transit edges specific to operating out of Sicklerville / Erial and South Jersey.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              {SJ_ARBITRAGE_HACKS.map((hack) => {
                const selected = hack.id === activeHack.id;
                return (
                  <button
                    key={hack.id}
                    onClick={() => setSelectedHackId(hack.id)}
                    className={`rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-emerald-500/60 bg-[#0d1117]"
                        : "border-[#1e2633] bg-[#0d1117]/60 hover:border-[#2d384b]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          selected ? "text-emerald-400" : "text-white"
                        }`}
                      >
                        {hack.title}
                      </span>
                      <TrendingUp
                        className={`h-4 w-4 shrink-0 ${
                          selected ? "text-emerald-400" : "text-slate-600"
                        }`}
                      />
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] text-sky-400">
                      {hack.headlineMetric}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 rounded-lg border border-[#1e2633] bg-[#0d1117] p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1e2633] pb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {activeHack.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {activeHack.subtitle}
                  </p>
                </div>
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                  {activeHack.headlineMetric}
                </span>
              </div>

              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {activeHack.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded border border-sky-500/25 bg-sky-500/5 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sky-400">
                  <Train className="h-3.5 w-3.5" />
                  Actionable Play from 08081
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeHack.actionablePlay}
                </p>
              </div>

              {sourceMap.get(activeHack.sourceId) && (
                <div className="mt-5 flex items-center justify-between border-t border-[#1e2633] pt-3 font-mono text-xs text-slate-500">
                  <span>
                    Primary Source: {sourceMap.get(activeHack.sourceId)?.publisher}
                  </span>
                  <a
                    href={sourceMap.get(activeHack.sourceId)?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
                  >
                    Open Source <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SOUTH JERSEY SOURCES */}
      <section id="sj-sources" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                South Jersey &amp; 08081 Verified Sources
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Primary U.S. Census, NJ DCA, NJDOT, DRPA/PATCO, City of Philadelphia, and institutional sources.{" "}
                <Link href="/about" className="text-emerald-400 hover:underline">
                  View complete statewide + local bibliography →
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              {[
                "All",
                "08081 & Local Demographics",
                "Counties & Property Taxes",
                "Economic Anchors & CRE",
                "Transit & Tax Arbitrage",
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSourceCat(cat)}
                  className={`rounded border px-2.5 py-1 transition-colors cursor-pointer ${
                    sourceCat === cat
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
                      [SJ-{String(idx + 1).padStart(2, "0")}] {src.category}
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
