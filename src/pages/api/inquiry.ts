import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { sourceOf } from '../../lib/source';

export const prerender = false;

// Lead delivery. Every request gets a lead ID and its traffic source, and the
// same email goes to Salvince (INQUIRY_TO) and Scale Media (LEADS_CC), so both
// sides hold an identical record for commission tracking.
//
// Vercel env vars:
//   SMTP_HOST (default mail.salvincetoursandtravel.com), SMTP_PORT (465),
//   SMTP_USER (reservations@salvincetoursandtravel.com), SMTP_PASS (set by Rauf),
//   INQUIRY_TO (Salvince inbox), LEADS_CC (Scale Media inbox),
//   INQUIRY_WEBHOOK_URL (optional extra log).

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const leadId = () => {
  const d = new Date();
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, '');
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SV-${ymd}-${rnd}`;
};

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }
  if (clean(body.website)) return Response.json({ ok: true }); // honeypot

  const attr = (typeof body.attribution === 'object' && body.attribution ? body.attribution : {}) as Record<string, string>;
  const lead = {
    id: leadId(),
    receivedAt: new Date().toISOString(),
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
    source: sourceOf(attr),
    landingPage: clean(attr.landing, 300),
    firstVisit: clean(attr.ts, 40),
  };
  if (!lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) {
    return new Response('Name and valid email required', { status: 422 });
  }

  const env = import.meta.env;
  const delivered: boolean[] = [];

  if (env.SMTP_PASS && env.INQUIRY_TO) {
    const user = env.SMTP_USER || 'reservations@salvincetoursandtravel.com';
    const tx = nodemailer.createTransport({
      host: env.SMTP_HOST || 'mail.salvincetoursandtravel.com',
      port: Number(env.SMTP_PORT || 465),
      secure: Number(env.SMTP_PORT || 465) === 465,
      auth: { user, pass: env.SMTP_PASS },
    });
    const rows: [string, string][] = [
      ['Lead ID', lead.id], ['Received', lead.receivedAt], ['Source', lead.source], ['Landing page', lead.landingPage],
      ['Form page', lead.page], ['Name', lead.name], ['Email', lead.email], ['Phone / WhatsApp', lead.phone],
      ['Country', lead.country], ['Safari', lead.tour || 'Not sure yet'], ['Arrival', lead.date],
      ['Group', `${lead.adults || '?'} adults, ${lead.children || 0} children`], ['Budget pp', lead.budget], ['Message', lead.message],
    ];
    const html = `<p>New website quote request. Reply directly to this email to answer the client.</p><table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td style="color:#666;border-bottom:1px solid #eee">${k}</td><td style="border-bottom:1px solid #eee"><strong>${esc(v || '-')}</strong></td></tr>`).join('')}</table>
      <p style="color:#888;font-size:12px">Sent by salvincetoursandtravel.com. The same record goes to Salvince Tours and Scale Media.</p>`;
    try {
      await tx.sendMail({
        from: `"Salvince Website" <${user}>`,
        to: String(env.INQUIRY_TO).split(','),
        cc: env.LEADS_CC ? String(env.LEADS_CC).split(',') : undefined,
        replyTo: `"${lead.name.replace(/"/g, '')}" <${lead.email}>`,
        subject: `[${lead.id}] Safari inquiry: ${lead.name}, ${lead.tour || 'not sure yet'}, ${lead.adults || '?'} adults`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n'),
      });
      delivered.push(true);
      // Confirmation to the traveller (best effort).
      await tx.sendMail({
        from: `"Salvince Tours and Travel" <${user}>`,
        to: lead.email,
        replyTo: user,
        subject: `We received your safari request (${lead.id})`,
        text: `Dear ${lead.name},\n\nThank you for contacting Salvince Tours and Travel. We have received your request${lead.tour ? ` for the ${lead.tour}` : ''} and a safari planner will reply within 24 hours.\n\nYour reference number is ${lead.id}.\n\nFor a faster answer, message us on WhatsApp: https://wa.me/256782382676\n\nSalvince Tours and Travel\nKampala, Uganda\n+256 782 382 676 · +256 704 139 086`,
      }).catch((e) => console.error('inquiry: confirmation failed', lead.id, e?.message));
    } catch (e: any) {
      console.error('inquiry: email failed', lead.id, e?.message);
    }
  }

  if (env.INQUIRY_WEBHOOK_URL) {
    try {
      const r = await fetch(env.INQUIRY_WEBHOOK_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(lead) });
      if (r.ok) delivered.push(true);
    } catch {}
  }

  // Always keep a copy in the Vercel function log, so no lead is lost.
  console.log('LEAD', JSON.stringify(lead));

  if (!delivered.length) return new Response('Not delivered', { status: 503 });
  return Response.json({ ok: true, id: lead.id });
};
