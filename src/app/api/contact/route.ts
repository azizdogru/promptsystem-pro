import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }
    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return NextResponse.json({ error: 'Please include a detailed message.' }, { status: 400 });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = (subject || 'General Support Inquiry').trim();
    const cleanMessage = message.trim();
    const refId = 'SUP-' + Math.floor(100000 + Math.random() * 900000);

    const apiKey = process.env.RESEND_API_KEY;
    const fromAddress = process.env.EMAIL_FROM || 'Legal Delivery Portal <orders@legaldeliveryportal.com>';
    const adminEmail = process.env.ADMIN_EMAIL || 'dogruaziz@gmail.com';

    if (apiKey) {
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [adminEmail],
          reply_to: cleanEmail,
          subject: `[${refId}] PromptSystem Pro Support: ${cleanSubject}`,
          html: `<div style="font-family:sans-serif;padding:20px;max-width:600px;">
            <h2>New Support Request (PromptSystem Pro)</h2>
            <p><strong>Ref:</strong> ${refId}</p>
            <p><strong>From:</strong> ${cleanName} (${cleanEmail})</p>
            <p><strong>Topic:</strong> ${cleanSubject}</p>
            <p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:8px;border:1px solid #e2e8f0;">${cleanMessage}</p>
          </div>`,
        }),
      }).catch(() => {});
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (botToken && chatId) {
      const tgText = [
        `📩 <b>DESTEK TALEBİ (promptsystem-pro)</b>`,
        `<b>Ref:</b> ${refId}`,
        `<b>İsim:</b> ${cleanName}`,
        `<b>E-posta:</b> ${cleanEmail}`,
        `<b>Konu:</b> ${cleanSubject}`,
        `<b>Mesaj:</b> ${cleanMessage.slice(0, 800)}`,
      ].join('\n');
      fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: tgText, parse_mode: 'HTML' }),
      }).catch(() => {});
    }

    return NextResponse.json({ success: true, refId });
  } catch {
    return NextResponse.json({ error: 'Unable to process support request.' }, { status: 500 });
  }
}
