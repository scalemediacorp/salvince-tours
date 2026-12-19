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
