'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/layout/Navbar';
import { setSessionUser } from '@/lib/mock-api';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // MOCK REGISTRATION
    // Replace with real registration in production
    await setSessionUser({
      id: `usr_${Date.now()}`,
      name: name || 'New Creator',
      email: email || 'user@example.com',
      role: 'USER',
    });

    router.push('/onboarding');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] flex flex-col justify-between">
      <header className="px-8 py-6 flex items-center justify-between">
        <Logo />
        <Link href="/login" className="text-xs font-semibold text-[#5F6B7C] hover:text-[#192235]">
          Already have an account? Sign in →
        </Link>
      </header>

      <main className="mx-auto w-full max-w-md px-6 py-8 flex-1 flex flex-col justify-center">
        <div className="saas-card bg-white p-8 sm:p-10 border border-[#EAE4DE] shadow-xl">
          <div className="text-center">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600 mb-3">
              <Sparkles size={20} />
            </div>
            <h1 className="text-2xl font-bold text-[#192235]">Create your account</h1>
            <p className="mt-1 text-xs text-[#5F6B7C]">
              Start auditing your website across Google, ChatGPT, and Perplexity.
            </p>
          </div>

          <form onSubmit={handleSignup} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#192235] mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="saas-input w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#192235] mb-1.5">Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="saas-input w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#192235] mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="saas-input w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#192235] mb-1.5">Confirm Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="saas-input w-full"
              />
            </div>

            {error && (
              <p className="text-xs font-semibold text-rose-600 bg-rose-50 p-2.5 rounded-lg border border-rose-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-xs hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <span>Continue to Onboarding</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#5F6B7C]">
            By continuing, you accept Clearflow&apos;s demo terms & conditions.
          </p>
        </div>
      </main>

      <footer className="px-6 py-4 text-center text-[11px] text-[#8E98A8]">
        Clearflow AI-Powered SEO + AEO Platform
      </footer>
    </div>
  );
}
