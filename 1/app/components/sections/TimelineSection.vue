<script setup lang="ts">
// Блок 9 — timeline
const { t } = useI18n()
</script>

<template>
  <section class="section section-alt" id="timeline">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('time.eyebrow') }}</span>
        <h2 class="section-title">{{ t('time.title') }}</h2>
      </div>
      <p class="lead-text">{{ t('time.text') }}</p>
    </div>
  </section>
</template>
