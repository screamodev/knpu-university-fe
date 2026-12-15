<script setup lang="ts">
/**
 * Альтернативні навчальні дисципліни для здобувачів заочної форми навчання.
 *
 * Вкладка «Здобувачу» центру якості веде сюди (правка 15.12). Перелік — розділ колекції
 * `documents`: назва дисципліни, PDF програми, кафедра (поле `group`) — тож центр додає нові
 * дисципліни з адмінки.
 */
definePageMeta({ layout: 'default' })

const { t, localePath } = useSafeI18nWithRouter()

useHead({
  title: () => t('education.alternativeDisciplines.partTimeTitle'),
  meta: [{ name: 'description', content: () => t('education.alternativeDisciplines.subtitle') }],
})
</script>

<template>
  <div class="bg-white min-h-screen">
    <div class="bg-gradient-to-b from-navy-deep to-navy py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-[11px] font-semibold tracking-wider uppercase text-gold/90 mb-3">
          {{ t('education.alternativeDisciplines.tag') }}
        </div>
        <h1 class="font-playfair text-3xl md:text-4xl font-bold text-white">
          {{ t('education.alternativeDisciplines.partTimeTitle') }}
        </h1>
        <p class="mt-4 text-white/70 max-w-2xl">
          {{ t('education.alternativeDisciplines.subtitle') }}
        </p>
      </div>
    </div>

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-6">
      <SharedDocumentList section="alternative-disciplines-part-time" />

      <div class="mt-6">
        <NuxtLink
          :to="localePath('/education/quality?tab=students')"
          class="inline-flex items-center gap-2 text-navy font-medium hover:underline"
        >
          {{ t('education.alternativeDisciplines.backLink') }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
