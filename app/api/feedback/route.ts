import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const MAX_MESSAGE_LENGTH = 2000
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000

// Best-effort abuse guard. This lives in memory, so it is per server instance
// and resets on cold starts; it only stops casual spamming.
const hits = new Map<string, number[]>()

function rateLimited(key: string): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)
  return false
}

type Rating = 'up' | 'down' | null

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
  const data = body as Record<string, unknown>

  // Honeypot: real users never see or fill this field.
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const rating: Rating = data.rating === 'up' || data.rating === 'down' ? data.rating : null
  const message =
    typeof data.message === 'string' ? data.message.trim().slice(0, MAX_MESSAGE_LENGTH) : ''
  const page = typeof data.page === 'string' ? data.page.slice(0, 200) : 'unknown'

  if (!rating && !message) {
    return NextResponse.json({ error: 'Pick a rating or write a message' }, { status: 400 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many submissions, try again later' }, { status: 429 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.FEEDBACK_TO_EMAIL
  const from = process.env.FEEDBACK_FROM || 'PomoTime <onboarding@resend.dev>'
  if (!apiKey || !to) {
    console.error('Feedback: RESEND_API_KEY or FEEDBACK_TO_EMAIL is not set')
    return NextResponse.json({ error: 'Feedback is unavailable right now' }, { status: 500 })
  }

  const label = rating === 'up' ? '👍' : rating === 'down' ? '👎' : '💬'
  const text = [
    `Rating: ${rating === 'up' ? 'Thumbs up' : rating === 'down' ? 'Thumbs down' : 'None'}`,
    `Page: ${page}`,
    `Time: ${new Date().toISOString()}`,
    '',
    message || '(no message)',
  ].join('\n')

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `PomoTime feedback ${label}`,
        text,
      }),
    })
    if (!res.ok) {
      console.error('Feedback: Resend returned', res.status, await res.text())
      return NextResponse.json({ error: 'Could not send feedback' }, { status: 502 })
    }
  } catch (err) {
    console.error('Feedback: request to Resend failed', err)
    return NextResponse.json({ error: 'Could not send feedback' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
