<script setup lang="ts">
// Блок 14 — details
const { t } = useI18n()
</script>

<template>
  <section class="section" id="details">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('det.eyebrow') }}</span>
        <h2 class="section-title">{{ t('det.title') }}</h2>
      </div>
      <div class="prose">
        <p>{{ t('det.text1') }}</p>
        <p>{{ t('det.text2') }}</p>
        <p>{{ t('det.text3') }}</p>
      </div>
    </div>
  </section>
</template>
