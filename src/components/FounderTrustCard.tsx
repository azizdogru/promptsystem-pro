import React from 'react';
import { ShieldCheck, Scale, Mail, ExternalLink } from 'lucide-react';

export function FounderTrustCard() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Aziz Dogru',
    honorificSuffix: 'LL.B.',
    jobTitle: 'Founder & Legal Document Architect',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Hacettepe University Faculty of Law',
    },
    sameAs: ['https://www.linkedin.com/in/azizdogru/'],
    worksFor: {
      '@type': 'Organization',
      name: 'PromptSystem Pro',
      url: 'https://promptsystem-pro.vercel.app',
    },
  };

  return (
    <section
      aria-label="Founder and Methodology"
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="flex flex-col sm:flex-row items-start gap-5">
        <div
          aria-hidden="true"
          className="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800 border border-indigo-400/30 shadow-md flex items-center justify-center relative"
        >
          <span className="text-xl font-black tracking-tight text-white">AD</span>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
            <Scale className="w-2.5 h-2.5 text-white" />
          </span>
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2.5 py-0.5 rounded-full mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Founder &amp; Legal Document Architect</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Aziz Dogru, LL.B.
            </h2>
            <p className="text-sm font-semibold text-slate-600">
              Hacettepe University Faculty of Law &bull; 10+ Years of Legal Practice Experience
            </p>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            PromptSystem Pro is built and operated by <strong>Aziz Dogru, LL.B.</strong> (Founder of Legal Delivery Portal), combining over a decade of legal and analytical practice with automated digital product architecture to deliver role-based AI prompt systems and enterprise workflow kits with transparent one-time pricing and instant access.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://www.linkedin.com/in/azizdogru/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1.5 rounded-lg transition"
            >
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
            <a
              href="mailto:orders@legaldeliveryportal.com"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded-lg transition"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>orders@legaldeliveryportal.com</span>
            </a>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
            <strong>Compliance Notice:</strong> PromptSystem Pro provides digital templates, datasets, and operational software tools for informational and business productivity use.
          </p>
        </div>
      </div>
    </section>
  );
}
