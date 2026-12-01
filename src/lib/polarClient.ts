export async function openPolarCheckoutPopup(checkoutUrl: string): Promise<void> {
  const win = window as any;
  const ensureEmbed = async (): Promise<boolean> => {
    if (win.Polar?.EmbedCheckout?.create) return true;
    await new Promise<void>((resolve) => {
      const existing = document.querySelector('script[src*="embed.global.js"]');
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        setTimeout(resolve, 2500);
        return;
      }
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@polar-sh/checkout@latest/dist/embed.global.js';
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
      setTimeout(resolve, 2500);
    });
    return Boolean(win.Polar?.EmbedCheckout?.create);
  };

  try {
    const ready = await ensureEmbed();
    if (ready && win.Polar?.EmbedCheckout?.create) {
      await win.Polar.EmbedCheckout.create(checkoutUrl, { theme: 'light' });
      return;
    }
  } catch {
    // Fall back to full-page checkout only if embed fails
  }
  window.location.href = checkoutUrl;
}
