'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Search, Bell, Plus, ExternalLink } from 'lucide-react';

interface UserTopbarProps {
  onOpenMobile?: () => void;
  title?: string;
}

export function UserTopbar({ onOpenMobile, title }: UserTopbarProps) {
  const [search, setSearch] = useState('');

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EAE4DE] bg-white/90 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        {onOpenMobile && (
          <button
            onClick={onOpenMobile}
            className="rounded-lg p-2 text-[#5F6B7C] hover:bg-[#FAF7F5] md:hidden"
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </button>
        )}
        {title ? (
          <h1 className="text-lg font-bold text-[#192235]">{title}</h1>
        ) : (
          <div className="flex items-center text-xs text-[#8E98A8]">
            <span>Workspace</span>
            <span className="mx-2 text-[#D9D2CA]">/</span>
            <span className="font-semibold text-[#192235]">Clearflow Cloud</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Quick Search */}
        <div className="hidden sm:flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
          <Search size={14} className="text-[#8E98A8]" />
          <input
            type="text"
            placeholder="Search projects, audits..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-44 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
          />
        </div>

        {/* Notifications */}
        <Link
          href="/dashboard/notifications"
          className="relative rounded-xl border border-[#EAE4DE] p-2 text-[#5F6B7C] hover:bg-[#FAF7F5] hover:text-[#192235] transition-colors"
          title="Notifications"
        >
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
        </Link>

        {/* Start New Audit */}
        <Link
          href="/onboarding"
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors"
        >
          <Plus size={15} />
          <span>New Audit</span>
        </Link>
      </div>
    </header>
  );
}
