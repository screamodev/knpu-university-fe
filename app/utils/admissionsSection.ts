import manifest from '~/content/admissions/manifest.json'

/**
 * Розділ приймальної комісії, перенесений зі старого сайту.
 *
 * `/uk/division/pryymalna-komisiya` був не сторінкою, а розділом на 150 сторінок: поточна
 * кампанія, документація комісії й архіви кампаній 2020–2025. Дерево будує
 * `knpu-university-be/migration/admissions/2_emit.py`; самі тексти лежать у
 * `app/content/pages/pk-*.uk.json` і показуються через `SharedStaticPageBody`.
 */
export interface AdmissionsPage {
  slug: string
  title: string
  /** Адреса сторінки на старому сайті — лишається для звірки. */
  source?: string
}

export interface AdmissionsArchive {
  year: string
  pages: AdmissionsPage[]
}

export interface AdmissionsManifest {
  root: string | null
  campaign: AdmissionsPage[]
  archives: AdmissionsArchive[]
}

const section = manifest as AdmissionsManifest

/** Сторінка-корінь розділу: її текст показує /admissions/archive/2026. */
export const ADMISSIONS_ROOT_SLUG = section.root

/** Сторінки кампанії 2026 року, без кореневої. */
export const ADMISSIONS_CAMPAIGN: AdmissionsPage[] =
  section.campaign.filter(page => page.slug !== section.root)

/**
 * Архіви від найновішого. 2026 рік у маніфесті ще лежить як `campaign` (так його видав
 * переносний скрипт), а в архів переїхав 03.12.2026, коли почалася кампанія 2027.
 */
export const ADMISSIONS_ARCHIVES: AdmissionsArchive[] = [
  { year: '2026', pages: ADMISSIONS_CAMPAIGN },
  ...section.archives,
]

export function findAdmissionsPage(slug: string): AdmissionsPage | undefined {
  if (slug === section.root) return section.campaign.find(page => page.slug === slug)
  return [...section.campaign, ...section.archives.flatMap(archive => archive.pages)]
    .find(page => page.slug === slug)
}

/** Документація комісії й нормативна документація — не про один рік, плашки архіву не мають. */
const STANDING_PAGES = [
  'pk-dokumentaciya-pryymalnoyi-komisiyi',
  'pk-normatyvna-dokumentaciya-licenziya-sertyfikaty-0',
]

/** Архів, до якого належить сторінка — щоб показати «назад до кампанії 2023 року». */
export function admissionsArchiveOf(slug: string): AdmissionsArchive | undefined {
  if (STANDING_PAGES.includes(slug)) return undefined
  return ADMISSIONS_ARCHIVES.find(archive => archive.pages.some(page => page.slug === slug))
}
