<script setup lang="ts">
import HeroSection from '~/components/sections/HeroSection.vue'
import LicensesSection from '~/components/sections/LicensesSection.vue'
import AudienceSection from '~/components/sections/AudienceSection.vue'
import ServicesSection from '~/components/sections/ServicesSection.vue'
import FintechSection from '~/components/sections/FintechSection.vue'
import PackagesSection from '~/components/sections/PackagesSection.vue'
import ExtrasSection from '~/components/sections/ExtrasSection.vue'
import TaxSection from '~/components/sections/TaxSection.vue'
import TimelineSection from '~/components/sections/TimelineSection.vue'
import PartnersSection from '~/components/sections/PartnersSection.vue'
import FaqSection from '~/components/sections/FaqSection.vue'
import DifferenceSection from '~/components/sections/DifferenceSection.vue'
import CompareSection from '~/components/sections/CompareSection.vue'
import DetailsSection from '~/components/sections/DetailsSection.vue'
import FizSection from '~/components/sections/FizSection.vue'
import ChooseSection from '~/components/sections/ChooseSection.vue'
import ContactSection from '~/components/sections/ContactSection.vue'

const { t, lang } = useI18n()

const siteUrl = 'https://cryptolicence.kz'

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
  ogTitle: () => t('meta.title'),
  ogDescription: () => t('meta.description'),
  ogType: 'website',
  ogUrl: siteUrl,
  ogLocale: () => (lang.value === 'ru' ? 'ru_RU' : 'en_US'),
  twitterCard: 'summary_large_image'
})

useHead(() => ({
  link: [
    { rel: 'canonical', href: siteUrl },
    { rel: 'alternate', hreflang: 'ru', href: siteUrl + '/?lang=ru' },
    { rel: 'alternate', hreflang: 'en', href: siteUrl + '/?lang=en' },
    { rel: 'alternate', hreflang: 'x-default', href: siteUrl }
  ]
}))
</script>

<template>
  <div class="page">
    <HeroSection />
    <LicensesSection />
    <AudienceSection />
    <ServicesSection />
    <FintechSection />
    <PackagesSection />
    <ExtrasSection />
    <TaxSection />
    <TimelineSection />
    <PartnersSection />
    <FaqSection />
    <DifferenceSection />
    <CompareSection />
    <DetailsSection />
    <FizSection />
    <ChooseSection />
    <ContactSection />
  </div>
</template>
