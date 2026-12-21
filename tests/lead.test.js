// The landings' road to the CRM: the lead each form builds (src/landing/shared/crm.js)
// and the function that forwards it (server/lead.js, /api/lead), with
// a fake CRM in place of fetch. Nothing here touches the network.

import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'

globalThis.window = { location: { href: 'https://www.groupargous.com/growth?utm_source=facebook&fbclid=abc' } }
const { crmPayload, CRM_FORMS } = await import('../src/landing/shared/crm.js')
const { default: lead, metaPhone } = await import('../server/lead.js')

const context = {
  mountedAt: 1_791_547_200_000,
  eventId: '6f1c2a3b-0000-4000-8000-000000000001',
  attribution: { utm_source: 'facebook', utm_medium: 'paid', utm_campaign: 'c1', utm_content: '', utm_term: '', fbclid: 'abc', gclid: '', referrer: 'https://l.facebook.com/' },
}
const values = { name: ' Lola ', email: 'lola@argo.test ', website: 'acme.com', whatsapp: '+34 600 000 101', open_answer: ' We need more qualified leads. ' }

test('each landing sends the CRM contract, with its own service and form', () => {
  const growth = crmPayload({ landing: 'growth', values, context, ids: { fbc: 'fb.1.x.abc', fbp: '' }, consentText: 'I agree to the Privacy Policy.', variant: '1b' })
  assert.equal(growth.nombre, 'Lola')
  assert.equal(growth.email, 'lola@argo.test')
  assert.equal(growth.telefono, '+34600000101')
  assert.equal(growth.servicio, 'marketing_digital')
  assert.equal(growth.formulario, 'landing-marketing-digital')
  assert.equal(growth.consentimiento, true)
  assert.equal(growth.consentimiento_texto, 'I agree to the Privacy Policy.')
  assert.equal(growth.abierto_en, context.mountedAt)
  assert.equal(growth.id_envio, context.eventId)
  assert.equal(growth.web, '', 'the trap field goes empty')
  assert.equal(growth.utm_content, undefined, 'empty attribution is left out')
  assert.equal(growth.fbclid, 'abc')
  assert.equal(growth.variante, '1b')
  assert.equal(growth.fbp, undefined, 'no fbp without consent')
  // The website has its own field (0020); the message is the answer alone.
  assert.equal(growth.mensaje, 'We need more qualified leads.')
  assert.equal(growth.sitio_web, 'https://acme.com')

  const systems = crmPayload({ landing: 'systems', values, context, ids: {}, consentText: 'x' })
  assert.deepEqual([systems.servicio, systems.formulario], [CRM_FORMS.systems.servicio, 'landing-sistemas-ia'])
  assert.equal(systems.variante, undefined)
})

test('company or website: a URL goes to sitio_web, a name to empresa, never both', () => {
  const send = (website) => crmPayload({ landing: 'growth', values: { ...values, website }, context, ids: {}, consentText: 'x' })

  for (const url of ['acme.com', 'https://acme.com', 'http://www.acme.nl/about']) {
    const payload = send(url)
    assert.match(payload.sitio_web, /^https?:\/\//, `${url} is a website`)
    assert.equal(payload.empresa, undefined)
  }

  // A name must never reach sitio_web: the CRM answers 400 to anything but an http(s) URL.
  for (const name of ['Acme Clinic', 'acme', 'Smith & Co.']) {
    const payload = send(` ${name} `)
    assert.equal(payload.empresa, name, `${name} is a company`)
    assert.equal(payload.sitio_web, undefined)
  }
  assert.equal(send('x'.repeat(300)).empresa.length, 200, 'within the CRM limit for empresa')
})

test('only name, email and WhatsApp: no empresa, sitio_web or mensaje in the lead', () => {
  const bare = { name: 'Lola', email: 'lola@argo.test', website: '  ', whatsapp: '+34 600 000 101', open_answer: '' }
  for (const landing of ['growth', 'systems']) {
    const payload = crmPayload({ landing, values: bare, context, ids: {}, consentText: 'x' })
    assert.deepEqual([payload.empresa, payload.sitio_web, payload.mensaje], [undefined, undefined, undefined], landing)
    assert.deepEqual([payload.nombre, payload.email, payload.telefono], ['Lola', 'lola@argo.test', '+34600000101'])
    // No minimum length any more: one word is a message.
    assert.equal(crmPayload({ landing, values: { ...bare, open_answer: ' Hi ' }, context, ids: {}, consentText: 'x' }).mensaje, 'Hi')
  }
})

test('the lead fits the contract limits', () => {
  const payload = crmPayload({ landing: 'growth', values, context, ids: {}, consentText: 'I agree.' })
  assert.match(payload.formulario, /^[a-z0-9-]{1,100}$/)
  assert.match(payload.id_envio, /^[A-Za-z0-9-]{8,64}$/)
  assert.ok(['marketing_digital', 'sistemas_ia', 'ambos', 'otro'].includes(payload.servicio))
  assert.ok(Buffer.byteLength(JSON.stringify(payload)) < 16 * 1024)
})

// ---------- The function ----------

const ENV = ['CRM_LEADS_URL', 'CRM_ENTRADA_SECRETO', 'CRM_BYPASS_SECRET']
let calls
let reply
const realFetch = globalThis.fetch

beforeEach(() => {
  calls = []
  reply = () => new Response(JSON.stringify({ ok: true }), { status: 200 })
  process.env.CRM_LEADS_URL = 'https://crm.example/api/leads'
  process.env.CRM_ENTRADA_SECRETO = 'test-key'
  delete process.env.CRM_BYPASS_SECRET
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init })
    return reply()
  }
})

afterEach(() => {
  globalThis.fetch = realFetch
  for (const name of ENV) delete process.env[name]
})

const post = (body, headers = {}) => new Request('https://www.groupargous.com/api/lead', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: 'https://www.groupargous.com', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
})

test('it forwards the body with the key and the visitor IP, and returns the CRM answer', async () => {
  const body = JSON.stringify({ nombre: 'Lola' })
  const response = await lead(post(body), { ip: '203.0.113.7' })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, 'https://crm.example/api/leads')
  assert.equal(calls[0].init.headers.Authorization, 'Bearer test-key')
  assert.equal(calls[0].init.headers['X-Argo-Ip-Cliente'], '203.0.113.7')
  assert.equal(calls[0].init.headers['x-vercel-protection-bypass'], undefined)
  assert.equal(calls[0].init.body, body, 'the body goes as it came')
})

test('the CRM preview bypass is added when set; without an IP none is sent', async () => {
  process.env.CRM_BYPASS_SECRET = 'bypass'
  await lead(post({}), {})
  assert.equal(calls[0].init.headers['X-Argo-Ip-Cliente'], undefined)
  assert.equal(calls[0].init.headers['x-vercel-protection-bypass'], 'bypass')
})

test('the CRM errors reach the page unchanged', async () => {
  reply = () => new Response(JSON.stringify({ ok: false, error: 'datos', campos: ['email'] }), { status: 400 })
  let response = await lead(post({}), {})
  assert.equal(response.status, 400)
  assert.deepEqual((await response.json()).campos, ['email'])

  reply = () => new Response(JSON.stringify({ ok: false, error: 'limite' }), { status: 429 })
  response = await lead(post({}), {})
  assert.equal(response.status, 429)
})

test('without configuration it sends nothing and answers 503', async () => {
  delete process.env.CRM_ENTRADA_SECRETO
  const response = await lead(post({}), {})
  assert.equal(response.status, 503)
  assert.equal(calls.length, 0)
})

test('it refuses other sites, other methods, other formats and big bodies', async () => {
  assert.equal((await lead(post({}, { Origin: 'https://evil.example' }), {})).status, 403)
  assert.equal((await lead(new Request('https://www.groupargous.com/api/lead'), {})).status, 405)
  assert.equal((await lead(post('x', { 'Content-Type': 'text/plain' }), {})).status, 415)
  assert.equal((await lead(post(JSON.stringify({ m: 'x'.repeat(17 * 1024) })), {})).status, 413)
  assert.equal(calls.length, 0)
})

test('a login wall or an unreachable CRM becomes 503, never a false ok', async () => {
  reply = () => new Response('<html>Vercel login</html>', { status: 401 })
  assert.equal((await lead(post({}), {})).status, 503)

  globalThis.fetch = async () => { throw new TypeError('fetch failed') }
  assert.equal((await lead(post({}), {})).status, 503)
})

// ---------- The Meta Lead, sent from the server ----------

const { createHash } = await import('node:crypto')
const sha = (value) => createHash('sha256').update(value).digest('hex')
const META_ENV = ['META_PIXEL_ID', 'META_CAPI_TOKEN', 'META_TEST_EVENT_CODE']
const landingLead = () => crmPayload({ landing: 'growth', values, context, ids: { fbc: 'fb.1.x.abc', fbp: 'fb.1.1.123' }, consentText: 'I agree.', variant: '1b' })
const withConsent = { 'X-Argo-Meta-Consent': '1', 'User-Agent': 'test-agent' }
const metaCalls = () => calls.filter((call) => call.url.startsWith('https://graph.facebook.com/'))

afterEach(() => {
  for (const name of META_ENV) delete process.env[name]
})

const enableMeta = () => {
  process.env.META_PIXEL_ID = '123'
  process.env.META_CAPI_TOKEN = 'test-token'
}

test('with Meta consent, a lead the CRM took becomes a server Lead with hashed contact data', async () => {
  enableMeta()
  const pending = []
  const response = await lead(post(landingLead(), withConsent), { ip: '203.0.113.7', geo: { country: { code: 'NL' } }, waitUntil: (job) => pending.push(job) })
  assert.equal(response.status, 200)
  assert.equal(pending.length, 1, 'Meta is sent after the answer, through waitUntil')
  await Promise.all(pending)

  assert.equal(calls[0].url, 'https://crm.example/api/leads', 'the CRM first')
  const [meta] = metaCalls()
  assert.equal(meta.url, 'https://graph.facebook.com/v21.0/123/events')
  const body = JSON.parse(meta.init.body)
  assert.equal(body.access_token, 'test-token')
  const [sent] = body.data
  assert.equal(sent.event_name, 'Lead')
  assert.equal(sent.event_id, context.eventId, 'the same id as the Pixel Lead, so Meta keeps one')
  assert.equal(sent.action_source, 'website')
  assert.equal(sent.event_source_url, 'https://www.groupargous.com/growth?utm_source=facebook&fbclid=abc')
  assert.deepEqual(sent.user_data.em, [sha('lola@argo.test')])
  assert.deepEqual(sent.user_data.ph, [sha('34600000101')])
  assert.deepEqual(sent.user_data.fn, [sha('lola')])
  assert.equal(sent.user_data.ln, undefined, 'one word: no last name')
  assert.deepEqual(sent.user_data.country, [sha('nl')])
  assert.equal(sent.user_data.client_ip_address, '203.0.113.7')
  assert.equal(sent.user_data.client_user_agent, 'test-agent')
  assert.equal(sent.user_data.fbc, 'fb.1.x.abc')
  assert.equal(sent.user_data.fbp, 'fb.1.1.123')
  assert.deepEqual(sent.custom_data, { content_category: 'growth', variant: '1b' })
  assert.ok(!meta.init.body.includes('lola@argo.test'), 'no readable email reaches Meta')
  assert.ok(!meta.init.body.includes('600000101'), 'no readable phone reaches Meta')
})

test('the systems landing sends its own category, and a full name splits into first and last', async () => {
  enableMeta()
  const payload = crmPayload({ landing: 'systems', values: { ...values, name: 'Lola  de la Vega' }, context, ids: {}, consentText: 'x' })
  await lead(post(payload, withConsent), {})
  const [sent] = JSON.parse(metaCalls()[0].init.body).data
  assert.deepEqual(sent.custom_data, { content_category: 'systems' })
  assert.deepEqual(sent.user_data.fn, [sha('lola')])
  assert.deepEqual(sent.user_data.ln, [sha('vega')])
})

test('without Meta consent, nothing goes to Meta', async () => {
  enableMeta()
  const response = await lead(post(landingLead(), { 'User-Agent': 'test-agent' }), {})
  assert.equal(response.status, 200)
  assert.equal(calls.length, 1)
  assert.equal(metaCalls().length, 0)
})

test('no Meta Lead for a lead the CRM refused, for other forms, or without the Meta settings', async () => {
  enableMeta()
  reply = () => new Response(JSON.stringify({ ok: false, error: 'limite' }), { status: 429 })
  await lead(post(landingLead(), withConsent), {})
  assert.equal(metaCalls().length, 0, 'refused by the CRM')

  reply = () => new Response(JSON.stringify({ ok: true }), { status: 200 })
  await lead(post({ ...landingLead(), formulario: 'web-otro' }, withConsent), {})
  await lead(post({ ...landingLead(), pagina: 'https://evil.example/growth' }, withConsent), {})
  await lead(post({ ...landingLead(), id_envio: 'x' }, withConsent), {})
  assert.equal(metaCalls().length, 0, 'not a landing lead we can vouch for')

  delete process.env.META_CAPI_TOKEN
  await lead(post(landingLead(), withConsent), {})
  assert.equal(metaCalls().length, 0, 'not configured')
})

test('the main site contact form sends a server Lead named after its page, hashed, with the Pixel id', async () => {
  enableMeta()
  const siteLead = (pagina) => ({
    nombre: 'Lola Vega', email: ' Lola@Argo.test', telefono: '+34600000101', servicio: 'marketing_digital',
    formulario: 'web-contacto', id_envio: context.eventId, pagina, consentimiento: true, web: '',
  })
  const pages = {
    'https://www.groupargous.com/digital-marketing?utm_source=facebook': 'digital-marketing',
    'https://www.groupargous.com/ai-technology': 'ai-technology',
    'https://www.groupargous.com/': 'home',
    'https://www.groupargous.com/#contact': 'home',
  }
  for (const pagina of Object.keys(pages)) await lead(post(siteLead(pagina), withConsent), {})
  const sent = metaCalls().map((call) => JSON.parse(call.init.body).data[0])
  assert.deepEqual(sent.map((event) => event.custom_data), Object.values(pages).map((name) => ({ content_name: name })))
  assert.equal(sent[0].event_id, context.eventId, 'the same id as the Pixel Lead, so Meta keeps one')
  // The URL of the page the form was on, not the site's root.
  assert.deepEqual(sent.map((event) => event.event_source_url), Object.keys(pages))
  assert.equal(new URL(sent[0].event_source_url).pathname, '/digital-marketing')
  assert.equal(new URL(sent[1].event_source_url).pathname, '/ai-technology')
  assert.deepEqual(sent[0].user_data.em, [sha('lola@argo.test')])
  assert.deepEqual(sent[0].user_data.ph, [sha('34600000101')])
  assert.ok(!metaCalls()[0].init.body.includes('600000101'), 'no readable phone reaches Meta')

  calls.length = 0
  await lead(post(siteLead('https://www.groupargous.com/digital-marketing'), { 'User-Agent': 'test-agent' }), {})
  assert.equal(metaCalls().length, 0, 'without Meta consent, nothing goes to Meta')
})

test('a Meta failure never reaches the visitor', async () => {
  enableMeta()
  const realReply = reply
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init })
    if (url.startsWith('https://graph.facebook.com/')) throw new TypeError('fetch failed')
    return realReply()
  }
  const response = await lead(post(landingLead(), withConsent), {})
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(metaCalls().length, 1)
})

test('the page asks /api/lead for the Meta Lead with a header, never in the CRM body', async () => {
  const { sendLead } = await import('../src/landing/shared/submit.js')
  const payload = landingLead()
  await sendLead(payload, { metaConsent: true })
  await sendLead(payload)
  const [withIt, without] = calls
  assert.equal(withIt.url, '/api/lead')
  assert.equal(withIt.init.headers['X-Argo-Meta-Consent'], '1')
  assert.equal(without.init.headers['X-Argo-Meta-Consent'], undefined)
  assert.equal(withIt.init.body, JSON.stringify(payload), 'the body is the CRM contract, unchanged')
})

test('a Spanish number typed without a prefix goes to Meta with +34, on the four ad landings only', () => {
  for (const path of ['/digital-marketing', '/ai-technology', '/growth', '/systems', '/growth/es']) {
    assert.equal(metaPhone('612345678', path), '34612345678', path)
  }
  assert.equal(metaPhone('912345678', '/growth'), '34912345678', 'landlines too')
  assert.equal(metaPhone('+34612345678', '/growth'), '34612345678', 'already has a prefix')
  assert.equal(metaPhone('+1612345678', '/growth'), '1612345678', 'another country is left alone')
  assert.equal(metaPhone('0034612345678', '/growth'), '0034612345678', 'a 00 prefix is not doubled')
  assert.equal(metaPhone('512345678', '/growth'), '512345678', 'does not start with 6–9')
  assert.equal(metaPhone('61234567', '/growth'), '61234567', 'not 9 digits')
  assert.equal(metaPhone('612345678', '/'), '612345678', 'not an ad landing')
  for (const typed of ['612 345 678', '712-345-678', '812.345.678', '(9) 12345678']) {
    assert.equal(metaPhone(typed, '/ai-technology'), `34${typed.replace(/\D/g, '')}`, `${typed} as typed`)
  }
  assert.equal(metaPhone(undefined, '/growth'), '')
})

test('the CRM keeps the number as typed; Meta gets the +34 hash', async () => {
  enableMeta()
  const payload = { ...landingLead(), telefono: '612345678' }
  await lead(post(payload, withConsent), {})
  assert.equal(JSON.parse(calls[0].init.body).telefono, '612345678', 'the CRM body is unchanged')
  const [sent] = JSON.parse(metaCalls()[0].init.body).data
  assert.deepEqual(sent.user_data.ph, [sha('34612345678')])
})

test('every way the Meta Lead is not sent says why in the log, without personal data', async () => {
  const lines = []
  const realLog = console.log
  const realWarn = console.warn
  console.log = (line) => lines.push(String(line))
  console.warn = (line) => lines.push(String(line))
  try {
    enableMeta()
    await lead(post(landingLead(), { 'User-Agent': 'test-agent' }), {})
    await lead(post({ ...landingLead(), pagina: 'https://evil.example/growth' }, withConsent), {})
    delete process.env.META_CAPI_TOKEN
    await lead(post(landingLead(), withConsent), {})
    enableMeta()
    await lead(post(landingLead(), withConsent), {})
  } finally {
    console.log = realLog
    console.warn = realWarn
  }
  assert.ok(lines.includes('[lead] Meta Lead not sent: no Meta consent on this visit'), lines.join('\n'))
  assert.ok(lines.some((line) => line.startsWith('[lead] Meta Lead not sent: not a lead we can vouch for (form landing-marketing-digital, page host evil.example, request host www.groupargous.com)')))
  assert.ok(lines.includes('[lead] Meta Lead not sent: META_PIXEL_ID or META_CAPI_TOKEN missing on this Worker'))
  assert.ok(lines.some((line) => line.startsWith(`[meta] Lead event_id=${context.eventId} live: sent, Meta said 200`)), 'the Lead that went, with its event_id')
  assert.ok(!lines.join('\n').match(/lola|argo\.test|600000101|203\.0\.113/i), 'no name, email, phone or IP')
})

test('a production Lead never goes to Test events, even with META_TEST_EVENT_CODE left set', async () => {
  enableMeta()
  process.env.META_TEST_EVENT_CODE = 'TEST123'
  await lead(post(landingLead(), withConsent), {})
  assert.equal(JSON.parse(metaCalls()[0].init.body).test_event_code, undefined)
})
