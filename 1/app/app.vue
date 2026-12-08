<script setup lang="ts">
const { lang } = useI18n()
const { theme } = useTheme()

// SSR отдаёт lang и data-theme сразу — без мигания и без «пустого» HTML.
useHead(() => ({
  htmlAttrs: {
    lang: lang.value,
    'data-theme': theme.value
  },
  meta: [{ name: 'theme-color', content: theme.value === 'dark' ? '#07080e' : '#ffffff' }]
}))

// Тема для первого кадра: cookie → localStorage → системная настройка.
useHead({
  script: [
    {
      tagPosition: 'head',
      innerHTML:
        "(function(){try{var m=document.cookie.match(/(?:^|; )cl-theme=(light|dark)/);" +
        "var t=m?m[1]:localStorage.getItem('cl-theme');" +
        "if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}" +
        "document.documentElement.setAttribute('data-theme',t);}catch(e){}})()"
    }
  ]
})
</script>

<template>
  <div class="app">
    <IconSprite />
    <SiteHeader />
    <main>
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
