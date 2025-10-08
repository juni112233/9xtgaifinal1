import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Emails currently send with plain text only for maximum reliability.
// To re‑enable HTML later, add an `html` key to the Resend payload and keep a
// plain `text` fallback. Avoid heavy templating until transport is confirmed stable.
export const runtime = 'nodejs';

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  goal?: string;
  budget?: string;
  timeline?: string;
};

// Minimal in‑memory rate limiter (per IP)
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_MAX = 5; // max 5 requests per IP per window
const ipHits = new Map<string, { count: number; expiresAt: number }>();

function getClientIp(req: Request) {
  const headers = req.headers;
  const xff = headers.get('x-forwarded-for') || '';
  const ip = xff.split(',')[0].trim() || headers.get('x-real-ip') || headers.get('cf-connecting-ip') || 'unknown';
  return ip;
}

export async function POST(req: Request) {
  try {
    // Rate limit
    const ip = getClientIp(req);
    const now = Date.now();
    const entry = ipHits.get(ip);
    if (!entry || entry.expiresAt <= now) {
      ipHits.set(ip, { count: 1, expiresAt: now + RATE_WINDOW_MS });
    } else if (entry.count >= RATE_MAX) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests—please try again later.' },
        { status: 429 }
      );
    } else {
      entry.count += 1;
    }

    const body = (await req.json()) as ContactPayload;
    const {
      name = '',
      email = '',
      company = '',
      service = '',
      goal = '',
      budget = '',
      timeline = '',
    } = body || {};

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields: name and email.' },
        { status: 400 }
      );
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const CONTACT_TO = process.env.CONTACT_TO;
    const CONTACT_FROM = process.env.CONTACT_FROM;

    const missing: string[] = [];
    if (!RESEND_API_KEY) missing.push('RESEND_API_KEY');
    if (!CONTACT_TO) missing.push('CONTACT_TO');
    if (!CONTACT_FROM) missing.push('CONTACT_FROM');
    if (missing.length) {
      return NextResponse.json(
        { ok: false, error: `missing_env: ${missing.join(' / ')}` },
        { status: 500 }
      );
    }

    const resend = new Resend(RESEND_API_KEY);
    const subject = `New 9XTG inquiry — ${name || 'Unknown'}`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || '-'}`,
      `Service: ${service || '-'}`,
      `Goal: ${goal || '-'}`,
      `Budget: ${budget || '-'}`,
      `Timeline: ${timeline || '-'}`,
    ].join('\n');

    try {
      await resend.emails.send({
        from: CONTACT_FROM!,
        to: CONTACT_TO!,
        subject,
        text,
      });
    } catch (err: any) {
      const name = err?.name || 'send_failed';
      const message = err?.message || 'send_failed';
      // Log limited error context (no secrets)
      console.error('[contact:error]', { name, message });
      return NextResponse.json(
        { ok: false, error: `${name}: ${message}` },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    const message = err?.message || 'internal_error';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

