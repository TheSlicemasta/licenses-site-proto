<script setup lang="ts">
// Блок 8 — tax
const { t } = useI18n()
</script>

<template>
  <section class="section" id="tax">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('tax.eyebrow') }}</span>
        <h2 class="section-title">{{ t('tax.title') }}</h2>
      </div>
      <ul class="check-list">
        <li>{{ t('tax.i1') }}</li>
        <li>{{ t('tax.i2') }}</li>
        <li>{{ t('tax.i3') }}</li>
        <li>{{ t('tax.i4') }}</li>
      </ul>
      <p class="lead-text">{{ t('tax.text') }}</p>
    </div>
  </section>
</template>
