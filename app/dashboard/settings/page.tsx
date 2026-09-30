'use client';

import React, { useState } from 'react';
import {
  User,
  Globe2,
  Bell,
  Palette,
  Shield,
  Save,
  CheckCircle2,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';

export default function SettingsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [name, setName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex@example.com');
  const [defaultDomain, setDefaultDomain] = useState('acme.ai');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [auditAlerts, setAuditAlerts] = useState(true);
  const [rankingAlerts, setRankingAlerts] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="Settings" />

        <main className="flex-1 p-6 sm:p-8 max-w-4xl w-full mx-auto space-y-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
              Workspace Settings
            </h1>
            <p className="mt-1 text-sm text-[#5F6B7C]">
              Configure profile information, default crawl domains, and alert delivery channels.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Section 1: Profile */}
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#EAE4DE] pb-3">
                <User size={18} className="text-blue-600" />
                <h2 className="text-sm font-bold text-[#192235]">Profile Information</h2>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-blue-100 text-lg font-bold text-blue-600">
                  AM
                </div>
                <div>
                  <button type="button" className="rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3.5 py-1.5 text-xs font-semibold text-[#192235] hover:bg-[#F5F1ED]">
                    Change Avatar
                  </button>
                  <p className="text-[11px] text-[#8E98A8] mt-1">JPG, PNG or WebP under 2MB</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#192235] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="saas-input w-full"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#192235] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="saas-input w-full"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Website Preferences */}
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#EAE4DE] pb-3">
                <Globe2 size={18} className="text-blue-600" />
                <h2 className="text-sm font-bold text-[#192235]">Website & Crawl Preferences</h2>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#192235] mb-1.5">Default Workspace Website</label>
                <select
                  value={defaultDomain}
                  onChange={(e) => setDefaultDomain(e.target.value)}
                  className="saas-input w-full max-w-sm"
                >
                  <option value="acme.ai">acme.ai (Acme AI)</option>
                  <option value="northstar.dev">northstar.dev (Northstar Labs)</option>
                  <option value="paperandpine.co">paperandpine.co (Paper & Pine)</option>
                </select>
                <p className="mt-1 text-xs text-[#8E98A8]">Automatically selected when opening the dashboard.</p>
              </div>
            </div>

            {/* Section 3: Notifications */}
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-4">
              <div className="flex items-center gap-2 border-b border-[#EAE4DE] pb-3">
                <Bell size={18} className="text-blue-600" />
                <h2 className="text-sm font-bold text-[#192235]">Notification Channels</h2>
              </div>

              <div className="space-y-3 pt-2">
                <label className="flex items-center justify-between text-xs cursor-pointer p-2 rounded-lg hover:bg-[#FAF7F5]">
                  <div>
                    <span className="font-bold text-[#192235]">Email Summaries</span>
                    <p className="text-[11px] text-[#5F6B7C]">Weekly digest of SEO and AEO score movements</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="h-4 w-4 rounded accent-blue-600"
                  />
                </label>

                <label className="flex items-center justify-between text-xs cursor-pointer p-2 rounded-lg hover:bg-[#FAF7F5]">
                  <div>
                    <span className="font-bold text-[#192235]">Audit Completion Alerts</span>
                    <p className="text-[11px] text-[#5F6B7C]">Instant notification when automated headless crawl finishes</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={auditAlerts}
                    onChange={(e) => setAuditAlerts(e.target.checked)}
                    className="h-4 w-4 rounded accent-blue-600"
                  />
                </label>

                <label className="flex items-center justify-between text-xs cursor-pointer p-2 rounded-lg hover:bg-[#FAF7F5]">
                  <div>
                    <span className="font-bold text-[#192235]">Keyword Ranking Movement</span>
                    <p className="text-[11px] text-[#5F6B7C]">Alert when tracked keywords change +/- 3 positions</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={rankingAlerts}
                    onChange={(e) => setRankingAlerts(e.target.checked)}
                    className="h-4 w-4 rounded accent-blue-600"
                  />
                </label>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-between pt-2">
              {saved ? (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <CheckCircle2 size={16} />
                  <span>Preferences saved successfully!</span>
                </div>
              ) : (
                <span className="text-xs text-[#8E98A8]">Changes apply immediately</span>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-colors"
              >
                <Save size={14} />
                <span>Save Preferences</span>
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
