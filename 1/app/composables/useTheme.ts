export type Theme = 'light' | 'dark'

/**
 * Тема оформления.
 *
 * Значение хранится в cookie `cl-theme`, поэтому сервер сразу отдаёт
 * правильный `data-theme` — без мигания белым при загрузке.
 * Если cookie нет, тему выбирает inline-скрипт в <head> (системная настройка).
 */
export const useTheme = () => {
  const cookie = useCookie<Theme | null>('cl-theme', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/'
  })

  const theme = useState<Theme>('theme', () => (cookie.value === 'dark' ? 'dark' : 'light'))

  const setTheme = (next: Theme) => {
    if (next !== 'light' && next !== 'dark') return
    theme.value = next
    cookie.value = next
  }

  const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')

  return { theme, setTheme, toggleTheme }
}
