<script setup lang="ts">
// Блок 5 — fintech
const { t } = useI18n()
</script>

<template>
  <section class="section section-alt" id="fintech">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('fin.eyebrow') }}</span>
        <h2 class="section-title">{{ t('fin.title') }}</h2>
        <p class="section-text">{{ t('fin.text') }}</p>
      </div>
      <ul class="check-list check-list--grid">
        <li>{{ t('fin.i1') }}</li>
        <li>{{ t('fin.i2') }}</li>
        <li>{{ t('fin.i3') }}</li>
        <li>{{ t('fin.i4') }}</li>
        <li>{{ t('fin.i5') }}</li>
        <li>{{ t('fin.i6') }}</li>
        <li>{{ t('fin.i7') }}</li>
        <li>{{ t('fin.i8') }}</li>
        <li>{{ t('fin.i9') }}</li>
      </ul>
    </div>
  </section>
</template>
