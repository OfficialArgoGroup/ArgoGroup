// Meta Conversions API, shared by the two functions that talk to it:
//   server/meta-capi.js  /api/event  browser events (PageView, ViewContent…)
//   server/lead.js       /api/lead   the Lead, once the CRM has taken it
//
// Environment (Cloudflare secrets; never in the code: this repo is public):
//   META_PIXEL_ID          the Pixel the events go to
//   META_CAPI_TOKEN        Conversions API access token from Events Manager
//   META_TEST_EVENT_CODE   optional: sends to Events Manager → Test events
//                          instead of live data. Previews only: the Worker's
//                          previews share production's variables, so it is
//                          ignored on groupargous.com (see testEventCode).
// On a preview, a request may also carry its own code in the
// X-Argo-Test-Event-Code header, to check the token without touching live data.
//
// Every send is logged: event name, event_id (a random id, not personal),
// Meta's HTTP status, events_received or Meta's error code and message, and
// fbtrace_id (what Meta support asks for). Nothing personal: no email, phone,
// name or IP.

import { createHash } from 'node:crypto'

export const GRAPH_VERSION = 'v21.0'
const TIMEOUT_MS = 5_000

export const metaConfigured = () => Boolean(process.env.META_PIXEL_ID && process.env.META_CAPI_TOKEN)

export const host = (url) => {
  try {
    return new URL(url).host
  } catch {
    return null
  }
}

/** The live site: never Test events, whatever the variables say. */
export const isProduction = (url) => /^(www\.)?groupargous\.com$/.test(host(url) ?? '')

const TEST_CODE = /^[A-Za-z0-9]{4,40}$/

/**
 * The Test events code for a request, or undefined for live data: never on
 * groupargous.com; on a preview, the request's X-Argo-Test-Event-Code
 * header or META_TEST_EVENT_CODE.
 */
export function testEventCode(request) {
  if (!request || isProduction(request.url)) return undefined
  const code = request.headers.get('x-argo-test-event-code') || process.env.META_TEST_EVENT_CODE
  return code && TEST_CODE.test(code) ? code : undefined
}

export const shortText = (value) => (typeof value === 'string' && value !== '' && value.length <= 500 ? value : undefined)

/** Meta's format for personal data: SHA-256, lowercase hex, of the normalised value. */
export const sha256 = (value) => createHash('sha256').update(value, 'utf8').digest('hex')

/** Meta's answer, reduced to what is safe and useful in a log line. */
function describe(status, answer) {
  const parts = [`${status}`]
  if (answer?.events_received !== undefined) parts.push(`events_received=${answer.events_received}`)
  const error = answer?.error
  if (error) {
    parts.push(`code=${error.code ?? '?'}`)
    if (error.error_subcode) parts.push(`subcode=${error.error_subcode}`)
    if (error.type) parts.push(`type=${error.type}`)
    if (error.message) parts.push(`message="${String(error.message).slice(0, 200)}"`)
    if (error.error_user_msg) parts.push(`detail="${String(error.error_user_msg).slice(0, 200)}"`)
  }
  const trace = answer?.fbtrace_id ?? error?.fbtrace_id
  if (trace) parts.push(`fbtrace_id=${trace}`)
  return parts.join(' ')
}

/**
 * Sends one event to Meta. Resolves to true when Meta took it, false when it
 * refused or could not be reached; never throws, so a caller can fire and forget.
 * `request`: the visitor's request, which decides live data or Test events.
 */
export async function postToMeta(event, request) {
  const body = {
    data: [event],
    // In the body, not the URL, so it never shows up in request logs.
    access_token: process.env.META_CAPI_TOKEN,
  }
  const testCode = testEventCode(request)
  if (testCode) body.test_event_code = testCode
  const label = `${event.event_name} event_id=${event.event_id} ${testCode ? `TEST ${testCode}` : 'live'}`

  try {
    const response = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${process.env.META_PIXEL_ID}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    let answer = null
    try {
      answer = JSON.parse(await response.text())
    } catch {
      // Not JSON: the status says enough.
    }
    if (response.ok) console.log(`[meta] ${label}: sent, Meta said ${describe(response.status, answer)}`)
    else console.warn(`[meta] ${label}: refused, Meta said ${describe(response.status, answer)}`)
    return response.ok
  } catch (error) {
    console.warn(`[meta] ${label}: could not reach Meta: ${error?.name ?? 'error'}`)
    return false
  }
}
