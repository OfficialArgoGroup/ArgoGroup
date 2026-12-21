// The Conversions API relay (server/meta-capi.js, /api/event), with
// a fake Meta in place of fetch. Nothing here touches the network.

import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'
import relay from '../server/meta-capi.js'

const SITE = 'https://www.groupargous.com'
const ENV = ['META_PIXEL_ID', 'META_CAPI_TOKEN', 'META_TEST_EVENT_CODE']
const realFetch = globalThis.fetch
let calls
let reply

beforeEach(() => {
  calls = []
  reply = () => new Response('{"events_received":1}', { status: 200 })
  process.env.META_PIXEL_ID = '123'
  process.env.META_CAPI_TOKEN = 'test-token'
  delete process.env.META_TEST_EVENT_CODE
  globalThis.fetch = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) })
    return reply()
  }
})

afterEach(() => {
  globalThis.fetch = realFetch
  for (const name of ENV) delete process.env[name]
})

const event = (overrides = {}) => ({
  event_name: 'Contact',
  event_id: '6f1c2a3b-0000-4000-8000-000000000001',
  event_source_url: `${SITE}/growth?utm_source=facebook`,
  custom_data: { content_category: 'growth', variant: '1b' },
  user_data: { fbc: 'fb.1.1.abc', fbp: 'fb.1.1.123' },
  ...overrides,
})

const post = (body, headers = {}) => new Request(`${SITE}/api/event`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: SITE, 'User-Agent': 'test-agent', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
})

test('it sends the event to Meta with the IP, the user agent and the shared event_id', async () => {
  const response = await relay(post(event()), { ip: '203.0.113.7' })
  assert.equal(response.status, 204)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, 'https://graph.facebook.com/v21.0/123/events')
  assert.ok(!calls[0].url.includes('test-token'), 'the token never goes in the URL')
  assert.equal(calls[0].body.access_token, 'test-token')
  const [sent] = calls[0].body.data
  assert.equal(sent.event_name, 'Contact')
  assert.equal(sent.event_id, '6f1c2a3b-0000-4000-8000-000000000001')
  assert.equal(sent.action_source, 'website')
  assert.equal(sent.user_data.client_ip_address, '203.0.113.7')
  assert.equal(sent.user_data.client_user_agent, 'test-agent')
  assert.equal(sent.user_data.fbc, 'fb.1.1.abc')
  assert.deepEqual(sent.custom_data, { content_category: 'growth', variant: '1b' })
  assert.equal(calls[0].body.test_event_code, undefined)
})

const PREVIEW = 'https://fix-capi-produccion-argo-web.sweet-poetry-73fa.workers.dev'
const postTo = (site, body, headers = {}) => new Request(`${site}/api/event`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: site, 'User-Agent': 'test-agent', ...headers },
  body: JSON.stringify(body),
})

test('on a preview, the test event code routes events to Test events', async () => {
  process.env.META_TEST_EVENT_CODE = 'TEST123'
  await relay(postTo(PREVIEW, event({ event_source_url: `${PREVIEW}/growth` })), {})
  assert.equal(calls[0].body.test_event_code, 'TEST123')
})

test('on a preview, a request can bring its own test event code', async () => {
  await relay(postTo(PREVIEW, event({ event_source_url: `${PREVIEW}/growth` }), { 'X-Argo-Test-Event-Code': 'TEST98765' }), {})
  assert.equal(calls[0].body.test_event_code, 'TEST98765')
  await relay(postTo(PREVIEW, event({ event_source_url: `${PREVIEW}/growth` }), { 'X-Argo-Test-Event-Code': 'no spaces; or quotes"' }), {})
  assert.equal(calls[1].body.test_event_code, undefined, 'only a plain code')
})

test('production never sends to Test events, even with the variable or the header set', async () => {
  // Previews share production's variables: a code left over from a preview
  // test must not send every live Lead to Test events.
  process.env.META_TEST_EVENT_CODE = 'TEST123'
  await relay(post(event(), { 'X-Argo-Test-Event-Code': 'TEST98765' }), {})
  assert.equal(calls[0].body.test_event_code, undefined)
  await relay(postTo('https://groupargous.com', event({ event_source_url: 'https://groupargous.com/growth' })), {})
  assert.equal(calls[1].body.test_event_code, undefined, 'the bare domain too')
})

test('every send is logged with the event_id, the status and Meta\'s trace, and nothing personal', async () => {
  const lines = []
  const realLog = console.log
  const realWarn = console.warn
  console.log = (line) => lines.push(line)
  console.warn = (line) => lines.push(line)
  try {
    reply = () => new Response('{"events_received":1,"fbtrace_id":"AbC123"}', { status: 200 })
    await relay(post(event()), {})
    reply = () => new Response('{"error":{"message":"Error validating access token: Session has expired","type":"OAuthException","code":190,"error_subcode":463,"fbtrace_id":"XyZ789"}}', { status: 400 })
    assert.equal((await relay(post(event()), {})).status, 502)
  } finally {
    console.log = realLog
    console.warn = realWarn
  }
  assert.equal(lines[0], '[meta] Contact event_id=6f1c2a3b-0000-4000-8000-000000000001 live: sent, Meta said 200 events_received=1 fbtrace_id=AbC123')
  assert.equal(lines[1], '[meta] Contact event_id=6f1c2a3b-0000-4000-8000-000000000001 live: refused, Meta said 400 code=190 subcode=463 type=OAuthException message="Error validating access token: Session has expired" fbtrace_id=XyZ789')
  assert.ok(!lines.join('\n').includes('test-token'), 'never the token')
})

test('without the Pixel or the token it contacts nobody', async () => {
  delete process.env.META_CAPI_TOKEN
  assert.equal((await relay(post(event()), {})).status, 204)
  assert.equal(calls.length, 0)
})

test('it refuses other sites, other events, odd ids and pages from elsewhere', async () => {
  assert.equal((await relay(post(event(), { Origin: 'https://evil.example' }), {})).status, 403)
  assert.equal((await relay(post(event({ event_name: 'Purchase' })), {})).status, 400)
  // The Lead's server half comes from /api/lead only, so it is never counted twice.
  assert.equal((await relay(post(event({ event_name: 'Lead' })), {})).status, 400)
  assert.equal((await relay(post(event({ event_id: 'x' })), {})).status, 400)
  assert.equal((await relay(post(event({ event_source_url: 'https://evil.example/growth' })), {})).status, 400)
  assert.equal((await relay(post('not json'), {})).status, 400)
  assert.equal((await relay(post(event({ custom_data: { note: 'x'.repeat(5000) } })), {})).status, 413)
  assert.equal((await relay(new Request(`${SITE}/api/event`), {})).status, 405)
  assert.equal(calls.length, 0)
})

test('custom data stays flat and small', async () => {
  await relay(post(event({ custom_data: { content_category: 'growth', nested: { a: 1 }, 'Bad Key': 'x', value: 3 } })), {})
  assert.deepEqual(calls[0].body.data[0].custom_data, { content_category: 'growth', value: 3 })
})

test('a Meta error or an unreachable Meta is 502, and the page never waits on it', async () => {
  reply = () => new Response('{"error":{}}', { status: 400 })
  assert.equal((await relay(post(event()), {})).status, 502)
  globalThis.fetch = async () => { throw new TypeError('fetch failed') }
  assert.equal((await relay(post(event()), {})).status, 502)
})

test('previews say whether Meta is set up and took the event; production says nothing', async () => {
  const onPreview = () => relay(postTo(PREVIEW, event({ event_source_url: `${PREVIEW}/growth` }), { 'X-Argo-Test-Event-Code': 'TEST98765' }), {})
  assert.equal((await onPreview()).headers.get('X-Argo-Meta'), 'sent')
  reply = () => new Response('{"error":{"code":190}}', { status: 400 })
  assert.equal((await onPreview()).headers.get('X-Argo-Meta'), 'refused')
  delete process.env.META_CAPI_TOKEN
  assert.equal((await onPreview()).headers.get('X-Argo-Meta'), 'off')
  assert.equal((await relay(post(event()), {})).headers.get('X-Argo-Meta'), null)
})
