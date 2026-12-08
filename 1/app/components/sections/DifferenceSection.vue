<script setup lang="ts">
// Блок 12 — difference
const { t } = useI18n()
</script>

<template>
  <section class="section" id="difference">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('diff.eyebrow') }}</span>
        <h2 class="section-title">{{ t('diff.title') }}</h2>
      </div>

      <div class="qa">
        <div class="qa-item">
          <p class="qa-q">{{ t('diff.q1') }}</p>
          <p class="qa-a">{{ t('diff.a1') }}</p>
        </div>
        <div class="qa-item">
          <p class="qa-q">{{ t('diff.q2') }}</p>
          <p class="qa-a">{{ t('diff.a2') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
