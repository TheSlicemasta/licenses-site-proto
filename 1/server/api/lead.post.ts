const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type LeadBody = {
  name?: string
  email?: string
  messenger?: string
  site?: string
  activity?: string
  package?: string
  message?: string
  lang?: string
}

// Простое ограничение частоты: 5 заявок с одного IP за 10 минут
const WINDOW_MS = 10 * 60 * 1000
const LIMIT = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > LIMIT
}

function field(body: LeadBody, key: keyof LeadBody, max = 500): string {
  const value = String(body[key] ?? '').trim()
  return value.slice(0, max)
}

function buildMailto(to: string, body: LeadBody): string {
  const lang = body.lang === 'en' ? 'en' : 'ru'
  const subject =
    (lang === 'en' ? 'Consultation request — ' : 'Заявка на консультацию — ') + field(body, 'name', 120)

  const lines = [
    'Name: ' + field(body, 'name', 120),
    'Email: ' + field(body, 'email', 160),
    'Telegram/WhatsApp: ' + (field(body, 'messenger', 120) || '—'),
    'Company website: ' + (field(body, 'site', 200) || '—'),
    'Activity type: ' + (field(body, 'activity', 80) || '—'),
    'Package: ' + (field(body, 'package', 80) || '—'),
    '',
    field(body, 'message', 3000) || '—'
  ]

  return (
    'mailto:' +
    to +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(lines.join('\n'))
  )
}

export default defineEventHandler(async (event) => {
  const ip =
    getRequestHeader(event, 'x-forwarded-for')?.split(',')[0]?.trim() ||
    getRequestIP(event, { xForwardedFor: true }) ||
    'unknown'

  if (rateLimited(ip)) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests'
    })
  }

  const body = await readBody<LeadBody>(event)
  if (!body || typeof body !== 'object') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid payload' })
  }

  const name = field(body, 'name', 120)
  const email = field(body, 'email', 160)

  if (!name) {
    throw createError({ statusCode: 422, statusMessage: 'Name is required' })
  }
  if (!EMAIL_RE.test(email)) {
    throw createError({ statusCode: 422, statusMessage: 'Email is invalid' })
  }

  const config = useRuntimeConfig()
  const lead = {
    name,
    email,
    messenger: field(body, 'messenger', 120),
    site: field(body, 'site', 200),
    activity: field(body, 'activity', 80),
    package: field(body, 'package', 80),
    message: field(body, 'message', 3000),
    lang: body.lang === 'en' ? 'en' : 'ru',
    receivedAt: new Date().toISOString(),
    ip
  }

  // Если задан вебхук (Formspree, свой API, CRM) — пересылаем заявку туда
  if (config.leadWebhookUrl) {
    try {
      await $fetch(config.leadWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: lead,
        timeout: 10_000
      })
      return { mode: 'webhook' as const }
    } catch (error) {
      console.error('[lead] webhook failed:', error)
      throw createError({ statusCode: 502, statusMessage: 'Lead delivery failed' })
    }
  }

  // Иначе — отдаём готовое письмо, клиент откроет почтовый клиент
  return {
    mode: 'mailto' as const,
    mailto: buildMailto(config.contactEmail, body)
  }
})
