import type { Metadata } from 'next';
import Link from 'next/link';
import { FounderTrustCard } from '@/components/FounderTrustCard';
import { ShieldCheck, FileCheck2, Zap, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About PromptSystem Pro | Founder & Methodology',
  description:
    'Learn about PromptSystem Pro, founded by Aziz Dogru, LL.B. (Hacettepe University Faculty of Law, 10+ years legal practice experience), delivering role-based AI prompt systems and enterprise workflow kits.',
  alternates: {
    canonical: 'https://promptsystem-pro.vercel.app/about',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
          About PromptSystem Pro
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Built for Precision, Transparency &amp; Instant Delivery
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
          PromptSystem Pro specializes in role-based AI prompt systems and enterprise workflow kits. Every release is designed to give users transparent one-time pricing,
          immediate digital access, and reliable inbox delivery without hidden subscriptions.
        </p>
      </div>

      <FounderTrustCard />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-2">
          <FileCheck2 className="w-5 h-5 text-blue-400" />
          <h3 className="font-bold text-white text-sm">Structured Quality</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Built from clean, structured schemas focused on real-world accuracy and usability.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-2">
          <Zap className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-white text-sm">Instant Browser &amp; Inbox Access</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Unlock immediately after checkout and receive a backup copy and receipt in your inbox.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-white text-sm">One-Time Purchase</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Zero recurring billing or surprise auto-renewals. Pay once for the exact package you choose.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">Ready to get started?</h3>
          <p className="text-xs text-slate-400 mt-1">
            Explore PromptSystem Pro and generate your package in minutes.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition shrink-0"
        >
          <span>Go to PromptSystem Pro</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
