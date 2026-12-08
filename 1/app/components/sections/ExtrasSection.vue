<script setup lang="ts">
// Блок 7 — extras
const { t } = useI18n()
</script>

<template>
  <section class="section section-alt" id="extras">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('ext.eyebrow') }}</span>
        <h2 class="section-title">{{ t('ext.title') }}</h2>
      </div>
      <ul class="check-list check-list--grid">
        <li>{{ t('ext.i1') }}</li>
        <li>{{ t('ext.i2') }}</li>
        <li>{{ t('ext.i3') }}</li>
        <li>{{ t('ext.i4') }}</li>
        <li>{{ t('ext.i5') }}</li>
        <li>{{ t('ext.i6') }}</li>
      </ul>

      <p class="note">{{ t('ext.note') }}</p>

      <div class="table-wrap">
        <table class="table table--compact">
          <thead>
            <tr>
              <th scope="col">{{ t('ext.th1') }}</th>
              <th scope="col">{{ t('ext.th2') }}</th>
              <th scope="col">{{ t('ext.th3') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{{ t('ext.r1a') }}</th>
              <td>{{ t('ext.r1b') }}</td>
              <td>{{ t('ext.r1c') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('ext.r2a') }}</th>
              <td>{{ t('ext.r2b') }}</td>
              <td>{{ t('ext.r2c') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('ext.r3a') }}</th>
              <td>{{ t('ext.r3b') }}</td>
              <td>{{ t('ext.r3c') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
