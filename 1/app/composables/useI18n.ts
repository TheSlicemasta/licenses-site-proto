import ru from '~/i18n/ru.json'
import en from '~/i18n/en.json'

export type Lang = 'ru' | 'en'

export const dictionaries: Record<Lang, Record<string, string>> = { ru, en }
export const languages: Lang[] = ['ru', 'en']

/**
 * Тексты и переключение языка.
 *
 * Язык живёт в cookie `cl-lang`, поэтому SSR сразу отдаёт нужный язык:
 * поисковик и пользователь видят готовый HTML, а не пустую разметку.
 * Если cookie нет — смотрим Accept-Language на сервере и navigator.language
 * на клиенте.
 */
export const useI18n = () => {
  const cookie = useCookie<Lang | null>('cl-lang', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/'
  })

  const lang = useState<Lang>('lang', () => {
    if (cookie.value === 'ru' || cookie.value === 'en') return cookie.value

    if (import.meta.server) {
      const header = useRequestHeaders(['accept-language'])['accept-language'] || ''
      return header.trim().toLowerCase().startsWith('en') ? 'en' : 'ru'
    }

    const nav = (navigator.language || 'ru').toLowerCase()
    return nav.startsWith('en') ? 'en' : 'ru'
  })

  const setLang = (next: Lang) => {
    if (next !== 'ru' && next !== 'en') return
    lang.value = next
    cookie.value = next
  }

  /** Перевод по ключу. Если ключа нет — вернётся русский вариант, затем сам ключ. */
  const t = (key: string, fallback?: string): string => {
    const current = dictionaries[lang.value]?.[key]
    if (current !== undefined) return current
    const base = dictionaries.ru[key]
    if (base !== undefined) return base
    return fallback ?? key
  }

  return { lang, setLang, t }
}
