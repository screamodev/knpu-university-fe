<script setup lang="ts">
import { ADMISSIONS_COMMITTEE_PAGES, type AdmissionsCommitteeSectionId } from '~/utils/admissionsCommittee'

/** Решта вкладок приймальної комісії: архіви, оголошення та перенесені сторінки розділу. */
definePageMeta({ layout: 'default' })

const { t, localePath } = useSafeI18nWithRouter()
const route = useRoute()

const sections: AdmissionsCommitteeSectionId[] = [
  'archive', 'education-center', 'voucher', 'documentation', 'announcements',
]
const section = computed(() => String(route.params.section ?? '') as AdmissionsCommitteeSectionId)

if (!sections.includes(section.value)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const slug = computed(() => ADMISSIONS_COMMITTEE_PAGES[section.value])
const title = computed(() => t(`admissions.committee.tabs.${section.value}`))

useHead({
  title: () => `${title.value} — ${t('nav.links.admissionCommittee')}`,
})
</script>

<template>
  <AdmissionsCommitteeShell :active="section">
    <h2 class="font-playfair text-2xl font-bold text-navy mb-6">{{ title }}</h2>

    <div v-if="section === 'archive'" class="flex flex-wrap gap-3">
      <NuxtLink
        v-for="archive in ADMISSIONS_ARCHIVES"
        :key="archive.year"
        :to="localePath(`/admissions/archive/${archive.year}`)"
        class="rounded-100 border border-border px-5 py-2.5 text-body-sm font-medium text-navy no-underline transition-colors duration-280 hover:border-gold"
      >
        {{ t('admissions.section.archiveTag', { year: archive.year }) }}
      </NuxtLink>
    </div>

    <AdmissionsWinterBanner v-else-if="section === 'announcements'" />

    <SharedStaticPageBody v-else-if="slug" :key="slug" :slug="slug" />
  </AdmissionsCommitteeShell>
</template>
