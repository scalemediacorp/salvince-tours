const KEY = 'sv_attr';
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

export type Attribution = Record<string, string>;

export function captureAttribution() {
  try {
    const existing = localStorage.getItem(KEY);
    const p = new URLSearchParams(location.search);
    const fresh: Attribution = {};
    for (const k of KEYS) if (p.get(k)) fresh[k] = p.get(k)!;
    if (existing && !Object.keys(fresh).length) return;
    const data: Attribution = {
      ...fresh,
      landing: location.pathname,
      referrer: document.referrer && !document.referrer.includes(location.host) ? document.referrer : '',
      ts: new Date().toISOString(),
    };
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

export function readAttribution(): Attribution {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as any;
  w.gtag?.('event', event, params);
  w.va?.('event', { name: event, data: params });
}

import { sourceOf } from './source';

/** Append a plain-words website reference to every WhatsApp link, so Vincent
 *  can see that a chat came through the website, and from which source. */
export function tagWhatsAppLinks() {
  const a = readAttribution();
  const ref = `\n\n(Ref: website · ${sourceOf(a)} · ${location.pathname})`;
  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    if (!link || link.dataset.tagged) return;
    const u = new URL(link.href);
    u.searchParams.set('text', (u.searchParams.get('text') || '') + ref);
    link.href = u.toString();
    link.dataset.tagged = '1';
  }, true);
}
