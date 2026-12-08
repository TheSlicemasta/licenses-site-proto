<script setup lang="ts">
const { t, lang, setLang } = useI18n()
const { theme, toggleTheme } = useTheme()

const menuOpen = ref(false)
const activeId = ref('')

const navItems = [
  { id: 'licenses', key: 'nav.licenses' },
  { id: 'services', key: 'nav.services' },
  { id: 'packages', key: 'nav.packages' },
  { id: 'faq', key: 'nav.faq' },
  { id: 'choose', key: 'nav.choose' }
] as const

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !menuOpen.value) return
  menuOpen.value = false
  document.getElementById('burger')?.focus()
}

function onDocumentClick(event: MouseEvent) {
  if (!menuOpen.value) return
  const target = event.target as Node | null
  const nav = document.getElementById('site-nav')
  const burger = document.getElementById('burger')
  if (!target || !nav || !burger) return
  if (nav.contains(target) || burger.contains(target)) return
  menuOpen.value = false
}

let observer: IntersectionObserver | null = null
let desktop: MediaQueryList | null = null

function onDesktopChange(event: MediaQueryListEvent) {
  if (event.matches) menuOpen.value = false
}

onMounted(() => {
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          activeId.value = entry.target.id
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    for (const item of navItems) {
      const section = document.getElementById(item.id)
      if (section) observer.observe(section)
    }
  }

  document.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onDocumentClick)

  desktop = window.matchMedia('(min-width: 961px)')
  desktop.addEventListener('change', onDesktopChange)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onDocumentClick)
  desktop?.removeEventListener('change', onDesktopChange)
})
</script>

<template>
  <header class="site-header" id="top">
    <div class="container header-inner">
      <a class="logo" href="#top" :aria-label="t('aria.logo')">
        <svg class="logo-mark" aria-hidden="true"><use href="#icon-logo" /></svg>
        <span class="logo-text">Crypto<strong>Licence</strong></span>
      </a>

      <nav id="site-nav" class="nav" :class="{ 'is-open': menuOpen }" :aria-label="t('aria.nav')">
        <ul class="nav-list">
          <li v-for="item in navItems" :key="item.id">
            <a
              class="nav-link"
              :class="{ 'is-active': activeId === item.id }"
              :href="'#' + item.id"
              @click="closeMenu"
            >{{ t(item.key) }}</a>
          </li>
        </ul>
        <a class="btn btn-primary nav-cta" href="#contact" @click="closeMenu">{{ t('nav.cta') }}</a>
      </nav>

      <div class="header-actions">
        <div class="lang-switch" role="group" :aria-label="t('aria.lang')">
          <button
            type="button"
            class="lang-btn"
            :aria-pressed="lang === 'ru'"
            @click="setLang('ru')"
          >RU</button>
          <button
            type="button"
            class="lang-btn"
            :aria-pressed="lang === 'en'"
            @click="setLang('en')"
          >EN</button>
        </div>

        <button
          type="button"
          class="icon-btn theme-toggle"
          :aria-label="t('aria.theme')"
          :aria-pressed="theme === 'dark'"
          @click="toggleTheme"
        >
          <svg class="icon-sun" aria-hidden="true"><use href="#icon-sun" /></svg>
          <svg class="icon-moon" aria-hidden="true"><use href="#icon-moon" /></svg>
        </button>

        <a class="btn btn-primary btn-sm header-cta" href="#contact">{{ t('nav.ctaShort') }}</a>

        <button
          id="burger"
          type="button"
          class="burger"
          :aria-expanded="menuOpen"
          aria-controls="site-nav"
          :aria-label="t('aria.menu')"
          @click="menuOpen = !menuOpen"
        >
          <span /><span /><span />
        </button>
      </div>
    </div>
  </header>
</template>
