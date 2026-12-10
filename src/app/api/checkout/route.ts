import { createPolarCheckoutSession, POLAR_PRODUCTS } from '@/lib/polar';
import { NextResponse } from 'next/server';
import { getRoleBySlug } from '@/data/roles';
import { createDownloadToken } from '@/lib/downloadAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { roleSlug, plan = 'single', email } = body;

    const kit = roleSlug ? getRoleBySlug(roleSlug) : null;
    const isBundle = plan === 'bundle';

    const priceCents = isBundle ? 3900 : 1900;
    const productName = isBundle
      ? 'All-Access AI Operating Systems & Master Prompt Library (All 50+ Roles)'
      : kit
      ? `${kit.role} — AI Operating System & Master Prompt Playbook (Claude & GPT)`
      : 'Professional AI Operating System & Master Prompt Playbook';

    const productDescription = isBundle
      ? 'Instant unlocked access to all 50+ professional role prompt systems, Claude Project setups, custom GPT configurations, Word .docx manuals, and printable PDF cheat sheets.'
      : kit
      ? `Production-grade multi-step prompt chains, XML Claude instructions, and workflow automations for ${kit.role}. Saves ~${kit.hoursSavedWeekly} hours/week.`
      : 'Comprehensive production-grade AI prompt and workflow operating system.';

    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://promptsystem-pro.vercel.app');

    const downloadToken = createDownloadToken('promptsystem_download');
    const redirectUrl = `${baseUrl}/success?plan=${plan}${roleSlug ? `&slug=${roleSlug}` : ''}&token=${encodeURIComponent(downloadToken)}`;

    const tierCfg = POLAR_PRODUCTS.BY_CENTS[priceCents] || POLAR_PRODUCTS.BY_CENTS[2900];
    const sep = redirectUrl.includes('?') ? '&' : '?';
    const polarRes = await createPolarCheckoutSession({
      productId: tierCfg.id,
      fallbackCheckoutUrl: tierCfg.url,
      successUrl: `${redirectUrl}${sep}checkout_id={CHECKOUT_ID}`,
      returnUrl: baseUrl,
      site: 'promptsystem-pro',
      tier: plan,
      docTitle: productName,
      customerEmail: typeof email === 'string' ? email : null,
      extraMetadata: {
        plan: String(plan),
        ...(roleSlug ? { slug: String(roleSlug) } : {}),
      },
    });
    return NextResponse.json({ url: polarRes.url, checkoutUrl: polarRes.url });
  } catch (error) {
    console.error('Checkout API error:', error);
    return NextResponse.json({ error: 'Failed to process checkout' }, { status: 500 });
  }
}
