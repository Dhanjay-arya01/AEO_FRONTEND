'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, ShieldAlert, LogOut, CheckCircle2 } from 'lucide-react';

interface AdminTopbarProps {
  onOpenMobile?: () => void;
  title?: string;
}

export function AdminTopbar({ onOpenMobile, title }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EAE4DE] bg-white/90 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        {onOpenMobile && (
          <button
            onClick={onOpenMobile}
            className="rounded-lg p-2 text-[#5F6B7C] hover:bg-[#FAF7F5] md:hidden"
            aria-label="Toggle admin menu"
          >
            <Menu size={20} />
          </button>
        )}
        <div>
          {title ? (
            <h1 className="text-lg font-bold text-[#192235]">{title}</h1>
          ) : (
            <div className="flex items-center text-xs text-[#8E98A8]">
              <span className="font-semibold text-purple-700">Admin Console</span>
              <span className="mx-2 text-[#D9D2CA]">/</span>
              <span className="font-medium text-[#192235]">Infrastructure Control</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3.5">
        {/* System Health Badge */}
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <CheckCircle2 size={13} className="text-emerald-600" />
          <span>All 6 Workers Healthy (82ms)</span>
        </div>

        {/* DLQ Alert Counter */}
        <Link
          href="/admin/queues"
          className="flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100 transition-colors"
          title="3 jobs in Dead Letter Queue"
        >
          <ShieldAlert size={14} className="text-amber-600" />
          <span>DLQ: 3</span>
        </Link>

        {/* Admin Account */}
        <div className="flex items-center gap-2.5 border-l border-[#EAE4DE] pl-3.5">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
            AD
          </div>
          <div className="hidden text-left md:block">
            <p className="text-xs font-bold text-[#192235]">Admin Operator</p>
            <p className="text-[10px] text-[#8E98A8]">admin@example.com</p>
          </div>
          <Link
            href="/login"
            className="rounded-lg p-1.5 text-[#8E98A8] hover:bg-[#FAF7F5] hover:text-[#192235] transition-colors"
            title="Log out"
          >
            <LogOut size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
