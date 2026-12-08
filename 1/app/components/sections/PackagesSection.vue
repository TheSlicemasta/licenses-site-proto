<script setup lang="ts">
// Блок 6 — packages
const { t } = useI18n()
</script>

<template>
  <section class="section" id="packages">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('pkg.eyebrow') }}</span>
        <h2 class="section-title">{{ t('pkg.title') }}</h2>
        <p class="section-text">{{ t('pkg.text') }}</p>
      </div>

      <div class="packages">
        <article class="price-card">
          <span class="price-tag">{{ t('pkg.tag') }}</span>
          <h3 class="price-name">{{ t('pkg1.name') }}</h3>
          <p class="price-value">{{ t('pkg1.price') }}</p>
          <ul class="price-list">
            <li>{{ t('pkg1.i1') }}</li>
            <li><strong>{{ t('pkg1.i2') }}</strong></li>
            <li>{{ t('pkg1.i3') }}</li>
            <li>{{ t('pkg1.i4') }}</li>
          </ul>
          <a class="btn btn-ghost btn-block" href="#contact">{{ t('pkg.cta') }}</a>
        </article>

        <article class="price-card price-card--featured">
          <span class="price-tag price-tag--accent">{{ t('pkg.popular') }}</span>
          <h3 class="price-name">{{ t('pkg2.name') }}</h3>
          <p class="price-value">{{ t('pkg2.price') }}</p>
          <ul class="price-list">
            <li>{{ t('pkg2.i1') }}</li>
            <li><strong>{{ t('pkg2.i2') }}</strong></li>
            <li>{{ t('pkg2.i3') }}</li>
            <li>{{ t('pkg2.i4') }}</li>
          </ul>
          <a class="btn btn-primary btn-block" href="#contact">{{ t('pkg.cta') }}</a>
        </article>

        <article class="price-card">
          <span class="price-tag">{{ t('pkg.tag') }}</span>
          <h3 class="price-name">{{ t('pkg3.name') }}</h3>
          <p class="price-value">{{ t('pkg3.price') }}</p>
          <ul class="price-list">
            <li>{{ t('pkg3.i1') }}</li>
            <li><strong>{{ t('pkg3.i2') }}</strong></li>
            <li>{{ t('pkg3.i3') }}</li>
            <li>{{ t('pkg3.i4') }}</li>
          </ul>
          <a class="btn btn-ghost btn-block" href="#contact">{{ t('pkg.cta') }}</a>
        </article>

        <article class="price-card">
          <span class="price-tag">{{ t('pkg.tag') }}</span>
          <h3 class="price-name">{{ t('pkg4.name') }}</h3>
          <p class="price-value">{{ t('pkg4.price') }}</p>
          <ul class="price-list">
            <li>{{ t('pkg4.i1') }}</li>
            <li><strong>{{ t('pkg4.i2') }}</strong></li>
            <li>{{ t('pkg4.i3') }}</li>
            <li>{{ t('pkg4.i4') }}</li>
          </ul>
          <a class="btn btn-ghost btn-block" href="#contact">{{ t('pkg.cta') }}</a>
        </article>

        <article class="price-card">
          <span class="price-tag">{{ t('pkg.tag') }}</span>
          <h3 class="price-name">{{ t('pkg5.name') }}</h3>
          <p class="price-value">{{ t('pkg5.price') }}</p>
          <ul class="price-list">
            <li>{{ t('pkg5.i1') }}</li>
            <li><strong>{{ t('pkg5.i2') }}</strong></li>
            <li>{{ t('pkg5.i3') }}</li>
            <li>{{ t('pkg5.i4') }}</li>
          </ul>
          <a class="btn btn-ghost btn-block" href="#contact">{{ t('pkg.cta') }}</a>
        </article>
      </div>
    </div>
  </section>
</template>
