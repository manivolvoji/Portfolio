/**
 * Vercel serverless function: POST /api/contact
 * Forwards a contact-form message to Telegram through a bot.
 *
 * Needs two environment variables in the Vercel project:
 *   TELEGRAM_BOT_TOKEN  the token @BotFather gave you
 *   TELEGRAM_CHAT_ID    the chat the bot sends to (your own user ID)
 */

declare const process: { env: Record<string, string | undefined> };

const LIMITS = { name: 100, email: 200, reason: 60, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request: Request): Promise<Response> {
  const token = process.env['TELEGRAM_BOT_TOKEN'];
  const chatId = process.env['TELEGRAM_CHAT_ID'];
  if (!token || !chatId) {
    console.error('contact: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set');
    return json(500, { ok: false, error: 'not_configured' });
  }

  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return json(400, { ok: false, error: 'bad_request' });
  }

  // spam trap: people never see this field, bots fill it in. Pretend it worked.
  if (text(data['company'], 200)) return json(200, { ok: true });

  const name = text(data['name'], LIMITS.name);
  const email = text(data['email'], LIMITS.email);
  const reason = text(data['reason'], LIMITS.reason) || 'Message';
  const message = text(data['message'], LIMITS.message);
  if (!name || !message || !EMAIL_RE.test(email)) {
    return json(400, { ok: false, error: 'invalid' });
  }

  // plain text (no parse_mode), so nothing a visitor types is treated as formatting
  const body = [`📩 ${reason}`, '', `From: ${name}`, `Email: ${email}`, '', message].join('\n');

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: body, disable_web_page_preview: true })
    });
    if (!res.ok) {
      console.error('contact: Telegram responded', res.status, await res.text());
      return json(502, { ok: false, error: 'send_failed' });
    }
  } catch (err) {
    console.error('contact: could not reach Telegram', err);
    return json(502, { ok: false, error: 'send_failed' });
  }

  return json(200, { ok: true });
}
