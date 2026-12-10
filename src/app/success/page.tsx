'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import {
  CheckCircle,
  Download,
  FileText,
  FileCode,
  ShieldCheck,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  Terminal,
  FolderArchive,
  Cpu,
} from 'lucide-react';
import { ALL_ROLES, getRoleBySlug } from '@/data/roles';
import { openPolarCheckoutPopup } from '@/lib/polarClient';

function SuccessContent() {
  const searchParams = useSearchParams();
  const urlToken = searchParams.get('token') || '';
  const orderParam = searchParams.get('order') || searchParams.get('order_id') || searchParams.get('checkout_id') || '';
  const slug = searchParams.get('slug') || searchParams.get('role');
  const plan = searchParams.get('plan') || 'single';

  const [activeToken, setActiveToken] = useState<string>(urlToken);
  const [orderId, setOrderId] = useState<string>(orderParam);

  const isBundle = plan === 'bundle';
  const roleKit = slug ? getRoleBySlug(slug) : ALL_ROLES[0];
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [promptTab, setPromptTab] = useState<'claude' | 'chatgpt'>('claude');

  useEffect(() => {
    if (urlToken) {
      setActiveToken(urlToken);
      try {
        localStorage.setItem('promptsystem_download_token', urlToken);
      } catch {}
    } else {
      try {
        const cached = localStorage.getItem('promptsystem_download_token');
        if (cached) setActiveToken(cached);
      } catch {}
    }

    if (orderParam) {
      setOrderId(orderParam);
      try {
        localStorage.setItem('promptsystem_order_id', orderParam);
      } catch {}
    } else {
      try {
        const cachedOrder = localStorage.getItem('promptsystem_order_id');
        if (cachedOrder) setOrderId(cachedOrder);
      } catch {}
    }
  }, [urlToken, orderParam]);

  const hasAccess = Boolean(activeToken || orderId);

  useEffect(() => {
    if (hasAccess) {
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#10B981', '#06B6D4', '#F59E0B', '#3B82F6'],
        });
      } catch (e) {
        // ignore
      }
    }
  }, [hasAccess]);

  const handleStartCheckout = async () => {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleSlug: slug || 'staff-software-engineer-ai-prompts-system-workflows', plan: 'single' }),
      });
      const data = await res.json();
      if (data.url || data.checkoutUrl) {
        await openPolarCheckoutPopup(data.url || data.checkoutUrl);
      }
    } catch (e) {
      console.error(e);
      window.location.href = '/#pricing';
    }
  };

  if (!hasAccess) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-white">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition mb-8"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          <span>Back to PromptSystem Pro</span>
        </Link>

        <div className="rounded-3xl border border-amber-500/30 bg-slate-900/90 p-8 sm:p-12 shadow-2xl space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <ShieldCheck className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Purchase Verification Required
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              AI Prompt System Access Protected
            </h1>
            <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
              No active purchase authorization was detected in this browser session. If you have already ordered, please click the download link in your confirmation email or unlock instant access below.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleStartCheckout}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-500/25 hover:from-emerald-400 hover:to-teal-500 transition active:scale-95"
            >
              <Download className="h-4 w-4" />
              <span>Unlock AI Prompt System ($19)</span>
            </button>
            <Link
              href="/#roles"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition"
            >
              <span>Explore All 102 Roles</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activePromptText =
    promptTab === 'claude'
      ? roleKit?.masterSystemPrompt || ''
      : roleKit?.chatGptSystemPrompt || roleKit?.masterSystemPrompt || '';

  const handleCopyPrompt = () => {
    if (activePromptText) {
      navigator.clipboard.writeText(activePromptText);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  const safeSlug = roleKit?.slug || 'staff-software-engineer-ai-prompts-system-workflows';

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Celebration Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-xl shadow-emerald-500/10">
          <CheckCircle className="h-9 w-9" />
        </div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Order Confirmed • Commercial License Issued
        </span>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {isBundle ? 'All-Access Master Library Unlocked (102 Roles)!' : `Your ${roleKit?.role} AI System is Ready`}
        </h1>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Thank you for your purchase. Your files have been compiled and your commercial enterprise operating license has been activated.
        </p>
      </div>

      {/* Commercial License Key Banner */}
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-emerald-400 font-semibold">
          <ShieldCheck className="h-4 w-4" />
          <span>Commercial License ID: #LIC-PROMPT-2026-ACTIVE</span>
        </div>
        <div className="text-slate-400">
          Authorized Single-Seat & Internal Enterprise Deployment
        </div>
      </div>

      {/* Primary 1-Click ZIP Download Hero Card */}
      <div className="rounded-2xl border-2 border-emerald-500/60 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="rounded bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                RECOMMENDED
              </span>
              <span className="text-xs text-slate-400">All Formats Included</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Download Complete Role Pack (.ZIP Archive)
            </h2>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Contains the 18+ page Word (.docx) manual, 2-page vector PDF cheat sheet, Markdown (.md) playbook, Claude Projects knowledge files, and commercial license certificate in one click.
            </p>
          </div>

          <a
            href={`/api/download?slug=${safeSlug}&format=zip&token=${encodeURIComponent(activeToken)}&order=${encodeURIComponent(orderId)}`}
            className="flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:brightness-110 active:scale-98 shrink-0 w-full md:w-auto"
          >
            <FolderArchive className="h-5 w-5" />
            <span>Download All Files (.ZIP)</span>
          </a>
        </div>
      </div>

      {/* Download Individual Formats Hub */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 md:p-8 space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Download className="h-4 w-4 text-emerald-400" />
            <span>Individual Format Downloads</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Prefer specific formats? Download individual files below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* DOCX Download */}
          <a
            href={`/api/download?slug=${safeSlug}&format=docx&token=${encodeURIComponent(activeToken)}&order=${encodeURIComponent(orderId)}`}
            className="group flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500 hover:bg-slate-900/80 hover:shadow-lg"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-105 transition">
              <FileText className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                Microsoft Word (.docx) 18+ Page Manual
              </div>
              <p className="text-xs text-slate-400">
                Full enterprise operating playbook: AI governance, prompt chains, knowledge files, 90-day roadmap, and audit punchlists.
              </p>
            </div>
          </a>

          {/* Printable PDF Cheat Sheet */}
          <a
            href={`/api/download-guide?slug=${safeSlug}`}
            className="group flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500 hover:bg-slate-900/80 hover:shadow-lg"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 group-hover:scale-105 transition">
              <FileCode className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                Executive AI Protocol Guide (.pdf)
              </div>
              <p className="text-xs text-slate-400">
                2-page high-resolution vector printable PDF cheat sheet for desktop or wall reference.
              </p>
            </div>
          </a>

          {/* Markdown Playbook */}
          <a
            href={`/api/download?slug=${safeSlug}&format=md&token=${encodeURIComponent(activeToken)}&order=${encodeURIComponent(orderId)}`}
            className="group flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500 hover:bg-slate-900/80 hover:shadow-lg"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-105 transition">
              <Terminal className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                Markdown (.md) Master Playbook
              </div>
              <p className="text-xs text-slate-400">
                Obsidian and Notion ready markdown file with raw XML prompt blocks, variables, and outputs.
              </p>
            </div>
          </a>

          {/* Claude/GPT JSON Config */}
          <a
            href={`/api/download?slug=${safeSlug}&format=json&token=${encodeURIComponent(activeToken)}&order=${encodeURIComponent(orderId)}`}
            className="group flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-emerald-500 hover:bg-slate-900/80 hover:shadow-lg"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-105 transition">
              <FileCode className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                Claude Project & GPT Config (.json)
              </div>
              <p className="text-xs text-slate-400">
                Structured JSON package formatted for automated API ingestion or Claude Projects upload.
              </p>
            </div>
          </a>
        </div>
      </div>

      {/* All-Access Bundle Directory */}
      {isBundle && (
        <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/70 p-6 md:p-8 space-y-5">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-lg font-bold text-white">
              All {ALL_ROLES.length} Role AI Operating Systems Unlocked in Your Bundle
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Click any role below to download the complete .ZIP archive or editable Word (.docx) playbook directly.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
            {ALL_ROLES.map((r) => (
              <div
                key={r.slug}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-white truncate">{r.role}</div>
                  <div className="text-[11px] text-slate-500 truncate">{r.category}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={`/api/download?slug=${r.slug}&format=zip&token=${encodeURIComponent(activeToken)}&order=${encodeURIComponent(orderId)}`}
                    className="rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25 transition"
                  >
                    .ZIP
                  </a>
                  <a
                    href={`/api/download?slug=${r.slug}&format=docx&token=${encodeURIComponent(activeToken)}&order=${encodeURIComponent(orderId)}`}
                    className="rounded-md bg-slate-800 border border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700 transition"
                  >
                    .DOCX
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1-Click System Prompt Copy Box with Claude vs ChatGPT Switcher */}
      {roleKit && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 md:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>One-Click System Prompt Copy</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Select your target platform for optimized prompt tags.
              </p>
            </div>

            {/* Platform Switcher */}
            <div className="flex items-center gap-2">
              <div className="flex rounded-lg bg-slate-800 p-1 border border-slate-700">
                <button
                  onClick={() => setPromptTab('claude')}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                    promptTab === 'claude'
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  For Claude (XML)
                </button>
                <button
                  onClick={() => setPromptTab('chatgpt')}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                    promptTab === 'chatgpt'
                      ? 'bg-cyan-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  For ChatGPT (Markdown)
                </button>
              </div>

              <button
                onClick={handleCopyPrompt}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition shadow-md shadow-emerald-500/20"
              >
                {copiedPrompt ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copiedPrompt ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-300 max-h-[240px] overflow-y-auto leading-relaxed">
            <pre className="whitespace-pre-wrap">{activePromptText}</pre>
          </div>
        </div>
      )}

      {/* Quick Start Setup Guide */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 md:p-8 space-y-4">
        <h3 className="text-base font-bold text-white">3-Minute Quick Start Instructions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <div className="font-bold text-emerald-400">Step 1: Open AI Platform</div>
            <p className="text-slate-400">
              Log into Claude (claude.ai) or ChatGPT (chatgpt.com) and create a new dedicated <strong>Project</strong> or <strong>Custom GPT</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <div className="font-bold text-emerald-400">Step 2: Paste Instructions</div>
            <p className="text-slate-400">
              Click the Copy button above and paste the prompt into your project instructions field.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <div className="font-bold text-emerald-400">Step 3: Run Prompt Chains</div>
            <p className="text-slate-400">
              Open your Word (.docx) or Markdown (.md) guide and deploy your first multi-step prompt chain with client variables.
            </p>
          </div>
        </div>
      </div>

      {/* Back Link */}
      <div className="text-center pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition"
        >
          <span>Return to PromptSystem Pro Catalog</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <div className="relative min-h-screen px-4 py-16 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="py-20 text-center text-sm text-slate-400">
            Loading your licensed prompt kit...
          </div>
        }
      >
        <SuccessContent />
      </Suspense>
    </div>
  );
}
