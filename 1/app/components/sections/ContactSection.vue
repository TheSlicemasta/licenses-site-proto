<script setup lang="ts">
const { t, lang } = useI18n()

const form = reactive({
  name: '',
  email: '',
  messenger: '',
  site: '',
  activity: '',
  package: '',
  message: ''
})

const errors = reactive<{ name: string; email: string }>({ name: '', email: '' })
const sending = ref(false)
const status = ref('')
const statusKind = ref<'ok' | 'error' | ''>('')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function clearError(field: 'name' | 'email') {
  errors[field] = ''
}

function focusFirstInvalid() {
  const el = document.querySelector<HTMLElement>('#consult-form [aria-invalid="true"]')
  el?.focus()
}

async function onSubmit() {
  errors.name = form.name.trim() ? '' : t('form.errName')
  errors.email = EMAIL_RE.test(form.email.trim()) ? '' : t('form.errEmail')
  status.value = ''
  statusKind.value = ''

  if (errors.name || errors.email) {
    focusFirstInvalid()
    return
  }

  sending.value = true
  status.value = t('form.sending')

  try {
    const result = await $fetch<{ mode: 'webhook' | 'mailto'; mailto?: string }>('/api/lead', {
      method: 'POST',
      body: { ...form, lang: lang.value }
    })

    if (result.mode === 'mailto' && result.mailto) {
      // Бэкенд не настроен — открываем почтовый клиент с готовым письмом
      window.location.href = result.mailto
      status.value = t('form.mailto')
      statusKind.value = 'ok'
      return
    }

    status.value = t('form.ok')
    statusKind.value = 'ok'
    Object.assign(form, { name: '', email: '', messenger: '', site: '', activity: '', package: '', message: '' })
  } catch {
    status.value = t('form.fail')
    statusKind.value = 'error'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="section section-contact" id="contact">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-aside">
          <span class="eyebrow">{{ t('form.eyebrow') }}</span>
          <h2 class="section-title">{{ t('form.title') }}</h2>
          <p class="section-text">{{ t('form.text') }}</p>
          <ul class="contact-list">
            <li>
              <svg class="contact-icon" aria-hidden="true"><use href="#icon-phone" /></svg>
              <a href="tel:+77000000000">+7 700 000 00 00</a>
            </li>
            <li>
              <svg class="contact-icon" aria-hidden="true"><use href="#icon-mail" /></svg>
              <a href="mailto:hello@cryptolicence.kz">hello@cryptolicence.kz</a>
            </li>
          </ul>
        </div>

        <form class="form" id="consult-form" novalidate @submit.prevent="onSubmit">
          <div class="form-grid">
            <div class="field">
              <label for="f-name">{{ t('form.name') }}</label>
              <input
                id="f-name"
                v-model="form.name"
                name="name"
                type="text"
                autocomplete="name"
                required
                :placeholder="t('form.namePh')"
                :aria-invalid="errors.name ? 'true' : undefined"
                :aria-describedby="errors.name ? 'f-name-error' : undefined"
                @input="clearError('name')"
              >
              <p v-if="errors.name" id="f-name-error" class="field-error">{{ errors.name }}</p>
            </div>

            <div class="field">
              <label for="f-email">{{ t('form.email') }}</label>
              <input
                id="f-email"
                v-model="form.email"
                name="email"
                type="email"
                autocomplete="email"
                required
                :placeholder="t('form.emailPh')"
                :aria-invalid="errors.email ? 'true' : undefined"
                :aria-describedby="errors.email ? 'f-email-error' : undefined"
                @input="clearError('email')"
              >
              <p v-if="errors.email" id="f-email-error" class="field-error">{{ errors.email }}</p>
            </div>

            <div class="field">
              <label for="f-tg">{{ t('form.tg') }}</label>
              <input
                id="f-tg"
                v-model="form.messenger"
                name="messenger"
                type="text"
                autocomplete="off"
                :placeholder="t('form.tgPh')"
              >
            </div>

            <div class="field">
              <label for="f-site">{{ t('form.site') }}</label>
              <input
                id="f-site"
                v-model="form.site"
                name="site"
                type="text"
                autocomplete="url"
                inputmode="url"
                :placeholder="t('form.sitePh')"
              >
            </div>

            <div class="field">
              <label for="f-activity">{{ t('form.activity') }}</label>
              <select id="f-activity" v-model="form.activity" name="activity">
                <option value="">{{ t('form.activityPh') }}</option>
                <option value="exchange">{{ t('act.exchange') }}</option>
                <option value="custody">{{ t('act.custody') }}</option>
                <option value="psp">{{ t('act.psp') }}</option>
                <option value="rwa">{{ t('act.rwa') }}</option>
                <option value="factoring">{{ t('act.factoring') }}</option>
                <option value="brokerage">{{ t('act.brokerage') }}</option>
              </select>
            </div>

            <div class="field">
              <label for="f-package">{{ t('form.package') }}</label>
              <select id="f-package" v-model="form.package" name="package">
                <option value="">{{ t('form.packagePh') }}</option>
                <option value="crypto">{{ t('pkg1.name') }}</option>
                <option value="psp">{{ t('pkg2.name') }}</option>
                <option value="rwa">{{ t('pkg3.name') }}</option>
                <option value="factoring">{{ t('pkg4.name') }}</option>
                <option value="brokerage">{{ t('pkg5.name') }}</option>
              </select>
            </div>

            <div class="field field--full">
              <label for="f-message">{{ t('form.message') }}</label>
              <textarea
                id="f-message"
                v-model="form.message"
                name="message"
                rows="4"
                :placeholder="t('form.messagePh')"
              />
            </div>
          </div>

          <div class="form-foot">
            <button type="submit" class="btn btn-primary btn-lg" :disabled="sending">
              {{ t('form.submit') }}
            </button>
            <p class="form-hint">{{ t('form.hint') }}</p>
          </div>

          <p class="form-status" :class="{ 'is-ok': statusKind === 'ok', 'is-error': statusKind === 'error' }" role="status" aria-live="polite">
            {{ status }}
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
