<script setup lang="ts">
/**
 * Вступна кампанія 2026 року — те, що стояло на /admissions/committee, поки кампанія була
 * поточною. Перенесено в архів на прохання приймальної комісії (02.12.2026).
 */
definePageMeta({ layout: 'default' })

const { t, localePath } = useSafeI18nWithRouter()

useHead({
  title: () => t('admissions.section.campaignTitle'),
  meta: [{ name: 'description', content: () => t('admissions.section.campaignIntro') }],
})

/**
 * Ministry pages the committee links to; everything the university itself publishes now lives in
 * the `documents` collection under `admissions-committee`, migrated from the old site.
 */
const externalLinks: ReadonlyArray<{ href: string; labelKey: string }> = [
  {
    href: 'https://mon.gov.ua/osvita-2/vishcha-osvita-ta-osvita-doroslikh/vstupna-kampaniia-do-zvo/vstupna-kampaniia-do-zakladiv-vyshchoi-osvity-2026-roku',
    labelKey: 'admissions.committee.doc4',
  },
]

/**
 * Everything the campaign has to publish, in the order the client listed it. Три останні
 * позиції (рейтингові списки, рекомендації, накази про зарахування) живуть на /admissions/results
 * і наповнюються відділом в адмінці.
 */
const requiredInfo: ReadonlyArray<{ key: string; path: string }> = [
  { key: 'required1', path: '/admissions/rules' },
  { key: 'required2', path: '/admissions/specialties' },
  { key: 'required3', path: '/admissions/archive/2026#documents' },
  { key: 'required4', path: '/admissions/exams' },
  { key: 'required5', path: '/admissions/results' },
  { key: 'required6', path: '/admissions/results' },
  { key: 'required7', path: '/admissions/results' },
  { key: 'required8', path: '/admissions/tuition' },
]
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

      <ul class="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0">
        <li v-for="page in ADMISSIONS_CAMPAIGN" :key="page.slug">
          <NuxtLink
            :to="localePath(`/admissions/info/${page.slug}`)"
            class="group flex items-start gap-3 h-full rounded-12 border border-border bg-white px-5 py-4 no-underline transition-colors duration-280 hover:border-gold"
          >
            <span class="w-2 h-2 rounded-full bg-gold shrink-0 mt-2" aria-hidden />
            <span class="flex-1 text-body text-navy">{{ page.title }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <!-- Mandatory campaign information, each item leading to the page that carries it -->
    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-20">
      <h2 class="font-playfair text-2xl font-bold text-navy mb-2">
        {{ t('admissions.committee.requiredTitle') }}
      </h2>
      <p class="text-body-sm text-text-muted max-w-3xl mb-6">
        {{ t('admissions.committee.requiredIntro') }}
      </p>
      <ol class="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0">
        <li v-for="(item, index) in requiredInfo" :key="item.key">
          <NuxtLink
            :to="localePath(item.path)"
            class="group flex items-start gap-3 h-full rounded-12 border border-border bg-white px-5 py-4 no-underline transition-colors duration-280 hover:border-gold"
          >
            <span class="font-playfair text-lg font-bold text-gold shrink-0">{{ index + 1 }}</span>
            <span class="flex-1 text-body text-navy">{{ t(`admissions.committee.${item.key}`) }}</span>
            <svg
              class="w-4 h-4 mt-1 shrink-0 text-text-muted transition-transform duration-280 group-hover:translate-x-0.5"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </NuxtLink>
        </li>
      </ol>
    </div>

    <div id="documents" class="bg-off-white border-t border-border py-14 lg:py-20">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="font-playfair text-2xl font-bold text-navy mb-6">
          {{ t('admissions.committee.documentsTitle') }}
        </h2>
        <SharedDocumentList section="admissions-committee" />

        <h3 class="font-playfair text-lg font-semibold text-navy mt-10 mb-4">
          {{ t('admissions.committee.externalTitle') }}
        </h3>
        <ul class="space-y-3 list-none p-0">
          <li v-for="item in externalLinks" :key="item.href">
            <a
              :href="item.href"
              class="text-body text-navy underline hover:text-gold inline-flex items-center gap-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t(item.labelKey) }}
              <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <path d="M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          </li>
        </ul>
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
