import { NextResponse } from 'next/server';
import { createServiceClient, isSupabaseConfigured } from '@/lib/supabase/server';
import { site } from '@/lib/site';

// Simple in-memory rate limit (per server instance): max 5 requests per 10 mins per IP
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_HITS) return true;
  list.push(now);
  hits.set(ip, list);
  return false;
}

const esc = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

async function sendResendEmail({ to, subject, html, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !to) return false;
  const from = process.env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) {
    console.error('Resend error:', await res.text());
    return false;
  }
  return true;
}

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
    }

    const body = await request.json();

    // Honeypot check — silently accept bots without sending emails
    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || '').trim().slice(0, 100);
    const email = String(body.email || '').trim().slice(0, 150);
    const phone = String(body.phone || '').trim().slice(0, 30);
    const service = String(body.service || '').trim().slice(0, 100);
    const event_date = String(body.event_date || '').trim().slice(0, 150);
    const message = String(body.message || '').trim().slice(0, 3000);

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid name and email address.' }, { status: 400 });
    }

    // 1. Save to Supabase enquiries table (if configured)
    let saved = false;
    if (isSupabaseConfigured()) {
      const sb = createServiceClient();
      if (sb) {
        const { error } = await sb.from('enquiries').insert({ name, email, phone, service, event_date, message });
        if (error) console.error('Supabase enquiry insert error:', error.message);
        else saved = true;
      }
    }

    // 2. Send notification email to studio + auto-reply to client (if Resend configured)
    let emailed = false;
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      emailed = await sendResendEmail({
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `New Enquiry: ${service || 'General'} — ${name}`,
        html: `
          <h2>New Website Enquiry</h2>
          <p><b>Name:</b> ${esc(name)}</p>
          <p><b>Email:</b> ${esc(email)}</p>
          <p><b>Phone:</b> ${esc(phone || '-')}</p>
          <p><b>Service:</b> ${esc(service || '-')}</p>
          <p><b>Event Date &amp; Venue:</b> ${esc(event_date || '-')}</p>
          <p><b>Message:</b><br/>${esc(message || '-').replace(/\n/g, '<br/>')}</p>
        `,
      });

      // Auto-reply to client (skip for newsletter signups)
      if (service !== 'Newsletter') {
        await sendResendEmail({
          to: email,
          subject: `Thank you for contacting ${site.name}`,
          html: `
            <p>Hi ${esc(name)},</p>
            <p>Thank you for reaching out to <b>${esc(site.name)}</b>! We have received your enquiry and will get back to you within 24 hours.</p>
            <p>For urgent bookings, feel free to call or WhatsApp us at ${esc(site.phone)}.</p>
            <p>Warm regards,<br/>${esc(site.name)}</p>
          `,
        });
      }
    }

    if (!saved && !emailed) {
      // Demo mode when neither Supabase nor Resend is configured yet
      console.log('[DEMO ENQUIRY]', { name, email, phone, service, event_date, message });
    }

    return NextResponse.json({ ok: true, saved, emailed });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Unable to send enquiry right now.' }, { status: 500 });
  }
}
