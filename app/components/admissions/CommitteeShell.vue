<script setup lang="ts">
import { ADMISSIONS_COMMITTEE_TABS, type AdmissionsCommitteeTab } from '~/utils/admissionsCommittee'

/**
 * Спільна оболонка сторінок приймальної комісії: шапка, вкладки-«овали», праворуч — контакти.
 */
const props = defineProps<{ active: AdmissionsCommitteeTab['id'] }>()

const { t, localePath } = useSafeI18nWithRouter()

const deputies = ['tot', 'voucher', 'prep'] as const

function telHref(phoneLabel: string): string {
  return `tel:${phoneLabel.replace(/\(.*?\)/g, '').replace(/[^\d+]/g, '')}`
}

const pill = 'block py-2 px-4 rounded-100 border text-[13px] font-medium no-underline transition-all duration-280'
const idle = 'bg-white border-border text-navy hover:border-gold'
const pillClass = (tab: AdmissionsCommitteeTab) =>
  [pill, tab.id === props.active ? 'bg-navy border-navy text-white' : idle]
</script>

<template>
  <div class="bg-white min-h-screen">
    <div class="bg-gradient-to-b from-navy-deep to-navy py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-[11px] font-semibold tracking-wider uppercase text-gold/90 mb-3">
          {{ t('admissions.committee.tag') }}
        </div>
        <h1 class="font-playfair text-3xl md:text-4xl font-bold text-white">
          {{ t('admissions.committee.title') }}
        </h1>
        <p class="mt-4 text-white/70 max-w-2xl">
          {{ t('admissions.committee.subtitle') }}
        </p>
      </div>
    </div>

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <p class="max-w-3xl text-body text-text-muted">
        {{ t('admissions.committee.intro') }}
      </p>
    </div>

    <nav class="border-y border-border bg-white" :aria-label="t('common.sectionNav')">
      <ul class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-2 list-none">
        <li v-for="tab in ADMISSIONS_COMMITTEE_TABS" :key="tab.id">
          <a v-if="tab.href" :href="tab.href" target="_blank" rel="noopener noreferrer" :class="pillClass(tab)">
            {{ t(`admissions.committee.tabs.${tab.id}`) }}
            <span aria-hidden>↗</span>
            <span class="sr-only">{{ t('common.opensInNewTab') }}</span>
          </a>
          <NuxtLink
            v-else
            :to="localePath(tab.path!)"
            :aria-current="tab.id === active ? 'page' : undefined"
            :class="pillClass(tab)"
          >
            {{ t(`admissions.committee.tabs.${tab.id}`) }}
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div class="min-w-0">
        <slot />
      </div>

      <aside class="rounded-16 border border-border bg-off-white p-6 text-body-sm text-text-muted">
        <h2 class="font-playfair text-xl font-bold text-navy mb-5">
          {{ t('admissions.committee.contactsTitle') }}
        </h2>

        <h3 class="text-[11px] font-semibold tracking-wider uppercase mb-2">
          {{ t('admissions.committee.addressTitle') }}
        </h3>
        <p class="whitespace-pre-line">{{ t('admissions.committee.address') }}</p>
        <p>
          e-mail:
          <a class="text-navy underline hover:text-gold break-all" :href="`mailto:${t('admissions.committee.email')}`">
            {{ t('admissions.committee.email') }}
          </a>
        </p>
        <p>
          {{ t('admissions.committee.phoneLabel') }}
          <a class="text-navy underline hover:text-gold whitespace-nowrap" :href="telHref(t('admissions.committee.phone'))">
            {{ t('admissions.committee.phone') }}
          </a>
        </p>

        <p class="mt-4">{{ t('admissions.committee.secretaryRole') }}</p>
        <p class="font-semibold text-navy">{{ t('admissions.committee.secretaryName') }}</p>

        <h3 class="text-[11px] font-semibold tracking-wider uppercase mt-6 mb-2">
          {{ t('admissions.committee.consultTitle') }}
        </h3>
        <p class="mb-3">{{ t('admissions.committee.deputiesTitle') }}</p>
        <ul class="space-y-3 list-none p-0 m-0">
          <li v-for="key in deputies" :key="key">
            <span class="block font-semibold text-navy">{{ t(`admissions.committee.deputies.${key}.name`) }}</span>
            <span class="block">{{ t(`admissions.committee.deputies.${key}.role`) }}</span>
            <a class="text-navy underline hover:text-gold" :href="telHref(t(`admissions.committee.deputies.${key}.phone`))">
              {{ t(`admissions.committee.deputies.${key}.phone`) }}
            </a>
          </li>
        </ul>

        <h3 class="text-[11px] font-semibold tracking-wider uppercase mt-6 mb-2">
          {{ t('admissions.committee.hoursTitle') }}
        </h3>
        <p class="whitespace-pre-line">{{ t('admissions.committee.hours') }}</p>
      </aside>
    </div>
  </div>
</template>
