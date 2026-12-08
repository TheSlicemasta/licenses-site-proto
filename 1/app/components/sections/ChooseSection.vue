<script setup lang="ts">
// Блок 16 — choose
const { t } = useI18n()
</script>

<template>
  <section class="section" id="choose">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('ch.eyebrow') }}</span>
        <h2 class="section-title">{{ t('ch.title') }}</h2>
      </div>
      <div class="choose-grid">
        <article class="choose-card">
          <h3 class="choose-title">{{ t('ch.aTitle') }}</h3>
          <p class="choose-text">{{ t('ch.aText') }}</p>
        </article>
        <article class="choose-card">
          <h3 class="choose-title">{{ t('ch.bTitle') }}</h3>
          <p class="choose-text">{{ t('ch.bText') }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
