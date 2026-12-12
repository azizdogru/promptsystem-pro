import crypto from 'crypto';

export const POLAR_PRODUCTS = {
  PDF_999: process.env.POLAR_PRODUCT_ID_PDF || process.env.POLAR_PRODUCT_ID || '44f83ac3-3d96-4756-8485-dba9a8ad3a45',
  CERTIFIED_2990: process.env.POLAR_PRODUCT_ID_CERTIFIED || '0442cc65-f116-4f48-9d54-73aad307b44e',
  BY_CENTS: {
    1900: { id: '44f83ac3-3d96-4756-8485-dba9a8ad3a45', url: 'https://buy.polar.sh/polar_cl_dPtuVDTolAR7EB9pdAxuTQcSRKOnaLefkkQ6y0WJcPY' },
    3900: { id: '0442cc65-f116-4f48-9d54-73aad307b44e', url: 'https://buy.polar.sh/polar_cl_yQKdmfgOOaKhyjS4DD0CRenKj27TfJ1aUFzvs0Moy1x' },
  } as Record<number, { id: string; url: string }>,
};

export const POLAR_FALLBACK_LINKS = {
  PDF_999: process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL || 'https://buy.polar.sh/polar_cl_dPtuVDTolAR7EB9pdAxuTQcSRKOnaLefkkQ6y0WJcPY',
  CERTIFIED_2990: process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL_CERTIFIED || 'https://buy.polar.sh/polar_cl_yQKdmfgOOaKhyjS4DD0CRenKj27TfJ1aUFzvs0Moy1x',
};

const WEBHOOK_TOLERANCE_SECONDS = 300;

const BASE_PRODUCT_PRICES: Record<string, number> = {
  '44f83ac3-3d96-4756-8485-dba9a8ad3a45': 1900,
  '0442cc65-f116-4f48-9d54-73aad307b44e': 3900,
};

const dynamicProductCache = new Map<string, string>();
const productPriceCache = new Map<string, number>();

function formatPolarProductName(rawTitle: string): string {
  return rawTitle
    .replace(/\(USPS Certified Mail Dispatch\)/gi, '(+ Certified Mail)')
    .replace(/\(Official Clean PDF\)/gi, '(Clean PDF)')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 64)
    .trim();
}

async function getPolarProductPriceCents(productId: string, apiKey: string): Promise<number | null> {
  if (BASE_PRODUCT_PRICES[productId]) return BASE_PRODUCT_PRICES[productId];
  if (productPriceCache.has(productId)) return productPriceCache.get(productId)!;
  try {
    const res = await fetch(`https://api.polar.sh/v1/products/${productId}`, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${apiKey}` },
    });
    if (res.ok) {
      const data = await res.json();
      const amount = data?.prices?.find((p: { price_amount?: number; is_archived?: boolean }) => !p.is_archived && typeof p.price_amount === 'number')?.price_amount;
      if (typeof amount === 'number' && amount > 0) {
        productPriceCache.set(productId, amount);
        return amount;
      }
    }
  } catch {
    // Fallback to base productId
  }
  return null;
}

async function resolvePolarProductId(params: {
  fallbackProductId: string;
  docTitle?: string;
  apiKey: string;
}): Promise<string> {
  if (!params.docTitle) return params.fallbackProductId;
  const cleanName = formatPolarProductName(params.docTitle);
  if (cleanName.length < 3) return params.fallbackProductId;

  const priceCents = await getPolarProductPriceCents(params.fallbackProductId, params.apiKey);
  if (!priceCents) return params.fallbackProductId;

  const cacheKey = `${cleanName}::${priceCents}`;
  const cached = dynamicProductCache.get(cacheKey);
  if (cached) return cached;

  try {
    const searchRes = await fetch(
      `https://api.polar.sh/v1/products/?query=${encodeURIComponent(cleanName)}&is_archived=false&limit=20`,
      { headers: { Accept: 'application/json', Authorization: `Bearer ${params.apiKey}` } }
    );
    if (searchRes.ok) {
      const searchData = await searchRes.json();
      const match = (searchData?.items || []).find(
        (item: { id: string; name: string; prices?: Array<{ price_amount?: number; is_archived?: boolean }> }) =>
          item.name === cleanName &&
          item.prices?.some((p) => !p.is_archived && p.price_amount === priceCents)
      );
      if (match?.id) {
        dynamicProductCache.set(cacheKey, match.id);
        return match.id;
      }
    }

    const createRes = await fetch('https://api.polar.sh/v1/products/', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${params.apiKey}`,
      },
      body: JSON.stringify({
        name: cleanName,
        description: `${cleanName} — Instant Digital Delivery`,
        visibility: 'private',
        prices: [{ amount_type: 'fixed', price_amount: priceCents, price_currency: 'usd' }],
      }),
    });
    if (createRes.ok) {
      const created = await createRes.json();
      if (created?.id) {
        dynamicProductCache.set(cacheKey, created.id);
        return created.id;
      }
    }
  } catch {
    // Fallback safely to base productId
  }
  return params.fallbackProductId;
}


export async function createPolarCheckoutSession(params: {
  productId: string;
  fallbackCheckoutUrl: string;
  successUrl: string;
  returnUrl: string;
  site: string;
  draftId?: string;
  tier?: string;
  docTitle?: string;
  customerEmail?: string | null;
  customerName?: string | null;
  extraMetadata?: Record<string, string>;
}): Promise<{ url: string; dynamic: boolean }> {
  const apiKey = process.env.POLAR_ACCESS_TOKEN;
  const cleanOrigin = params.returnUrl.replace(/\/$/, '');
  const canEmbed =
    (cleanOrigin.startsWith('https://') && cleanOrigin.includes('.vercel.app')) ||
    cleanOrigin.startsWith('http://localhost:3000');

  if (apiKey) {
    try {
      const targetProductId = await resolvePolarProductId({
        fallbackProductId: params.productId,
        docTitle: params.docTitle,
        apiKey,
      });

      const basePayload = {
        products: [targetProductId],
        success_url: params.successUrl,
        return_url: cleanOrigin,
        customer_billing_address: { country: 'US' },
        ...(canEmbed ? { embed_origin: cleanOrigin } : {}),
        ...(params.customerName ? { customer_name: String(params.customerName).trim().slice(0, 100) } : {}),
        metadata: {
          site: params.site,
          ...(params.draftId ? { draft_id: params.draftId } : {}),
          ...(params.tier ? { tier: params.tier } : {}),
          ...(params.docTitle ? { doc_title: String(params.docTitle).slice(0, 100) } : {}),
          ...(params.extraMetadata || {}),
        },
      };

      const callPolar = (includeEmail: boolean) =>
        fetch('https://api.polar.sh/v1/checkouts/', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            ...basePayload,
            ...(includeEmail && params.customerEmail && params.customerEmail.includes('@')
              ? { customer_email: params.customerEmail.trim() }
              : {}),
          }),
        });

      let res = await callPolar(true);
      if (res.status === 422 && params.customerEmail) {
        res = await callPolar(false);
      }
      if (res.ok) {
        const data = await res.json();
        if (data?.url) {
          return { url: data.url, dynamic: true };
        }
      } else {
        const txt = await res.text().catch(() => '');
        console.warn(`[Polar Checkout ${params.site}] Non-OK:`, res.status, txt.slice(0, 250));
      }
    } catch (err) {
      console.warn(`[Polar Checkout ${params.site}] Fallback:`, err);
    }
  }

  const fallback = new URL(params.fallbackCheckoutUrl);
  if (params.customerEmail && params.customerEmail.includes('@')) {
    fallback.searchParams.set('customer_email', params.customerEmail.trim());
  }
  if (params.customerName) {
    fallback.searchParams.set('customer_name', String(params.customerName).trim().slice(0, 100));
  }
  return { url: fallback.toString(), dynamic: false };
}

export function verifyPolarWebhookSignature(
  rawBody: string,
  webhookId: string,
  webhookTimestamp: string,
  webhookSignature: string,
  secret: string
): boolean {
  const ts = Number(webhookTimestamp);
  if (!Number.isFinite(ts)) return false;
  const nowSec = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSec - ts) > WEBHOOK_TOLERANCE_SECONDS) {
    return false;
  }

  const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody}`;
  const candidateKeys: Buffer[] = [Buffer.from(secret, 'utf-8')];
  if (secret.startsWith('whsec_')) {
    try {
      candidateKeys.push(Buffer.from(secret.slice(6), 'base64'));
    } catch {
      // ignore
    }
  }

  const signatures = webhookSignature.split(' ');
  for (const key of candidateKeys) {
    const expected = crypto.createHmac('sha256', key).update(signedContent).digest();
    for (const sig of signatures) {
      const [version, b64] = sig.split(',');
      if (version !== 'v1' || !b64) continue;
      const candidate = Buffer.from(b64, 'base64');
      if (candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected)) {
        return true;
      }
    }
  }
  return false;
}

export function adaptPolarEventToOrderPayload(rawBody: string) {
  const event = JSON.parse(rawBody);
  const eventType = event?.type;
  const order = event?.data || {};
  const isPaidOrder =
    eventType === 'order.paid' ||
    (eventType === 'order.created' && order?.paid === true);

  if (!isPaidOrder || !order?.id) {
    return null;
  }

  const totalCents = order.total_amount ?? order.totalAmount ?? 999;
  const totalFormatted = `$${(Number(totalCents) / 100).toFixed(2)}`;
  const metadata = order.metadata || {};

  return {
    meta: {
      event_name: 'order_created',
      custom_data: {
        ...metadata,
      },
    },
    data: {
      id: order.id,
      attributes: {
        user_email: order.customer?.email || '',
        customer_email: order.customer?.email || '',
        user_name: order.customer?.name || order.billing_name || order.billingName || 'Valued Customer',
        order_number: order.id,
        identifier: order.id,
        total_formatted: totalFormatted,
        urls: { receipt: '' },
        first_order_item: {
          variant_name: order.product?.name || metadata.doc_title || 'Digital Product',
          product_name: order.product?.name || metadata.doc_title || 'Digital Product',
        },
      },
    },
  };
}
