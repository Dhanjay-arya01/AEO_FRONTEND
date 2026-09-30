'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bell,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  Layers,
  Check,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { getNotifications, NotificationItem } from '@/lib/mock-api';

export default function NotificationsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'UNREAD'>('ALL');

  useEffect(() => {
    async function load() {
      const data = await getNotifications();
      setNotifications(data);
    }
    load();
  }, []);

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const filtered = notifications.filter((n) => {
    if (filter === 'UNREAD') return !n.read;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="Notifications" />

        <main className="flex-1 p-6 sm:p-8 max-w-4xl w-full mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Activity & Alerts
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Real-time updates regarding crawls, search position changes, and new AEO recommendations.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={markAllAsRead}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9D2] bg-white px-3.5 py-2 text-xs font-semibold text-[#192235] hover:bg-[#FAF7F5] transition-colors"
              >
                <Check size={14} />
                <span>Mark all read</span>
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="saas-card bg-white p-3 border border-[#EAE4DE] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilter('ALL')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === 'ALL' ? 'bg-blue-600 text-white' : 'text-[#5F6B7C] hover:bg-[#FAF7F5]'
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter('UNREAD')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === 'UNREAD' ? 'bg-blue-600 text-white' : 'text-[#5F6B7C] hover:bg-[#FAF7F5]'
                }`}
              >
                Unread ({notifications.filter((n) => !n.read).length})
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="saas-card bg-white border border-[#EAE4DE] divide-y divide-[#EAE4DE] overflow-hidden">
            {filtered.map((item) => {
              const iconMap = {
                audit_completed: <CheckCircle2 size={18} className="text-emerald-600" />,
                ranking_changed: <TrendingUp size={18} className="text-blue-600" />,
                new_recommendation: <Sparkles size={18} className="text-purple-600" />,
                pipeline_failed: <AlertTriangle size={18} className="text-rose-600" />,
                worker_status: <Layers size={18} className="text-stone-600" />,
              };

              return (
                <div
                  key={item.id}
                  className={`p-5 flex items-start justify-between gap-4 transition-colors ${
                    !item.read ? 'bg-blue-50/20 font-medium' : 'hover:bg-[#FAF7F5]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5">{iconMap[item.type] || <Bell size={18} />}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#192235]">{item.title}</span>
                        {!item.read && (
                          <span className="h-2 w-2 rounded-full bg-blue-600" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#5F6B7C]">{item.message}</p>
                      <span className="mt-2 block text-[11px] text-[#8E98A8]">{item.timestamp}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {item.link && (
                      <Link
                        href={item.link}
                        className="rounded-lg border border-[#EAE4DE] px-3 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                      >
                        Inspect
                      </Link>
                    )}
                    <button
                      onClick={() => toggleRead(item.id)}
                      className="rounded-lg p-1.5 text-[#8E98A8] hover:text-[#192235]"
                      title={item.read ? 'Mark as unread' : 'Mark as read'}
                    >
                      <Check size={14} />
                    </button>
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
