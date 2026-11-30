'use client';

import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-bold tracking-tight text-lg ${dark ? 'text-white' : 'text-[#192235]'}`}>
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-500/30">
        <Sparkles size={16} fill="currentColor" />
      </span>
      <span>
        clear<span className="text-blue-600">flow</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EAE4DE] bg-[#FAF7F5]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#5F6B7C] md:flex">
          <Link href="/how-it-works" className="hover:text-blue-600 transition-colors">How it works</Link>
          <Link href="/#features" className="hover:text-blue-600 transition-colors">SEO + AEO</Link>
          <Link href="/blog" className="hover:text-blue-600 transition-colors">Blog</Link>
          <Link href="/#pricing" className="hover:text-blue-600 transition-colors">Pricing</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-[#5F6B7C] hover:text-[#192235] transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-colors"
          >
            Start Free Audit
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-10 text-xs text-[#8E98A8]">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#192235]">Clearflow AI</span>
          <span>· Built for modern search &amp; answer engine intelligence.</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/how-it-works" className="hover:text-blue-600 transition-colors">
            How It Works
          </Link>
          <Link href="/blog" className="hover:text-blue-600 transition-colors">
            Blog
          </Link>
          <Link href="/#pricing" className="hover:text-blue-600 transition-colors">
            Pricing
          </Link>
          <Link href="/login" className="hover:text-blue-600 transition-colors">
            Sign In
          </Link>
          <span>© 2026 Clearflow Inc.</span>
        </div>
      </div>
    </footer>
  );
}
