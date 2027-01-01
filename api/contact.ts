import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

type ContactTopic = 'internship' | 'freelance' | 'design' | 'general';

const TOPIC_LABELS: Record<ContactTopic, string> = {
  internship: 'Internship / Hiring',
  freelance: 'Freelance Project',
  design: 'UI/UX Design',
  general: 'General Inquiry',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight per-instance rate limiter (5 requests / 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isValidTopic(value: unknown): value is ContactTopic {
  return typeof value === 'string' && value in TOPIC_LABELS;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Method Not Allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      message: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  const body = (req.body ?? {}) as Record<string, unknown>;

  // Honeypot check — silently succeed to avoid teaching bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true, message: 'Message received.' });
  }

  const topic = body.topic;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (
    !isValidTopic(topic) ||
    name.length < 2 ||
    name.length > 100 ||
    email.length > 160 ||
    !EMAIL_REGEX.test(email) ||
    message.length < 10 ||
    message.length > 2000
  ) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      message: 'Please check your topic, name, email, and message fields.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio FDR <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return res.status(500).json({
      ok: false,
      code: 'PROVIDER_ERROR',
      message: 'Email service is not configured on the server yet.',
    });
  }

  const topicLabel = TOPIC_LABELS[topic];
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio · ${topicLabel}] Message from ${name}`,
      text: [
        `Topic: ${topicLabel}`,
        `From: ${name} <${email}>`,
        '',
        message,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0F172A; line-height: 1.6; max-width: 600px;">
          <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #2563EB; margin-bottom: 8px;">
            Portfolio FDR · ${escapeHtml(topicLabel)}
          </p>
          <h2 style="margin: 0 0 16px; font-size: 20px;">New message from ${escapeHtml(name)}</h2>
          <p style="margin: 0 0 16px; color: #475569;">
            <strong>Reply-To:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
          </p>
          <div style="padding: 16px 20px; border-radius: 12px; background: #F8FAFC; border: 1px solid #E2E8F0; white-space: pre-wrap;">
            ${escapeHtml(message)}
          </div>
        </div>
      `,
    });

    if (error) {
      return res.status(500).json({
        ok: false,
        code: 'PROVIDER_ERROR',
        message: 'Email provider rejected the request.',
      });
    }

    return res.status(200).json({ ok: true, message: 'Message delivered.' });
  } catch {
    return res.status(500).json({
      ok: false,
      code: 'PROVIDER_ERROR',
      message: 'Unexpected error while sending email.',
    });
  }
}
