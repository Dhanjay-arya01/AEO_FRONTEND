'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, ShieldCheck, ArrowRight, UserCheck, Lock, AlertCircle } from 'lucide-react';
import { Logo } from '@/components/layout/Navbar';
import { setSessionUser } from '@/lib/mock-api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // MOCK AUTHENTICATION
  // Replace with the real authentication system in production.
  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(async () => {
      if (email === 'admin@example.com' && password === 'admin123') {
        await setSessionUser({
          id: 'usr_02',
          name: 'Admin User',
          email: 'admin@example.com',
          role: 'ADMIN',
        });
        router.push('/admin');
      } else if (email === 'alex@example.com' && password === 'password123') {
        await setSessionUser({
          id: 'usr_01',
          name: 'Alex Morgan',
          email: 'alex@example.com',
          role: 'USER',
        });
        router.push('/dashboard');
      } else {
        setLoading(false);
        setError('Invalid credentials. Use one of the demo buttons below.');
      }
    }, 300);
  };

  const fillDemo = (role: 'user' | 'admin') => {
    if (role === 'user') {
      setEmail('alex@example.com');
      setPassword('password123');
    } else {
      setEmail('admin@example.com');
      setPassword('admin123');
    }
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] flex flex-col justify-between">
      {/* Top bar */}
      <header className="px-8 py-6 flex items-center justify-between">
        <Logo />
        <Link href="/" className="text-xs font-semibold text-[#5F6B7C] hover:text-[#192235]">
          ← Back to home
        </Link>
      </header>

      {/* Main split layout */}
      <main className="mx-auto w-full max-w-6xl px-6 py-8 flex-1 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Branding & preview */}
        <div className="hidden lg:block space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700">
            <Sparkles size={14} />
            <span>Clearflow Intelligence Workspace</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#192235] leading-tight">
            Optimize your search presence for both humans and AI.
          </h1>
          <p className="text-[#5F6B7C] text-sm leading-relaxed max-w-md">
            Sign in to inspect technical SEO diagnostics, track AI answer engine coverage in Perplexity and ChatGPT, and unlock automated content recommendations.
          </p>

          <div className="saas-card p-5 bg-white space-y-3 border border-[#EAE4DE]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#192235]">Platform Benchmark</span>
              <span className="text-emerald-600 font-semibold">+18.4% visibility</span>
            </div>
            <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full w-3/4" />
            </div>
            <p className="text-[11px] text-[#8E98A8]">
              Verified by 4,920+ automated audits across high-intent SaaS and e-commerce domains.
            </p>
          </div>
        </div>

        {/* Right: Login Card */}
        <div className="saas-card bg-white p-8 sm:p-10 border border-[#EAE4DE] shadow-xl max-w-md w-full mx-auto">
          <div>
            <h2 className="text-2xl font-bold text-[#192235]">Sign in to your workspace</h2>
            <p className="mt-1.5 text-xs text-[#5F6B7C]">
              Welcome back! Choose a demo account or enter credentials.
            </p>
          </div>

          {/* Quick Demo Fill Buttons */}
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => fillDemo('user')}
              className="flex flex-col text-left rounded-xl border border-blue-200 bg-blue-50/50 p-3 hover:border-blue-400 hover:bg-blue-50 transition-all"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Demo User</span>
              <span className="text-xs font-bold text-[#192235] mt-1">Alex Morgan</span>
              <span className="text-[10px] text-[#8E98A8]">alex@example.com</span>
            </button>

            <button
              type="button"
              onClick={() => fillDemo('admin')}
              className="flex flex-col text-left rounded-xl border border-purple-200 bg-purple-50/50 p-3 hover:border-purple-400 hover:bg-purple-50 transition-all"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">Demo Admin</span>
              <span className="text-xs font-bold text-[#192235] mt-1">Admin Operator</span>
              <span className="text-[10px] text-[#8E98A8]">admin@example.com</span>
            </button>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#192235] mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="saas-input w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#192235]">Password</label>
                <span className="text-[11px] text-[#8E98A8]">alex123 / admin123</span>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="saas-input w-full"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-700">
                <AlertCircle size={15} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-xs hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>

            {/* Google Mock Button */}
            <button
              type="button"
              onClick={() => fillDemo('user')}
              className="w-full rounded-xl border border-[#DFD9D2] bg-white py-2.5 text-xs font-semibold text-[#192235] hover:bg-[#FAF7F5] transition-colors flex items-center justify-center gap-2"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27A7.16 7.16 0 0 1 4.9 12c0-.79.14-1.57.38-2.27V6.58H1.25A11.94 11.94 0 0 0 0 12c0 1.92.45 3.74 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#5F6B7C]">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="font-bold text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </main>

      {/* Footer note */}
      <footer className="px-6 py-4 text-center text-[11px] text-[#8E98A8]">
        Mock Authentication Layer · No real credentials sent across external networks.
      </footer>
    </div>
  );
}
