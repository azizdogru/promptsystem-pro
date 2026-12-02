import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Scale, RefreshCw, FileCheck2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Disclaimer & Refund Policy | PromptSystem Pro',
  description:
    'Official legal disclaimer, UPL compliance notice, and 14-day refund policy for PromptSystem Pro.',
  alternates: {
    canonical: 'https://promptsystem-pro.vercel.app/disclaimer',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-500">
            <ShieldCheck className="w-4 h-4" />
            <span>Transparency &amp; Buyer Protection</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Disclaimer &amp; Refund Policy</h1>
          <p className="text-sm text-slate-300 leading-relaxed">Last Updated: December 2026 &bull; PromptSystem Pro</p>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-blue-500" />
            <span>1. Informational &amp; Productivity Software Disclaimer</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            <strong>PromptSystem Pro</strong> (operated by Legal Delivery Portal) provides digital templates, datasets, and
            workflow tools for informational and business productivity purposes. We do not provide licensed financial,
            legal, immigration, or medical advice. Users are responsible for verifying suitability for their specific
            business or regulatory needs.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-emerald-500" />
            <span>2. Digital Delivery &amp; Refund Policy</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            All purchases on PromptSystem Pro are transparent <strong>one-time payments</strong> with zero recurring
            subscriptions or hidden auto-renewals.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            Because digital PDFs, templates, and datasets are generated and unlocked immediately upon payment,{' '}
            <strong>all digital downloads are final and non-refundable once delivered</strong>. Full refunds are issued
            strictly in the following verified cases within <strong>14 days</strong>: (1) a technical error prevented
            file generation or download and cannot be resolved by support, (2) an accidental duplicate charge occurred,
            or (3) for USPS Certified Mail orders, cancellation is requested prior to the daily 2:00 PM EST
            print-and-dispatch cutoff. Contact{' '}
            <a href="mailto:support@legaldeliveryportal.com" className="text-blue-400 underline hover:text-blue-300">
              support@legaldeliveryportal.com
            </a>{' '}
            or our{' '}
            <Link href="/contact" className="text-blue-400 underline hover:text-blue-300">
              Support Desk
            </Link>{' '}
            with your order email or reference ID.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-indigo-500" />
            <span>3. Statutory &amp; Data Verification</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Our document workflows and product schemas are structured under the oversight of founder 
            <Link href="/about" className="text-blue-400 underline hover:text-blue-300">
              Aziz Dogru, LL.B.
            </Link> 
            and periodically reviewed against published 2026 standards. However, statutory rules and local agency filing
            preferences may change; please verify final filing requirements with your local court or agency if needed.
          </p>
        </section>
    </div>
  );
}
