<script setup lang="ts">
// Блок 3 — audience
const { t } = useI18n()
</script>

<template>
  <section class="section section-alt" id="audience">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('aud.eyebrow') }}</span>
        <h2 class="section-title">{{ t('aud.title') }}</h2>
      </div>
      <ul class="check-list">
        <li>{{ t('aud.i1') }}</li>
        <li>{{ t('aud.i2') }}</li>
        <li>{{ t('aud.i3') }}</li>
        <li>{{ t('aud.i4') }}</li>
        <li>{{ t('aud.i5') }}</li>
        <li>{{ t('aud.i6') }}</li>
      </ul>
    </div>
  </section>
</template>
