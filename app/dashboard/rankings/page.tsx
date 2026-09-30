'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LineChart,
  ArrowUp,
  ArrowDown,
  Minus,
  Search,
  Sparkles,
  TrendingUp,
  Globe2,
  ExternalLink,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { BarChartComponent } from '@/components/charts/BarChartComponent';
import { getRankings, KeywordRanking } from '@/lib/mock-api';

export default function RankingsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [rankings, setRankings] = useState<KeywordRanking[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      const data = await getRankings();
      setRankings(data);
    }
    load();
  }, []);

  const filteredRankings = rankings.filter((r) =>
    r.keyword.toLowerCase().includes(search.toLowerCase())
  );

  const chartData = rankings.map((r) => ({
    label: r.keyword.split(' ').slice(0, 2).join(' '),
    value: r.visibilityScore,
    secondaryValue: Math.round(r.searchVolume / 100),
  }));

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="Keyword Rankings" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Search Engine Rankings
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Daily SERP position movements, search volumes, and calculated visibility indices.
              </p>
            </div>

            <span className="rounded-xl border border-[#EAE4DE] bg-white px-3 py-1.5 text-xs font-semibold text-[#5F6B7C]">
              Sync Frequency: Every 24h
            </span>
          </div>

          {/* Visibility Chart Card */}
          <div className="saas-card bg-white p-6 border border-[#EAE4DE]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-[#192235]">Keyword Visibility Index</h2>
                <p className="text-xs text-[#5F6B7C]">Comparative visibility score vs. monthly search volume</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> Visibility Score (0-100)
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-400" /> Volume Scale
                </span>
              </div>
            </div>
            <BarChartComponent data={chartData} height={180} />
          </div>

          {/* Table Card */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="p-5 border-b border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-[#192235]">Tracked Keywords</h2>
                <p className="text-xs text-[#5F6B7C]">Position changes across Google and Bing SERP indexes</p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
                <Search size={14} className="text-[#8E98A8]" />
                <input
                  type="text"
                  placeholder="Filter keywords..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-48 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F5] text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                  <tr>
                    <th className="px-5 py-3.5">Keyword</th>
                    <th className="px-5 py-3.5">Current Rank</th>
                    <th className="px-5 py-3.5">Previous Rank</th>
                    <th className="px-5 py-3.5">Movement</th>
                    <th className="px-5 py-3.5">Search Volume</th>
                    <th className="px-5 py-3.5">Visibility</th>
                    <th className="px-5 py-3.5">Search Intent</th>
                    <th className="px-5 py-3.5 text-right">Target URL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DE]">
                  {filteredRankings.map((r) => {
                    const isPositive = r.movement > 0;
                    const isNegative = r.movement < 0;

                    return (
                      <tr key={r.id} className="hover:bg-[#FAF7F5] transition-colors">
                        <td className="px-5 py-4 font-bold text-[#192235]">{r.keyword}</td>
                        <td className="px-5 py-4">
                          <span className="font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded text-sm">
                            #{r.currentPosition}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-[#8E98A8]">#{r.previousPosition}</td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1 font-bold text-xs ${
                              isPositive
                                ? 'text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded'
                                : isNegative
                                ? 'text-rose-600 bg-rose-50 px-2 py-0.5 rounded'
                                : 'text-stone-500 bg-stone-50 px-2 py-0.5 rounded'
                            }`}
                          >
                            {isPositive ? (
                              <ArrowUp size={13} />
                            ) : isNegative ? (
                              <ArrowDown size={13} />
                            ) : (
                              <Minus size={13} />
                            )}
                            <span>{Math.abs(r.movement)} pos</span>
                          </span>
                        </td>
                        <td className="px-5 py-4 text-[#5F6B7C] font-semibold">
                          {r.searchVolume.toLocaleString()} /mo
                        </td>
                        <td className="px-5 py-4 font-bold text-[#192235]">{r.visibilityScore}%</td>
                        <td className="px-5 py-4">
                          <span className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700">
                            {r.intent}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <a
                            href={r.bestUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                          >
                            <span className="truncate max-w-[120px] font-mono text-[11px]">
                              {r.bestUrl.replace(/^https?:\/\//, '')}
                            </span>
                            <ExternalLink size={11} />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
