import type { SectionTab } from '~/components/shared/SectionTabs.vue'

/**
 * Сторінки проєкту Еразмус+ HARMONY: головна й три підсторінки, про які просив координатор
 * грантових проєктів (лист «додаткові вкладки на сторінці проєкту HARMONY», 18.12).
 * Кожна — окремий маршрут, тож вкладки — посилання.
 */
export const HARMONY_TABS: SectionTab[] = [
  { path: '/university/erasmus/harmony', labelKey: 'university.harmony.tabs.home', exact: true },
  { path: '/university/erasmus/harmony/team', labelKey: 'university.harmony.tabs.team' },
  { path: '/university/erasmus/harmony/documents', labelKey: 'university.harmony.tabs.documents' },
  { path: '/university/erasmus/harmony/news', labelKey: 'university.harmony.tabs.news' },
]
