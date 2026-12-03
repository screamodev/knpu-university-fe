<script setup lang="ts">
import { ADMISSIONS_2027_GROUPS, ADMISSIONS_2027_TILES } from '~/utils/admissionsCommittee'

/** Приймальна комісія, вкладка «Вступ 2027» — активна при відкритті розділу. */
definePageMeta({ layout: 'default' })

const { t } = useSafeI18nWithRouter()

useHead({
  title: () => t('nav.links.admissionCommittee'),
  meta: [{ name: 'description', content: () => t('admissions.committee.subtitle') }],
})
</script>

<template>
  <AdmissionsCommitteeShell active="campaign">
    <AdmissionsWinterBanner />

    <h2 class="font-playfair text-2xl md:text-3xl font-bold text-navy mt-12">
      {{ t('admissions.committee.campaignTitle') }}
    </h2>
    <h3 class="font-playfair text-lg md:text-xl font-bold text-navy mt-6">
      {{ t('admissions.committee.rulesTitle') }}
    </h3>

    <section v-for="group in ADMISSIONS_2027_GROUPS" :key="group.title" class="mt-10">
      <h3 class="font-playfair text-lg md:text-xl font-bold text-navy mb-4">
        {{ group.title }}
      </h3>
      <ul class="space-y-3 list-none p-0 m-0">
        <li v-for="item in group.items" :key="item.title">
          <AdmissionsLinkItem :item="item" variant="row" />
        </li>
      </ul>
    </section>

    <ul
      v-for="(tiles, index) in ADMISSIONS_2027_TILES"
      :key="index"
      class="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 m-0"
      :class="index === 0 ? 'mt-12' : 'mt-8'"
    >
      <li v-for="item in tiles" :key="item.title">
        <AdmissionsLinkItem :item="item" variant="tile" />
      </li>
    </ul>
  </AdmissionsCommitteeShell>
</template>
