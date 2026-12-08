import type { Theme } from '~/composables/useTheme'

/**
 * Клиентская синхронизация темы.
 *
 * Inline-скрипт в <head> уже выставил data-theme до первой отрисовки.
 * Здесь переносим это значение в состояние Vue, чтобы переключатель
 * показывал правду, и следим за системной темой, пока пользователь
 * не выбрал свою.
 */
export default defineNuxtPlugin(() => {
  const { theme } = useTheme()
  const cookie = useCookie<Theme | null>('cl-theme')

  const fromDom = document.documentElement.getAttribute('data-theme')
  if (fromDom === 'light' || fromDom === 'dark') theme.value = fromDom

  const media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener('change', (event) => {
    if (cookie.value === 'light' || cookie.value === 'dark') return
    theme.value = event.matches ? 'dark' : 'light'
  })
})
