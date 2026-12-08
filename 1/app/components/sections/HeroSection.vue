<script setup lang="ts">
// Блок 1 — hero
const { t } = useI18n()
</script>

<template>
  <section class="hero" id="hero">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="container hero-inner">
      <span class="badge">{{ t('hero.badge') }}</span>
      <h1 class="hero-title">{{ t('hero.title') }}</h1>
      <p class="hero-lead">{{ t('hero.lead') }}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="#contact">{{ t('hero.cta1') }}</a>
        <a class="btn btn-ghost btn-lg" href="#packages">{{ t('hero.cta2') }}</a>
      </div>
      <dl class="hero-stats">
        <div class="stat">
          <dt class="stat-value">{{ t('hero.s1v') }}</dt>
          <dd class="stat-label">{{ t('hero.s1l') }}</dd>
        </div>
        <div class="stat">
          <dt class="stat-value">{{ t('hero.s2v') }}</dt>
          <dd class="stat-label">{{ t('hero.s2l') }}</dd>
        </div>
        <div class="stat">
          <dt class="stat-value">{{ t('hero.s3v') }}</dt>
          <dd class="stat-label">{{ t('hero.s3l') }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
