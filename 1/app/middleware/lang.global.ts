export default defineNuxtRouteMiddleware((to) => {
  // Ссылки вида /?lang=en (hreflang, внешние ссылки) сразу переключают язык
  const query = to.query.lang
  if (query !== 'ru' && query !== 'en') return

  const cookie = useCookie<'ru' | 'en'>('cl-lang', {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/'
  })
  cookie.value = query
  useState<'ru' | 'en'>('lang').value = query
})
