<script setup lang="ts">
import { HARMONY_TABS } from '~/utils/harmonyTabs'

/**
 * Оболонка сторінок проєкту HARMONY: шапка, вкладки, пара логотипів «ЄС + лого проєкту» й тіло.
 *
 * Головна (`tab="home"`) показує опис і партнерів зі `static_pages`/JSON `harmony`. «Команда»,
 * «Документація» й «Новини» поки що заглушки: координатор матеріалів не надіслав. Коли надішле —
 * додати для вкладки slug (як `erasmus-lecture-team`) і передати його в `slug`.
 */
const props = withDefaults(defineProps<{ tab: 'home' | 'team' | 'documents' | 'news'; slug?: string | null }>(), {
  slug: null,
})

const { t, localePath } = useSafeI18nWithRouter()

useHead({
  title: () =>
    props.tab === 'home'
      ? t('university.harmony.title')
      : `${t(`university.harmony.tabs.${props.tab}`)} — ${t('university.harmony.title')}`,
  meta: [{ name: 'description', content: () => t('university.harmony.subtitle') }],
})
</script>

<template>
  <div class="bg-white min-h-screen">
    <div class="bg-gradient-to-b from-navy-deep to-navy py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-[11px] font-semibold tracking-wider uppercase text-gold/90 mb-3">
          {{ t('university.erasmus.projectsTitle') }}
        </div>
        <h1 class="font-playfair text-3xl md:text-4xl font-bold text-white">
          {{ t('university.harmony.title') }}
        </h1>
        <p class="mt-4 text-white/70 max-w-2xl">
          {{ t('university.harmony.subtitle') }}
        </p>
      </div>
    </div>

    <SharedSectionTabs :tabs="HARMONY_TABS" />

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SharedErasmusProjectLogos project-logo="harmony.png" project-alt="HARMONY" />

      <SharedStaticPageBody v-if="tab === 'home'" slug="harmony" />
      <template v-else>
        <h2 class="font-playfair text-2xl font-bold text-navy mb-6">
          {{ t(`university.harmony.tabs.${tab}`) }}
        </h2>
        <SharedStaticPageBody v-if="slug" :slug="slug" />
        <SharedSectionPending v-else />
      </template>

      <NuxtLink
        :to="localePath({ path: '/science/grants', query: { tab: 'projects' } })"
        class="mt-12 inline-flex items-center gap-2 text-navy font-medium hover:underline"
      >
        ← {{ t('university.erasmus.backToGrants') }}
      </NuxtLink>
    </div>
  </div>
</template>
