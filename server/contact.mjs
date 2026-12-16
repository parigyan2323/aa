import { appendFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const topics = new Set(['A conversation', 'Collaboration', 'Speaking & events', 'Something else']);
const requests = new Map();

export function validateContact(input = {}) {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return { error: 'Please send a valid message.' };
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';
  const topic = typeof input.topic === 'string' && topics.has(input.topic) ? input.topic : 'A conversation';
  const website = typeof input.website === 'string' ? input.website.trim() : '';
  if (website) return { honeypot: true };
  if (name.length < 2 || name.length > 100) return { error: 'Please enter a name between 2 and 100 characters.' };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  if (message.length < 10 || message.length > 5000) return { error: 'Please enter a message between 10 and 5,000 characters.' };
  return { data: { name, email, topic, message, receivedAt: new Date().toISOString() } };
}

export async function saveContact(data, directory = process.env.CONTACT_STORAGE_DIR || resolve('data')) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await appendFile(resolve(directory, 'messages.jsonl'), `${JSON.stringify(data)}\n`, { mode: 0o600 });
}

function respond(res, code, data, html = false) {
  res.statusCode = code;
  res.setHeader('Cache-Control', 'no-store');
  if (html) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Message received</title><body style="font-family:system-ui;background:#f6f4ed;color:#24372e;padding:10%;"><h1>${code === 200 ? 'Thank you for saying hello!' : 'Something went wrong.'}</h1><p>${data.message || ''}</p><a href="/#contact">Back to the profile</a></body></html>`);
  } else { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(data)); }
}

export async function contactMiddleware(req, res, next) {
  const pathname = (req.url || '').split('?')[0];
  if (pathname !== '/api/contact' && pathname !== '/api/contact.php') return next();
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return respond(res, 405, { success: false, message: 'Please use POST to send a message.' }); }
  const html = (req.headers.accept || '').includes('text/html') && !(req.headers.accept || '').includes('application/json');
  try {
    let raw = '';
    for await (const chunk of req) { raw += chunk; if (Buffer.byteLength(raw) > 25000) return respond(res, 413, { success: false, message: 'Your message is too long.' }, html); }
    let input;
    if ((req.headers['content-type'] || '').includes('application/json')) input = JSON.parse(raw);
    else if ((req.headers['content-type'] || '').includes('application/x-www-form-urlencoded')) input = Object.fromEntries(new URLSearchParams(raw));
    else return respond(res, 415, { success: false, message: 'Please send your message using the contact form.' }, html);
    const validated = validateContact(input);
    if (validated.error) return respond(res, 422, { success: false, message: validated.error }, html);
    if (validated.honeypot) return respond(res, 200, { success: true, message: 'Thank you for saying hello!' }, html);
    const key = req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const recent = (requests.get(key) || []).filter((time) => now - time < 600000);
    if (recent.length >= 5) return respond(res, 429, { success: false, message: 'Please wait a few minutes before sending another message.' }, html);
    await saveContact(validated.data);
    recent.push(now); requests.set(key, recent);
    if (requests.size > 1000) for (const [ip, times] of requests) if (times.every((time) => now - time >= 600000)) requests.delete(ip);
    return respond(res, 200, { success: true, message: 'Thank you for saying hello! Your message has been received.' }, html);
  } catch (error) {
    if (error instanceof SyntaxError) return respond(res, 400, { success: false, message: 'Please send a valid message.' }, html);
    console.error('Contact submission failed:', error.message);
    return respond(res, 500, { success: false, message: 'Your message could not be saved. Please try again.' }, html);
  }
}
