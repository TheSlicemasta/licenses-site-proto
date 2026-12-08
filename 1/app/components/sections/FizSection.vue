<script setup lang="ts">
// Блок 15 — fiz
const { t } = useI18n()
</script>

<template>
  <section class="section section-alt" id="fiz">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('fiz.eyebrow') }}</span>
        <h2 class="section-title">{{ t('fiz.title') }}</h2>
      </div>
      <div class="prose">
        <p>{{ t('fiz.text1') }}</p>
        <p>{{ t('fiz.text2') }}</p>
      </div>
    </div>
  </section>
</template>
