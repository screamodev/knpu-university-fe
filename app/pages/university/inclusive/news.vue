<script setup lang="ts">
definePageMeta({ layout: 'default' })

/** Новини лише Центру інклюзивної освіти — стрічка його категорії (правка 30.11). */
const { t } = useSafeI18nWithRouter()

useHead({
  title: () => `${t('university.inclusive.tabs.news')} — ${t('nav.links.inclusive')}`,
  meta: [{ name: 'description', content: () => t('university.inclusive.subtitle') }],
})
</script>

<template>
  <div class="bg-white min-h-screen">
    <div class="bg-navy py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-[11px] font-semibold tracking-wider uppercase text-gold mb-3">
          {{ t('university.inclusive.tag') }}
        </div>
        <h1 class="font-playfair text-3xl md:text-4xl font-bold text-white">
          {{ t('university.inclusive.title') }}
        </h1>
        <p class="mt-4 text-white/70 max-w-2xl">
          {{ t('university.inclusive.subtitle') }}
        </p>
      </div>
    </div>

    <SharedSectionTabs :tabs="INCLUSIVE_TABS" />

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SharedStructureUnitNews :category-slug="INCLUSIVE_NEWS_CATEGORY" :limit="12" />
    </div>
  </div>
</template>
