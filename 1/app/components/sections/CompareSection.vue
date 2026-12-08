<script setup lang="ts">
// Блок 13 — compare
const { t } = useI18n()
</script>

<template>
  <section class="section section-alt" id="compare">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">{{ t('cmp.eyebrow') }}</span>
        <h2 class="section-title">{{ t('cmp.title') }}</h2>
        <p class="section-text">{{ t('cmp.text') }}</p>
      </div>

      <div class="table-wrap">
        <table class="table table--compare">
          <thead>
            <tr>
              <th scope="col">{{ t('cmp.th0') }}</th>
              <th scope="col">{{ t('cmp.th1') }}</th>
              <th scope="col">{{ t('cmp.th2') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{{ t('cmp.r1p') }}</th>
              <td>{{ t('cmp.r1k') }}</td>
              <td>{{ t('cmp.r1o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r2p') }}</th>
              <td>{{ t('cmp.r2k') }}</td>
              <td>{{ t('cmp.r2o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r3p') }}</th>
              <td>{{ t('cmp.r3k') }}</td>
              <td>{{ t('cmp.r3o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r4p') }}</th>
              <td>{{ t('cmp.r4k') }}</td>
              <td>{{ t('cmp.r4o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r5p') }}</th>
              <td>{{ t('cmp.r5k') }}</td>
              <td>{{ t('cmp.r5o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r6p') }}</th>
              <td>{{ t('cmp.r6k') }}</td>
              <td>{{ t('cmp.r6o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r7p') }}</th>
              <td>{{ t('cmp.r7k') }}</td>
              <td>{{ t('cmp.r7o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r8p') }}</th>
              <td>{{ t('cmp.r8k') }}</td>
              <td>{{ t('cmp.r8o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r9p') }}</th>
              <td>{{ t('cmp.r9k') }}</td>
              <td>{{ t('cmp.r9o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r10p') }}</th>
              <td>{{ t('cmp.r10k') }}</td>
              <td>{{ t('cmp.r10o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r11p') }}</th>
              <td>{{ t('cmp.r11k') }}</td>
              <td>{{ t('cmp.r11o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r12p') }}</th>
              <td>{{ t('cmp.r12k') }}</td>
              <td>{{ t('cmp.r12o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r13p') }}</th>
              <td>{{ t('cmp.r13k') }}</td>
              <td>{{ t('cmp.r13o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r14p') }}</th>
              <td>{{ t('cmp.r14k') }}</td>
              <td>{{ t('cmp.r14o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r15p') }}</th>
              <td>{{ t('cmp.r15k') }}</td>
              <td>{{ t('cmp.r15o') }}</td>
            </tr>
            <tr>
              <th scope="row">{{ t('cmp.r16p') }}</th>
              <td>{{ t('cmp.r16k') }}</td>
              <td>{{ t('cmp.r16o') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
