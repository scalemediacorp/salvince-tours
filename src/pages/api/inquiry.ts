import type { APIRoute } from 'astro';

export const prerender = false;

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.website)) return Response.json({ ok: true });

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 60),
    country: clean(body.country, 80),
    tour: clean(body.tour, 200),
    date: clean(body.date, 20),
    adults: clean(body.adults, 4),
    children: clean(body.children, 4),
    budget: clean(body.budget, 40),
    message: clean(body.message, 4000),
    page: clean(body.page, 300),
    attribution: typeof body.attribution === 'object' && body.attribution ? body.attribution : {},
    receivedAt: new Date().toISOString(),
  };
  if (!lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) {
    return new Response('Name and valid email required', { status: 422 });
  }

  const env = import.meta.env;
  const tasks: Promise<Response>[] = [];

  // 1) Email to the reservations inbox (Resend). Set RESEND_API_KEY, INQUIRY_TO, INQUIRY_FROM.
  if (env.RESEND_API_KEY && env.INQUIRY_TO) {
    const rows = Object.entries({ ...lead, attribution: JSON.stringify(lead.attribution) })
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${esc(String(v))}</td></tr>`).join('');
    tasks.push(fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.INQUIRY_FROM || 'Salvince Website <website@salvincetoursandtravel.com>',
        to: String(env.INQUIRY_TO).split(','),
        reply_to: lead.email,
        subject: `New safari inquiry: ${lead.name} · ${lead.tour || 'Not sure'} · ${lead.adults || '?'} pax`,
        html: `<table>${rows}</table>`,
      }),
    }));
  }
  // 2) Optional webhook (Google Sheet via Apps Script, CRM, Make/Zapier) as the lead log.
  if (env.INQUIRY_WEBHOOK_URL) {
    tasks.push(fetch(env.INQUIRY_WEBHOOK_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(lead) }));
  }
  if (!tasks.length) {
    console.error('inquiry: no delivery channel configured', lead);
    return new Response('Not configured', { status: 503 });
  }
  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value.ok);
  if (!delivered) {
    console.error('inquiry: delivery failed', lead, results);
    return new Response('Delivery failed', { status: 502 });
  }
  return Response.json({ ok: true });
};
