<script setup lang="ts">
/**
 * Підготовче відділення для іноземних громадян та осіб без громадянства.
 *
 * Підрозділ входить до Центру по роботі з іноземними здобувачами освіти. Керівника, положення й
 * розклад надіслав сам центр (лист «положення, розклад» від 15.12.2026) — вони зайняли б пів
 * сторінки Центру, тож відділення має власну сторінку, а Центр на неї посилається.
 */
definePageMeta({ layout: 'default' })

const { t, localePath } = useSafeI18nWithRouter()

useHead({
  title: () => t('university.preparatoryForeign.title'),
  meta: [{ name: 'description', content: () => t('university.preparatoryForeign.subtitle') }],
})

const relatedLinks = [
  { path: '/university/structure/international-education', labelKey: 'university.internationalEducation.title' },
  { path: '/admissions/foreign', labelKey: 'university.internationalEducation.admissionCtaTitle' },
  { path: '/university/structure', labelKey: 'nav.links.structure' },
] as const
</script>

<template>
  <div class="bg-white min-h-screen">
    <div class="bg-gradient-to-b from-navy-deep to-navy py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-[11px] font-semibold tracking-wider uppercase text-gold/90 mb-3">
          {{ t('university.structure.tagDepartment') }}
        </div>
        <h1 class="font-playfair text-3xl md:text-4xl font-bold text-white">
          {{ t('university.preparatoryForeign.title') }}
        </h1>
        <p class="mt-4 text-white/70 max-w-2xl">
          {{ t('university.preparatoryForeign.subtitle') }}
        </p>
      </div>
    </div>

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SharedStaticPageBody slug="preparatory-foreign" />

      <div class="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <NuxtLink
          v-for="link in relatedLinks"
          :key="link.path"
          :to="localePath(link.path)"
          class="rounded-16 border border-border p-6 no-underline hover:border-gold transition-colors"
        >
          <span class="block font-playfair text-lg font-semibold text-navy">{{ t(link.labelKey) }}</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
