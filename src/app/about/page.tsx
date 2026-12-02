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
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            <span>About PromptSystem Pro</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Built for Accuracy, Clarity &amp; Instant Delivery
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            PromptSystem Pro specializes in role-based AI prompt systems and enterprise workflow kits. Every release is designed to give users transparent one-time pricing,
            immediate digital access, and reliable inbox delivery without hidden subscriptions.
          </p>
        </div>

        <FounderTrustCard />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <FileCheck2 className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-sm">Structured Quality</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every output is built from clean, structured templates focused on real-world usability.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <Zap className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm">Instant Browser &amp; Inbox Access</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Unlock immediately after checkout and receive a backup copy and receipt in your email inbox.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">One-Time Purchase</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Zero recurring billing or surprise auto-renewals. Pay once for the exact package you choose.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold">Ready to get started?</h3>
            <p className="text-xs text-slate-300 mt-1">
              Return to PromptSystem Pro to configure and download your package.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition shrink-0"
          >
            <span>Go to PromptSystem Pro</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
