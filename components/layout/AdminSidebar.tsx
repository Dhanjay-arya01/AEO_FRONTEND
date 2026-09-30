'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Zap,
  FileSearch,
  Users,
  Activity,
  Layers,
  Terminal,
  ArrowLeft,
  X,
  ShieldCheck,
} from 'lucide-react';

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const PRIMARY_LINKS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/pipeline', label: 'Pipeline', icon: Zap, badge: 'Live' },
  { href: '/admin/audits', label: 'Audits', icon: FileSearch },
  { href: '/admin/users', label: 'Users', icon: Users },
];

const SYSTEM_LINKS = [
  { href: '/admin/health', label: 'Health', icon: Activity },
  { href: '/admin/queues', label: 'Queues', icon: Layers },
  { href: '/admin/logs', label: 'Logs', icon: Terminal },
];

export function AdminSidebar({ mobileOpen = false, onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();

  const renderLink = (item: typeof PRIMARY_LINKS[0]) => {
    const Icon = item.icon;
    const isActive =
      item.href === '/admin'
        ? pathname === '/admin'
        : pathname.startsWith(item.href);

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onCloseMobile}
        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
          isActive
            ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
            : 'text-slate-400 hover:bg-white/5 hover:text-white'
        }`}
      >
        <div className="flex items-center gap-3">
          <Icon size={17} className={isActive ? 'text-white' : 'text-slate-400'} />
          <span>{item.label}</span>
        </div>
        {item.badge && (
          <span className="rounded-md bg-blue-500/20 border border-blue-400/30 px-1.5 py-0.5 text-[10px] font-bold text-blue-300">
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800 bg-[#0F172A] p-5 text-white transition-transform duration-300 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between pb-6">
          <Link href="/admin" className="flex items-center gap-2.5 font-bold tracking-tight text-lg text-white">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-purple-600 text-white shadow-sm shadow-purple-500/30">
              <ShieldCheck size={17} />
            </span>
            <span>
              clear<span className="text-purple-400">ops</span>
            </span>
            <span className="rounded-md bg-purple-950 border border-purple-800 px-1.5 py-0.5 text-[9px] font-bold text-purple-300 tracking-wider">
              ADMIN
            </span>
          </Link>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white md:hidden"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="mb-2 px-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Operations
          </p>
        </div>

        <nav className="space-y-1">{PRIMARY_LINKS.map(renderLink)}</nav>

        <div className="mt-8 mb-2 px-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            System & Infrastructure
          </p>
        </div>

        <nav className="space-y-1">{SYSTEM_LINKS.map(renderLink)}</nav>

        {/* Return to User Workspace */}
        <div className="mt-auto border-t border-slate-800 pt-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 rounded-xl border border-slate-700/60 bg-slate-800/60 px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Return to User Workspace</span>
          </Link>

          <div className="mt-3 flex items-center gap-3 px-2 py-1 text-slate-400 text-xs">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px]">System Status: Nominal</span>
          </div>
        </div>
      </aside>
    </>
  );
}
