export async function openPolarCheckoutPopup(checkoutUrl: string): Promise<void> {
  const win = window as any;

  // Clean up any previous Polar embed instance or leftover DOM state before opening a new modal
  try {
    if (win.__polarEmbedInstance && typeof win.__polarEmbedInstance.close === 'function') {
      win.__polarEmbedInstance.close();
    }
  } catch {
    // Ignore cleanup errors
  }
  win.__polarEmbedInstance = null;

  try {
    document
      .querySelectorAll('iframe[src*="polar.sh/checkout"], iframe[src*="sandbox.polar.sh/checkout"]')
      .forEach((el) => el.remove());
    document.querySelectorAll('.polar-loader-spinner').forEach((el) => {
      const parent = el.parentElement;
      if (parent && parent.parentElement === document.body) {
        parent.remove();
      } else {
        el.remove();
      }
    });
    document.body.classList.remove('polar-no-scroll');
  } catch {
    // Ignore DOM cleanup errors
  }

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
      const createPromise = win.Polar.EmbedCheckout.create(checkoutUrl, { theme: 'light' }).then(
        (instance: any) => {
          win.__polarEmbedInstance = instance;
          if (instance && typeof instance.addEventListener === 'function') {
            instance.addEventListener(
              'close',
              () => {
                if (win.__polarEmbedInstance === instance) {
                  win.__polarEmbedInstance = null;
                }
                document.body.classList.remove('polar-no-scroll');
              },
              { once: true }
            );
          }
          return instance;
        }
      );
      await Promise.race([createPromise, new Promise((resolve) => setTimeout(resolve, 8000))]);
      return;
    }
  } catch {
    // Fall back to full-page checkout only if embed fails
  }
  window.location.href = checkoutUrl;
}
