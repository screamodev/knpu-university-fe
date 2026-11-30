import type { SectionTab } from '~/components/shared/SectionTabs.vue'

/** Категорія новин центру: статті з нею в адмін-панелі з'являються на вкладці «Новини». */
export const INCLUSIVE_NEWS_CATEGORY = 'navchalno-metodychnyi-inklyuzyvnyi-tsentr'

export const INCLUSIVE_TABS: SectionTab[] = [
  { path: '/university/inclusive', labelKey: 'university.inclusive.tabs.about', exact: true },
  { path: '/university/inclusive/news', labelKey: 'university.inclusive.tabs.news' },
]
