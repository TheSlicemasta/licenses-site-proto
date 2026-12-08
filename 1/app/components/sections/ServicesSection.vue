<script setup lang="ts">
// Блок 4 — services
const { t } = useI18n()
</script>

<template>
  <section class="section" id="services">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('srv.eyebrow') }}</span>
        <h2 class="section-title">{{ t('srv.title') }}</h2>
        <p class="section-text">{{ t('srv.text') }}</p>
      </div>
      <ul class="check-list check-list--grid">
        <li>{{ t('srv.i1') }}</li>
        <li>{{ t('srv.i2') }}</li>
        <li>{{ t('srv.i3') }}</li>
        <li>{{ t('srv.i4') }}</li>
        <li>{{ t('srv.i5') }}</li>
        <li>{{ t('srv.i6') }}</li>
        <li>{{ t('srv.i7') }}</li>
        <li>{{ t('srv.i8') }}</li>
      </ul>
    </div>
  </section>
</template>
