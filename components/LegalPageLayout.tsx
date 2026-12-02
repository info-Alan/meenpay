import React from 'react';
import Link from 'next/link';
import Navbar from './Navbar';
import ConnectSection from './ConnectSection';
import FloatingFishBackground from './FloatingFish';

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  children: React.ReactNode;
}

/**
 * Shared editorial layout for MeenPay legal pages (Privacy Policy, Terms & Conditions).
 */
export default function LegalPageLayout({
  title,
  subtitle,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col relative overflow-x-clip">
      <FloatingFishBackground />
      <Navbar />

      <article className="relative flex-1 pt-8 sm:pt-12 pb-14 sm:pb-20 overflow-hidden">
        {/* Subtle ocean atmosphere glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[380px] rounded-full bg-gradient-to-b from-teal-100/40 via-cyan-50/30 to-transparent blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-4xl px-6 lg:px-12 relative z-10">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-meen-600 transition-colors mb-6 sm:mb-8"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to MeenPay</span>
          </Link>

          {/* Header */}
          <header className="pb-8 sm:pb-10 border-b border-slate-200/80">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
            <p className="mt-4 text-xs font-mono text-slate-400">
              Last updated: {lastUpdated}
            </p>
          </header>

          {/* Legal Content */}
          <div className="mt-8 sm:mt-10 space-y-8 text-sm sm:text-base text-slate-600 leading-relaxed">
            {children}
          </div>
        </div>
      </article>

      <ConnectSection />
    </main>
  );
}

