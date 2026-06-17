import { Resend } from 'resend';

type EmailRequestBody = {
  name?: unknown;
  email?: unknown;
  service?: unknown;
  message?: unknown;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getEmailConfig() {
  return {
    resendApiKey: process.env.RESEND_API_KEY,
    emailFrom: process.env.EMAIL_FROM || 'Portfolio Site <onboarding@resend.dev>',
    emailTo: process.env.EMAIL_TO || process.env.CONTACT_EMAIL || 'hello@samishah.com',
    allowedOrigin: process.env.ALLOWED_ORIGIN || '*',
  };
}

function getString(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function setCorsHeaders(res: any, allowedOrigin: string) {
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req: any, res: any) {
  const { resendApiKey, emailFrom, emailTo, allowedOrigin } = getEmailConfig();

  setCorsHeaders(res, allowedOrigin);

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!resendApiKey) {
    console.error('Missing RESEND_API_KEY');
    return res.status(500).json({ error: 'Email service is not configured.' });
  }

  if (!emailTo) {
    console.error('Missing EMAIL_TO or CONTACT_EMAIL');
    return res.status(500).json({ error: 'Email recipient is not configured.' });
  }

  const body = (req.body || {}) as EmailRequestBody;
  const name = getString(body.name);
  const email = getString(body.email);
  const service = getString(body.service) || 'Portfolio Inquiry';
  const message = getString(body.message);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (message.length < 10) {
    return res.status(400).json({ error: 'Please enter a message of at least 10 characters.' });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeService = escapeHtml(service);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');
  const subject = `${service} inquiry from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service}`,
    '',
    message,
  ].join('\n');

  try {
    const resend = new Resend(resendApiKey);
    const emailResponse = await resend.emails.send({
      from: emailFrom,
      to: emailTo,
      subject,
      html: `
        <h2>New portfolio inquiry</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Service:</strong> ${safeService}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
      text,
      reply_to: email,
    });

    return res.status(200).json({ success: true, id: emailResponse.id });
  } catch (err) {
    console.error('Resend exception:', err);
    return res.status(500).json({ error: 'Email sending failed' });
  }
}
