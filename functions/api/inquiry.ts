// Cloudflare Pages Function — POST /api/inquiry
// Receives the enquiry form, validates it, optionally verifies Turnstile,
// then emails the enquiry via Resend.
//
// Environment variables (Pages → Settings → Environment variables):
//   RESEND_API_KEY    required in production
//   INQUIRY_TO        comma separated recipients, e.g. "hello@migotour.com,ops@migotour.com"
//   INQUIRY_FROM      verified sender, e.g. "Migo Website <enquiry@migotour.com>"
//   TURNSTILE_SECRET  optional; when set, the form must post a turnstileToken
//   ALLOWED_ORIGIN    optional, defaults to the request origin

interface Env {
  RESEND_API_KEY?: string;
  INQUIRY_TO?: string;
  INQUIRY_FROM?: string;
  TURNSTILE_SECRET?: string;
  ALLOWED_ORIGIN?: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

const escape = (value: unknown) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const list = (value: unknown) => (Array.isArray(value) ? value.join(', ') : String(value ?? ''));

export const onRequestPost = async (context: any): Promise<Response> => {
  const { request, env } = context as { request: Request; env: Env };

  const origin = env.ALLOWED_ORIGIN || request.headers.get('origin') || '';
  let payload: Record<string, any>;

  try {
    payload = await request.json();
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (payload.company_url) return json({ ok: true });

  const name = String(payload.name || '').trim();
  const email = String(payload.email || '').trim();

  if (!name || name.length > 120) return json({ error: 'invalid_name' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: 'invalid_email' }, 400);
  if (String(payload.message || '').length > 5000) return json({ error: 'too_long' }, 400);

  if (env.TURNSTILE_SECRET) {
    const token = String(payload.turnstileToken || '');
    if (!token) return json({ error: 'turnstile_missing' }, 400);

    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: request.headers.get('cf-connecting-ip') || '',
      }),
    })
      .then((res) => res.json() as Promise<{ success?: boolean }>)
      .catch(() => ({ success: false }));

    if (!verify.success) return json({ error: 'turnstile_failed' }, 400);
  }

  const rows: Array<[string, string]> = [
    ['Name', name],
    ['Email', email],
    ['WhatsApp / WeChat', String(payload.contact || '')],
    ['Country', String(payload.country || '')],
    ['Travel dates', String(payload.dates || '')],
    ['Days', String(payload.duration || '')],
    ['Group size', String(payload.groupSize || '')],
    ['Trip type', String(payload.tripType || '')],
    ['Destinations', list(payload.destinations)],
    ['Interests', list(payload.interests)],
    ['Language', String(payload.language || '')],
    ['Page', String(payload.page || '')],
  ];

  const html = `
    <div style="font-family:Inter,Helvetica,Arial,sans-serif;color:#16130e">
      <h2 style="margin:0 0 4px">New enquiry — Migo Tour</h2>
      <p style="margin:0 0 20px;color:#6c655a">${escape(name)} · ${escape(email)}</p>
      <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px">
        ${rows
          .filter(([, value]) => value)
          .map(
            ([label, value]) =>
              `<tr><td style="border-top:1px solid #ded5c3;color:#6c655a;white-space:nowrap">${escape(
                label
              )}</td><td style="border-top:1px solid #ded5c3">${escape(value)}</td></tr>`
          )
          .join('')}
      </table>
      <p style="margin:20px 0 0;white-space:pre-wrap;font-size:14px">${escape(
        String(payload.message || '')
      )}</p>
    </div>`;

  const text = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .concat(['', String(payload.message || '')])
    .join('\n');

  if (!env.RESEND_API_KEY) {
    console.log('[inquiry] RESEND_API_KEY missing, enquiry not sent', { name, email });
    return json({ ok: true, delivered: false });
  }

  const recipients = (env.INQUIRY_TO || 'hello@migotour.com')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.INQUIRY_FROM || 'Migo Website <enquiry@migotour.com>',
      to: recipients,
      reply_to: email,
      subject: `New enquiry — ${name}${payload.destinations?.length ? ' · ' + list(payload.destinations) : ''}`,
      html,
      text,
    }),
  });

  if (!sent.ok) {
    console.error('[inquiry] resend failed', sent.status, await sent.text().catch(() => ''));
    return json({ error: 'send_failed' }, 502);
  }

  return json({ ok: true, delivered: true });
};

export const onRequest = async (context: any): Promise<Response> => {
  if (context.request.method === 'POST') return onRequestPost(context);
  return json({ error: 'method_not_allowed' }, 405);
};
