<script setup lang="ts">
/**
 * Вступна кампанія 2026 року — те, що стояло на /admissions/committee, поки кампанія була
 * поточною. Перенесено в архів на прохання приймальної комісії (02.12.2026). З 15.12 на цю
 * сторінку веде меню «Вступ» і кнопка «Вступ 2026» (потім їх замінять на актуальну інформацію
 * 2027 року); 15.12 прибрано плитки, «Обов'язкову інформацію» і «Корисні документи» під текстом.
 */
definePageMeta({ layout: 'default' })

const { t, localePath } = useSafeI18nWithRouter()

useHead({
  title: () => t('admissions.section.campaignTitle'),
  meta: [{ name: 'description', content: () => t('admissions.section.campaignIntro') }],
})
</script>

<template>
  <div class="bg-white min-h-screen">
    <div class="bg-gradient-to-b from-navy-deep to-navy py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-[11px] font-semibold tracking-wider uppercase text-gold/90 mb-3">
          {{ t('admissions.section.tag') }}
        </div>
        <h1 class="font-playfair text-3xl md:text-4xl font-bold text-white">
          {{ t('admissions.section.campaignTitle') }}
        </h1>
        <p class="mt-4 text-white/70 max-w-2xl">
          {{ t('admissions.section.campaignIntro') }}
        </p>
      </div>
    </div>

    <!-- Розділ приймальної комісії, перенесений зі старого сайту -->
    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div class="mb-10">
        <SharedStaticPageBody v-if="ADMISSIONS_ROOT_SLUG" :slug="ADMISSIONS_ROOT_SLUG" />
      </div>
    </div>

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <NuxtLink
        :to="localePath('/admissions/committee')"
        class="inline-flex items-center gap-2 text-navy font-medium hover:underline"
      >
        {{ t('admissions.section.backToCommittee') }}
      </NuxtLink>
    </div>
  </div>
</template>
