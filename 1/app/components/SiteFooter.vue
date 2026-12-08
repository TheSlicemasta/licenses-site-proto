<script setup lang="ts">
const { t, lang, setLang } = useI18n()
const { theme, toggleTheme } = useTheme()

const navItems = [
  { id: 'licenses', key: 'nav.licenses' },
  { id: 'services', key: 'nav.services' },
  { id: 'packages', key: 'nav.packages' },
  { id: 'faq', key: 'nav.faq' },
  { id: 'choose', key: 'nav.choose' }
] as const

// Год подставляем сами, чтобы не править переводы каждый январь
const rights = computed(() => {
  const year = String(new Date().getFullYear())
  return t('foot.rights').replace(/\d{4}/, year)
})
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <a class="logo" href="#top" :aria-label="t('aria.logo')">
          <svg class="logo-mark" aria-hidden="true"><use href="#icon-logo" /></svg>
          <span class="logo-text">Crypto<strong>Licence</strong></span>
        </a>
        <p class="footer-about">{{ t('foot.about') }}</p>
      </div>

      <nav class="footer-nav" :aria-label="t('aria.footerNav')">
        <h2 class="footer-title">{{ t('foot.nav') }}</h2>
        <ul>
          <li v-for="item in navItems" :key="item.id">
            <a :href="'#' + item.id">{{ t(item.key) }}</a>
          </li>
        </ul>
      </nav>

      <div class="footer-contacts">
        <h2 class="footer-title">{{ t('foot.contacts') }}</h2>
        <ul>
          <li>
            <svg class="contact-icon" aria-hidden="true"><use href="#icon-phone" /></svg>
            <a href="tel:+77000000000">+7 700 000 00 00</a>
          </li>
          <li>
            <svg class="contact-icon" aria-hidden="true"><use href="#icon-mail" /></svg>
            <a href="mailto:hello@cryptolicence.kz">hello@cryptolicence.kz</a>
          </li>
        </ul>
      </div>

      <div class="footer-controls">
        <div class="lang-switch" role="group" :aria-label="t('aria.lang')">
          <button type="button" class="lang-btn" :aria-pressed="lang === 'ru'" @click="setLang('ru')">RU</button>
          <button type="button" class="lang-btn" :aria-pressed="lang === 'en'" @click="setLang('en')">EN</button>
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
      </div>
    </div>

    <div class="container footer-bottom">
      <p class="copyright">{{ rights }}</p>
      <p class="disclaimer">{{ t('foot.disclaimer') }}</p>
    </div>
  </footer>
</template>
