<script setup lang="ts">
const { t } = useI18n()

const items = Array.from({ length: 7 }, (_, i) => i + 1)
const open = ref<boolean[]>(Array(items.length).fill(false))

function toggle(index: number) {
  open.value[index] = !open.value[index]
}
</script>

<template>
  <section class="section section-alt" id="faq">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('faq.eyebrow') }}</span>
        <h2 class="section-title">{{ t('faq.title') }}</h2>
      </div>

      <div class="faq" id="faq-list">
        <div
          v-for="n in items"
          :key="n"
          class="faq-item"
          :class="{ 'is-open': open[n - 1] }"
        >
          <h3 class="faq-heading">
            <button
              type="button"
              class="faq-question"
              :aria-expanded="open[n - 1]"
              :aria-controls="'faq-panel-' + n"
              @click="toggle(n - 1)"
            >
              <span>{{ t('faq.q' + n) }}</span>
              <svg class="faq-icon" aria-hidden="true"><use href="#icon-plus" /></svg>
            </button>
          </h3>
          <div :id="'faq-panel-' + n" class="faq-panel">
            <p>{{ t('faq.a' + n) }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
