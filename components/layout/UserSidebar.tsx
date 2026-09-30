'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Zap,
  Globe2,
  FileSearch,
  LineChart,
  Sparkles,
  Bell,
  Settings,
  Shield,
  LogOut,
  X,
} from 'lucide-react';
import { Logo } from '@/components/layout/Navbar';

interface UserSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const NAV_LINKS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/pipeline', label: 'Pipeline', icon: Zap, badge: 'Live' },
  { href: '/dashboard/projects', label: 'Projects', icon: Globe2 },
  { href: '/dashboard/audits', label: 'Audits', icon: FileSearch, count: '18' },
  { href: '/dashboard/rankings', label: 'Rankings', icon: LineChart },
  { href: '/dashboard/predictions', label: 'Predictions', icon: Sparkles, badge: 'AI' },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell, count: '2' },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export function UserSidebar({ mobileOpen = false, onCloseMobile }: UserSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs md:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#EAE4DE] bg-white p-5 transition-transform duration-300 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between pb-6">
          <Logo />
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-[#8E98A8] hover:bg-[#F5F1ED] hover:text-[#192235] md:hidden"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="mb-2 px-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
            Workspace
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 shadow-xs'
                    : 'text-[#5F6B7C] hover:bg-[#FAF7F5] hover:text-[#192235]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={isActive ? 'text-blue-600' : 'text-[#8E98A8]'} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="rounded-md bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                    {item.badge}
                  </span>
                )}
                {item.count && (
                  <span className="rounded-md bg-[#F5F1ED] px-2 py-0.5 text-[11px] font-medium text-[#5F6B7C]">
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Switch to Admin link */}
        <div className="border-t border-[#EAE4DE] pt-3 pb-2">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 rounded-xl border border-purple-200/80 bg-purple-50/60 px-3 py-2 text-xs font-semibold text-purple-800 hover:bg-purple-100 transition-colors"
          >
            <Shield size={15} className="text-purple-700" />
            <span>Switch to Admin Console</span>
          </Link>
        </div>

        {/* User Card */}
        <div className="mt-auto border-t border-[#EAE4DE] pt-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#FAF7F5] p-3 border border-[#EAE4DE]/60">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
              AM
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#192235]">Alex Morgan</p>
              <p className="truncate text-[11px] text-[#8E98A8]">alex@example.com</p>
            </div>
            <Link
              href="/login"
              title="Sign out"
              className="rounded-lg p-1 text-[#8E98A8] hover:text-[#192235] hover:bg-white"
            >
              <LogOut size={16} />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
