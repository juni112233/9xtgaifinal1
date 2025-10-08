import { NextResponse } from 'next/server';
import { Resend } from 'resend';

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

const escapeHtml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

// Minimal in-memory rate limiter (per-IP)
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_MAX = 5; // max 5 requests per window
const ipHits = new Map<string, { count: number; expiresAt: number }>();
function getClientIp(req: Request) {
  const headers = req.headers;
  const xff = headers.get('x-forwarded-for') || '';
  const ip = xff.split(',')[0].trim() || headers.get('x-real-ip') || headers.get('cf-connecting-ip') || 'unknown';
  return ip;
}

export async function POST(req: Request) {
  try {
    // Rate limit check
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

    if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
      return NextResponse.json(
        { ok: false, error: 'Email service not configured.' },
        { status: 500 }
      );
    }

    const resend = new Resend(RESEND_API_KEY);

    const subject = `New 9XTG inquiry — ${name}`;

    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || '-'}`,
      `Service: ${service || '-'}`,
      `Goal: ${goal || '-'}`,
      `Budget: ${budget || '-'}`,
      `Timeline: ${timeline || '-'}`,
    ].join('\n');

    const html = `
      <div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Noto Sans, 'Apple Color Emoji', 'Segoe UI Emoji'; line-height:1.6; color:#0f172a;">
        <h1 style="font-size:18px; margin:0 0 12px;">New 9XTG inquiry</h1>
        <table style="border-collapse:collapse; width:100%; max-width:640px;">
          <tbody>
            <tr><td style="padding:8px 0; width:120px; color:#64748b;">Name</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding:8px 0; color:#64748b;">Email</td><td>${escapeHtml(email)}</td></tr>
            <tr><td style="padding:8px 0; color:#64748b;">Company</td><td>${escapeHtml(company || '-')}</td></tr>
            <tr><td style="padding:8px 0; color:#64748b;">Service</td><td>${escapeHtml(service || '-')}</td></tr>
            <tr><td style="padding:8px 0; color:#64748b;">Goal</td><td>${escapeHtml(goal || '-')}</td></tr>
            <tr><td style="padding:8px 0; color:#64748b;">Budget</td><td>${escapeHtml(budget || '-')}</td></tr>
            <tr><td style="padding:8px 0; color:#64748b;">Timeline</td><td>${escapeHtml(timeline || '-')}</td></tr>
          </tbody>
        </table>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      reply_to: email,
      subject,
      text,
      html,
    });

    if (error) {
      return NextResponse.json({ ok: false, error: 'Failed to send email.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request or internal error.' },
      { status: 500 }
    );
  }
}
