import { NextResponse } from 'next/server';
import { ReplitConnectors } from '@replit/connectors-sdk';
import { intakeSchema, FOCUS_OPTIONS, FORMAT_OPTIONS } from '../../_lib/intake';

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
function formatLabel(v: string): string {
  return FORMAT_OPTIONS.find((o) => o.value === v)?.label ?? v;
}

function buildEmail(data: ReturnType<typeof intakeSchema.parse>): { subject: string; html: string; text: string } {
  const subject = `Coaching-intake — ${data.naam}`;
  const focusList = data.focus.map(focusLabel).join(', ');

  const text = [
    `Nieuwe coaching-intake via vforunity.be`,
    ``,
    `Naam: ${data.naam}`,
    `E-mail: ${data.email}`,
    `Telefoon: ${data.telefoon || '—'}`,
    `Format: ${formatLabel(data.format)}`,
    `Focus: ${focusList}`,
    ``,
    `Huidige situatie:`,
    data.situatie,
    ``,
    `Doel:`,
    data.doel,
    ``,
    data.bericht ? `Extra bericht:\n${data.bericht}\n` : '',
    `—`,
    `Verzonden via vforunity.be coaching-intake.`,
  ]
    .filter(Boolean)
    .join('\n');

  const html = `<!doctype html><html><body style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;color:#0E1014;background:#F6F1E8;padding:24px;">
<div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #E6DFD2;border-radius:12px;padding:32px;">
<p style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.15em;color:#7C7569;margin:0 0 16px;">V4U · COACHING INTAKE</p>
<h2 style="font-family:Georgia,serif;font-weight:400;font-size:24px;margin:0 0 24px;">Nieuwe aanvraag — ${escapeHtml(data.naam)}</h2>
<table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
<tr><td style="padding:6px 0;color:#7C7569;width:120px;">Naam</td><td style="padding:6px 0;">${escapeHtml(data.naam)}</td></tr>
<tr><td style="padding:6px 0;color:#7C7569;">E-mail</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(data.email)}" style="color:#2E5BE6;">${escapeHtml(data.email)}</a></td></tr>
<tr><td style="padding:6px 0;color:#7C7569;">Telefoon</td><td style="padding:6px 0;">${escapeHtml(data.telefoon || '—')}</td></tr>
<tr><td style="padding:6px 0;color:#7C7569;">Format</td><td style="padding:6px 0;">${escapeHtml(formatLabel(data.format))}</td></tr>
<tr><td style="padding:6px 0;color:#7C7569;vertical-align:top;">Focus</td><td style="padding:6px 0;">${escapeHtml(focusList)}</td></tr>
</table>
<hr style="border:none;border-top:1px solid #E6DFD2;margin:24px 0;" />
<p style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.15em;color:#7C7569;margin:0 0 6px;">HUIDIGE SITUATIE</p>
<p style="margin:0 0 20px;white-space:pre-wrap;">${escapeHtml(data.situatie)}</p>
<p style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.15em;color:#7C7569;margin:0 0 6px;">DOEL</p>
<p style="margin:0 0 20px;white-space:pre-wrap;">${escapeHtml(data.doel)}</p>
${data.bericht ? `<p style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.15em;color:#7C7569;margin:0 0 6px;">EXTRA BERICHT</p><p style="margin:0 0 20px;white-space:pre-wrap;">${escapeHtml(data.bericht)}</p>` : ''}
<hr style="border:none;border-top:1px solid #E6DFD2;margin:24px 0;" />
<p style="font-size:12px;color:#7C7569;margin:0;">Verzonden via vforunity.be coaching-intake.</p>
</div></body></html>`;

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
