import { useEffect } from 'react';
import { canTrack, onConsentChange } from '@/lib/consent';

type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Pixel;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window { fbq?: Pixel; _fbq?: Pixel; }
}
let initialized = false;
let sent = false;

// Only PageView: checkout success is owned by the external payment page.
export function MetaPixel() {
  useEffect(() => {
    let active = true;
    let revision = 0;
    const sync = async () => {
      const current = ++revision;
      const allowed = await canTrack('advertising');
      if (!active || current !== revision) return;
      if (!allowed) { window.fbq?.('consent', 'revoke'); return; }
      if (!window.fbq) {
        const pixel = function (...args: unknown[]) {
          if (pixel.callMethod) pixel.callMethod.apply(pixel, args);
          else pixel.queue.push(args);
        } as Pixel;
        pixel.queue = []; pixel.push = pixel; pixel.loaded = true; pixel.version = '2.0';
        window.fbq = pixel;
        window._fbq = pixel;
      }
      const fbq = window.fbq;
      fbq('consent', 'grant');
      if (!initialized) {
        fbq('init', '1468018694771221', {}, { agent: 'lovable' });
        // Do not automatically collect form fields or additional interaction events.
        fbq('set', 'autoConfig', false, '1468018694771221');
        initialized = true;
      }
      if (!sent) { fbq('track', 'PageView'); sent = true; }
      if (!document.getElementById('meta-pixel-sdk')) {
        const script = document.createElement('script');
        script.id = 'meta-pixel-sdk'; script.async = true;
        script.src = 'https://connect.facebook.net/en_US/fbevents.js';
        document.head.appendChild(script);
      }
    };
    void sync();
    const unsubscribe = onConsentChange(() => { void sync(); });
    return () => { active = false; ++revision; unsubscribe(); };
  }, []);
  return null;
}
