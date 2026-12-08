<script setup lang="ts">
// Блок 2 — licenses
const { t } = useI18n()
</script>

<template>
  <section class="section" id="licenses">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('lic.eyebrow') }}</span>
        <h2 class="section-title">{{ t('lic.title') }}</h2>
        <p class="section-text">{{ t('lic.text') }}</p>
      </div>

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">{{ t('lic.th0') }}</th>
              <th scope="col">{{ t('lic.th1') }}</th>
              <th scope="col">{{ t('lic.th2') }}</th>
              <th scope="col">{{ t('lic.th3') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{{ t('lic.r1p') }}</th>
              <td>{{ t('lic.r1a') }}</td>
              <td>{{ t('lic.r1b') }}</td>
              <td>{{ t('lic.r1c') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('lic.r2p') }}</th>
              <td>{{ t('lic.r2a') }}</td>
              <td>{{ t('lic.r2b') }}</td>
              <td>{{ t('lic.r2c') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('lic.r3p') }}</th>
              <td>{{ t('lic.r3a') }}</td>
              <td>{{ t('lic.r3b') }}</td>
              <td>{{ t('lic.r3c') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('lic.r4p') }}</th>
              <td>{{ t('lic.r4a') }}</td>
              <td>{{ t('lic.r4b') }}</td>
              <td>{{ t('lic.r4c') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('lic.r5p') }}</th>
              <td>{{ t('lic.r5a') }}</td>
              <td>{{ t('lic.r5b') }}</td>
              <td>{{ t('lic.r5c') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('lic.r6p') }}</th>
              <td>{{ t('lic.r6a') }}</td>
              <td>{{ t('lic.r6b') }}</td>
              <td>{{ t('lic.r6c') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
