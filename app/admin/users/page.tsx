'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  UserCheck,
  Shield,
  MoreVertical,
  Mail,
  Building,
} from 'lucide-react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminTopbar } from '@/components/layout/AdminTopbar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { getUsers, User } from '@/lib/mock-api';

export default function AdminUsersPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    async function load() {
      const data = await getUsers();
      setUsers(data);
    }
    load();
  }, []);

  const filtered = users.filter((u) => {
    if (filter === 'ACTIVE' && u.status !== 'ACTIVE') return false;
    if (filter === 'SUSPENDED' && u.status !== 'SUSPENDED') return false;
    if (filter === 'ADMIN' && u.role !== 'ADMIN') return false;
    if (filter === 'USER' && u.role !== 'USER') return false;

    if (search.trim() !== '') {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.company && u.company.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <AdminTopbar onOpenMobile={() => setMobileOpen(true)} title="User Directory" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                User Management
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Manage workspace permissions, operational roles, and platform account statuses.
              </p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="saas-card bg-white p-4 border border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {['ALL', 'ACTIVE', 'SUSPENDED', 'ADMIN', 'USER'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    filter === f
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-[#FAF7F5] text-[#5F6B7C] hover:bg-[#F5F1ED] hover:text-[#192235]'
                  }`}
                >
                  {f === 'ALL' ? 'All Users' : f.charAt(0) + f.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
              <Search size={14} className="text-[#8E98A8]" />
              <input
                type="text"
                placeholder="Search name, email, company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-56 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
              />
            </div>
          </div>

          {/* Users Table */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F5] text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                  <tr>
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Company</th>
                    <th className="px-5 py-3.5">Projects</th>
                    <th className="px-5 py-3.5">Audits</th>
                    <th className="px-5 py-3.5">Last Active</th>
                    <th className="px-5 py-3.5">Account Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DE]">
                  {filtered.map((u) => (
                    <tr key={u.id} className="hover:bg-[#FAF7F5] transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-8 w-8 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                            {u.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="font-bold text-[#192235]">{u.name}</p>
                            <p className="text-[11px] text-[#8E98A8]">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            u.role === 'ADMIN'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-stone-100 text-stone-700'
                          }`}
                        >
                          {u.role === 'ADMIN' && <Shield size={10} />}
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#5F6B7C]">{u.company || 'Personal'}</td>
                      <td className="px-5 py-4 font-semibold text-[#192235]">{u.projectCount}</td>
                      <td className="px-5 py-4 font-semibold text-[#192235]">{u.auditCount}</td>
                      <td className="px-5 py-4 text-[#8E98A8]">{u.lastActive}</td>
                      <td className="px-5 py-4">
                        <StatusBadge status={u.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => alert(`Mock: Inspecting user ${u.name}`)}
                          className="font-bold text-blue-600 hover:underline"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
