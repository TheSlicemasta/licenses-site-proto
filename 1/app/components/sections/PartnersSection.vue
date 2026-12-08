<script setup lang="ts">
// Блок 10 — partners
const { t } = useI18n()
</script>

<template>
  <section class="section" id="partners">
    <div class="container">
      <div class="partner-card">
        <div>
          <span class="eyebrow">{{ t('part.eyebrow') }}</span>
          <h2 class="section-title">{{ t('part.title') }}</h2>
          <p class="lead-text">{{ t('part.text') }}</p>
          <p class="note">{{ t('part.note') }}</p>
        </div>
        <a class="btn btn-primary btn-lg" href="#contact">{{ t('part.cta') }}</a>
      </div>
    </div>
  </section>
</template>
