import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const TO = process.env.CONTACT_EMAIL || 'mishratrishla002@gmail.com';
const FROM = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

export async function POST(req: Request) {
  try {
    const { name, email, message, service } = await req.json();

    if (!email || !message) {
      return NextResponse.json(
        { ok: false, error: 'email + message required' },
        { status: 400 }
      );
    }

    if (!resend) {
      // dev fallback when RESEND_API_KEY isn't set yet
      console.log('CONTACT (no Resend key configured):', { name, email, message, service });
      return NextResponse.json({ ok: true, mode: 'dev' });
    }

    const { error } = await resend.emails.send({
      from: `Trishla Portfolio <${FROM}>`,
      to: TO,
      replyTo: email,
      subject: `[trishla.dev] ${service || 'Inquiry'} — ${name || email}`,
      text: `From: ${name || 'unknown'} <${email}>\nService: ${service || 'unspecified'}\n\n${message}`,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ ok: false, error: 'send failed' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('contact route error:', err);
    return NextResponse.json({ ok: false, error: 'server error' }, { status: 500 });
  }
}
