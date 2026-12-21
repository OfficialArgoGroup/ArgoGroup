// Meta Conversions API relay for the landings (/growth, /systems), at /api/event.
//
// The page calls it only after the visitor has accepted cookies
// (src/landing/shared/tracking.js), with the same event_id the Pixel uses, so
// Meta keeps one of the pair. This function adds what only a server knows,
// the visitor's IP and user agent, and the token the browser must never see.
//
// Not the Lead: that one is sent by server/lead.js, from the server
// and only after the CRM has taken the request, so it no longer depends on the
// page staying open long enough. This relay refuses it, so a lead is never
// counted twice from the server.
//
// Served at /api/event by server/worker.js. Environment: see server/meta.js. Without META_PIXEL_ID and
// META_CAPI_TOKEN it answers 204 and contacts nobody.

import { host, isProduction, metaConfigured, postToMeta, shortText } from './meta.js'

const ALLOWED_EVENTS = new Set(['PageView', 'ViewContent', 'Scroll50', 'FormStart', 'Contact'])
const MAX_BODY = 4 * 1024

const done = (status, meta) => {
  const headers = { 'Cache-Control': 'no-store' }
  // Previews only, to check the Worker's Meta settings from outside:
  // X-Argo-Meta says off (no Pixel id or token), sent or refused.
  if (meta) headers['X-Argo-Meta'] = meta
  return new Response(null, { status, headers })
}

/** Only flat, small custom data: strings and numbers. */
function cleanCustomData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {}
  return Object.fromEntries(Object.entries(data)
    .filter(([key, value]) => /^[a-z_]{1,40}$/.test(key) && (typeof value === 'number' || shortText(value)))
    .slice(0, 10))
}

export default async (request, context) => {
  if (request.method !== 'POST') return done(405)

  // Only this site's own pages send events here.
  const ownHost = host(request.url)
  const origin = request.headers.get('origin')
  if (origin && host(origin) !== ownHost) return done(403)

  const preview = !isProduction(request.url)
  if (!metaConfigured()) return done(204, preview ? 'off' : undefined)

  const raw = await request.text()
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY) return done(413)
  let event
  try {
    event = JSON.parse(raw)
  } catch {
    return done(400)
  }
  if (!event || !ALLOWED_EVENTS.has(event.event_name)
    || typeof event.event_id !== 'string' || !/^[A-Za-z0-9-]{8,64}$/.test(event.event_id)
    || host(event.event_source_url) !== ownHost) {
    return done(400)
  }

  const sent = await postToMeta({
    event_name: event.event_name,
    event_time: Math.floor(Date.now() / 1000),
    event_id: event.event_id,
    action_source: 'website',
    event_source_url: event.event_source_url,
    user_data: {
      client_ip_address: context?.ip || undefined,
      client_user_agent: shortText(request.headers.get('user-agent')),
      fbc: shortText(event.user_data?.fbc),
      fbp: shortText(event.user_data?.fbp),
    },
    custom_data: cleanCustomData(event.custom_data),
  }, request)
  const outcome = sent ? 'sent' : 'refused'
  return done(sent ? 204 : 502, preview ? outcome : undefined)
}

