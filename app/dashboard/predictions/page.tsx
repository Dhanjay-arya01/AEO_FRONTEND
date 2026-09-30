'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Shield,
  Layers,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { getPredictions, AIPrediction } from '@/lib/mock-api';

export default function PredictionsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [predictions, setPredictions] = useState<AIPrediction[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getPredictions();
      setPredictions(data);
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="AI Predictions" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Disclaimer Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 mb-2">
                <Sparkles size={13} />
                <span>AI-Generated Estimates</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Potential Impact Modeling
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Predictive simulations of visibility improvements when recommended technical and content optimizations are deployed.
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 max-w-sm text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Estimates, not guarantees:</span> Search ranking and answer engine inclusion depend on continuous algorithm changes and competitor actions.
              </div>
            </div>
          </div>

          {/* Predictions Cards Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {predictions.map((pred) => {
              const isHigh = pred.potentialImpact === 'High';

              return (
                <div
                  key={pred.id}
                  className="saas-card saas-card-hover p-6 bg-white border border-[#EAE4DE] flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-800">
                        {pred.category} Optimization
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          isHigh ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {pred.potentialImpact} Impact
                      </span>
                    </div>

                    <h2 className="mt-4 text-base font-bold text-[#192235]">
                      {pred.recommendationTitle}
                    </h2>
                    <p className="mt-1 text-xs text-[#8E98A8]">Domain: {pred.projectDomain} · Expected {pred.timeframe}</p>

                    <p className="mt-3 text-xs leading-relaxed text-[#5F6B7C]">
                      {pred.description}
                    </p>

                    {/* Impact Metric Box */}
                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#FAF7F5] border border-[#EAE4DE] p-4 text-center">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                          Estimated Visibility
                        </span>
                        <p className="mt-1 text-xl font-extrabold text-blue-600">
                          {pred.estimatedVisibility}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                          Confidence Score
                        </span>
                        <p className="mt-1 text-xl font-extrabold text-purple-600">
                          {pred.confidence}%
                        </p>
                      </div>
                    </div>

                    {/* Action Items */}
                    <div className="mt-5 space-y-2">
                      <span className="text-xs font-bold text-[#192235]">Recommended Steps:</span>
                      {pred.actionItems.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#5F6B7C]">
                          <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Caveat Footer */}
                  <div className="mt-6 border-t border-[#EAE4DE] pt-4 text-[11px] text-[#8E98A8] italic">
                    {pred.caveat}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
