import { NextResponse } from 'next/server';
import { ReplitConnectors } from '@replit/connectors-sdk';
import { intakeSchema, FOCUS_OPTIONS } from '../_lib/intake';

export const runtime = 'nodejs';

const TO = 'info@vforunity.be';
const FROM_NAME = 'V4U Coaching Intake';

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function focusLabel(v: string): string {
  return FOCUS_OPTIONS.find((o) => o.value === v)?.label ?? v;
}

function buildEmail(data: ReturnType<typeof intakeSchema.parse>): { subject: string; html: string; text: string } {
  const subject = `Coaching-intake — ${data.naam}`;
  const focusList = data.focus.map(focusLabel).join(', ');
  const datum = new Date().toLocaleDateString('nl-BE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const text = [
    `V4U · COACHING INTAKE`,
    `${datum}`,
    ``,
    `Nieuwe aanvraag — ${data.naam}`,
    ``,
    `Naam:     ${data.naam}`,
    `E-mail:   ${data.email}`,
    `Telefoon: ${data.telefoon || '—'}`,
    `Format:   In persoon`,
    `Focus:    ${focusList}`,
    ``,
    `— HUIDIGE SITUATIE —`,
    data.situatie,
    ``,
    `— DOEL —`,
    data.doel,
    ``,
    data.bericht ? `— EXTRA BERICHT —\n${data.bericht}\n` : '',
    `———`,
    `Beantwoord deze mail rechtstreeks om ${data.naam} te bereiken (${data.email}).`,
    ``,
    `V4U · V for Unity — vforunity.be`,
  ]
    .filter(Boolean)
    .join('\n');

  // Email-safe brand fonts (Instrument Serif / Geist / JetBrains Mono have no web-safe fallback in mail clients)
  const fontDisplay = `Georgia, 'Times New Roman', Times, serif`;
  const fontBody = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`;
  const fontMono = `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, 'Courier New', monospace`;

  // V4U Aurora theme tokens (matches website background + accents)
  const iceTop = '#EEF3FF';        // top of aurora gradient
  const iceMid = '#DDE7FF';        // mid aurora
  const iceWash = '#E6EDFF';       // soft callout background
  const cobalt = '#2E5BE6';        // primary accent
  const cobaltDeep = '#0A1838';    // deep navy headings
  const ink = '#0E1014';           // body ink
  const muted = '#5A6C8A';         // cool muted blue-gray
  const body = '#1F2A44';          // cool body text
  const cardBorder = '#C9DBFF';    // soft cobalt border
  const ruleColor = '#DDE7FF';     // hairline divider

  const eyebrowStyle = `font-family:${fontMono};font-size:11px;letter-spacing:0.18em;color:${cobalt};text-transform:uppercase;margin:0;`;
  const labelCell = `padding:8px 16px 8px 0;font-family:${fontMono};font-size:11px;letter-spacing:0.14em;color:${muted};text-transform:uppercase;vertical-align:top;width:96px;white-space:nowrap;`;
  const valueCell = `padding:8px 0;font-family:${fontBody};font-size:15px;color:${ink};line-height:1.5;vertical-align:top;`;
  const sectionEyebrow = `${eyebrowStyle}margin:0 0 8px;`;
  const sectionBody = `font-family:${fontBody};font-size:15px;color:${body};line-height:1.65;margin:0 0 24px;white-space:pre-wrap;`;
  const ruleStyle = `border:none;border-top:1px solid ${ruleColor};margin:28px 0;`;

  const html = `<!doctype html>
<html lang="nl">
<head><meta charset="utf-8"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:${iceTop};font-family:${fontBody};color:${ink};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${iceTop};background-image:linear-gradient(180deg, ${iceTop} 0%, ${iceMid} 100%);padding:32px 16px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid ${cardBorder};border-radius:14px;overflow:hidden;">

<!-- Brand header -->
<tr><td style="padding:24px 36px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:${fontDisplay};font-size:26px;color:${cobaltDeep};letter-spacing:0.02em;line-height:1;">
<span style="display:inline-block;width:4px;height:22px;background:${cobalt};vertical-align:middle;margin-right:12px;"></span>V<span style="font-style:italic;color:${cobalt};">4</span>U
</td>
<td align="right" style="${eyebrowStyle}color:${muted};">${escapeHtml(datum)}</td>
</tr>
</table>
</td></tr>

<tr><td style="padding:0 36px;"><hr style="${ruleStyle}margin:18px 0 24px;"/></td></tr>

<!-- Title -->
<tr><td style="padding:0 36px;">
<p style="${eyebrowStyle}margin:0 0 14px;">Coaching · Intake</p>
<h1 style="font-family:${fontDisplay};font-weight:400;font-size:34px;line-height:1.15;color:${cobaltDeep};margin:0 0 28px;">Nieuwe <span style="font-style:italic;color:${cobalt};">aanvraag</span> — ${escapeHtml(data.naam)}</h1>
</td></tr>

<!-- Contact data -->
<tr><td style="padding:0 36px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
<tr><td style="${labelCell}">Naam</td><td style="${valueCell}">${escapeHtml(data.naam)}</td></tr>
<tr><td style="${labelCell}">E-mail</td><td style="${valueCell}"><a href="mailto:${escapeHtml(data.email)}" style="color:${cobalt};text-decoration:underline;">${escapeHtml(data.email)}</a></td></tr>
<tr><td style="${labelCell}">Telefoon</td><td style="${valueCell}">${data.telefoon ? `<a href="tel:${escapeHtml(data.telefoon.replace(/\s+/g, ''))}" style="color:${ink};text-decoration:none;">${escapeHtml(data.telefoon)}</a>` : '—'}</td></tr>
<tr><td style="${labelCell}">Format</td><td style="${valueCell}">In persoon</td></tr>
<tr><td style="${labelCell}">Focus</td><td style="${valueCell}">${escapeHtml(focusList)}</td></tr>
</table>
</td></tr>

<tr><td style="padding:0 36px;"><hr style="${ruleStyle}"/></td></tr>

<!-- Long-form fields -->
<tr><td style="padding:0 36px;">
<p style="${sectionEyebrow}">Huidige situatie</p>
<p style="${sectionBody}">${escapeHtml(data.situatie)}</p>
<p style="${sectionEyebrow}">Doel</p>
<p style="${sectionBody}">${escapeHtml(data.doel)}</p>
${data.bericht ? `<p style="${sectionEyebrow}">Extra bericht</p><p style="${sectionBody}">${escapeHtml(data.bericht)}</p>` : ''}
</td></tr>

<!-- Reply callout -->
<tr><td style="padding:0 36px 28px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${iceWash};border:1px solid ${cardBorder};border-radius:10px;">
<tr><td style="padding:16px 20px;border-left:3px solid ${cobalt};">
<p style="${eyebrowStyle}margin:0 0 6px;">Antwoord</p>
<p style="font-family:${fontBody};font-size:14px;color:${body};line-height:1.55;margin:0;">Beantwoord deze mail rechtstreeks om <strong style="color:${cobaltDeep};">${escapeHtml(data.naam)}</strong> te bereiken via <a href="mailto:${escapeHtml(data.email)}" style="color:${cobalt};">${escapeHtml(data.email)}</a>.</p>
</td></tr>
</table>
</td></tr>

<!-- Footer -->
<tr><td style="background:${iceTop};padding:18px 36px;border-top:1px solid ${ruleColor};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:${fontDisplay};font-size:13px;color:${cobaltDeep};letter-spacing:0.04em;">V<span style="font-style:italic;color:${cobalt};">4</span>U <span style="color:${cardBorder};margin:0 6px;">·</span> <span style="font-family:${fontBody};font-size:11px;color:${muted};letter-spacing:0.06em;">V for Unity — vforunity.be</span></td>
<td align="right" style="font-family:${fontMono};font-size:10px;letter-spacing:0.14em;color:${cobalt};text-transform:uppercase;">Coaching · Intake</td>
</tr>
</table>
</td></tr>

</table>
</td></tr>
</table>
</body></html>`;

  return { subject, html, text };
}

function toBase64Url(s: string): string {
  return Buffer.from(s, 'utf-8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function buildRfc2822({
  to,
  fromName,
  replyTo,
  subject,
  html,
  text,
}: {
  to: string;
  fromName: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
}): string {
  const boundary = `b_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
  const encodedSubject = `=?UTF-8?B?${Buffer.from(subject, 'utf-8').toString('base64')}?=`;
  return [
    `To: ${to}`,
    `From: ${fromName} <${to}>`,
    `Reply-To: ${replyTo}`,
    `Subject: ${encodedSubject}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset="UTF-8"`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    text,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="UTF-8"`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    html,
    ``,
    `--${boundary}--`,
    ``,
  ].join('\r\n');
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Ongeldige aanvraag.' }, { status: 400 });
  }

  const parsed = intakeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validatie mislukt.', issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const { subject, html, text } = buildEmail(data);
  const raw = toBase64Url(
    buildRfc2822({ to: TO, fromName: FROM_NAME, replyTo: data.email, subject, html, text }),
  );

  try {
    // Gmail integration via Replit Connectors
    const connectors = new ReplitConnectors();
    const response = await connectors.proxy('google-mail', '/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw }),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      console.error('Gmail send failed', response.status, errBody);
      return NextResponse.json(
        { error: 'E-mail kon niet verstuurd worden. Probeer later opnieuw.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Gmail send error', err);
    return NextResponse.json(
      { error: 'E-mail kon niet verstuurd worden. Probeer later opnieuw.' },
      { status: 500 },
    );
  }
}
