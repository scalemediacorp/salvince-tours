// Human-readable traffic source from first-touch attribution.
export const sourceOf = (a: Record<string, string>) => {
  if (a.gclid) return 'Google Ads';
  if (a.fbclid) return 'Facebook / Instagram';
  if (a.utm_source) return [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(' / ');
  const r = a.referrer || '';
  if (/chatgpt|openai|perplexity|gemini|copilot|claude/.test(r)) return `AI assistant (${new URL(r).hostname})`;
  if (/google\./.test(r)) return 'Google search';
  if (/bing\.|duckduckgo|yahoo/.test(r)) return 'Other search';
  if (/facebook|instagram|t\.co|twitter|x\.com|tiktok|linkedin/.test(r)) return 'Social media';
  if (r) { try { return `Referral (${new URL(r).hostname})`; } catch { return 'Referral'; } }
  return 'Direct / unknown';
};

