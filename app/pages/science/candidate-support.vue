<script setup lang="ts">
/**
 * На допомогу здобувачу.
 *
 * Two legacy pages folded into one: «На допомогу здобувачеві наукового ступеня» and «…вченого
 * звання». The documents are rows of the `documents` collection, so the academic secretary's
 * office keeps them current; the legislation links and the e-signature instruction are part of
 * the page itself, as on the old site.
 */
definePageMeta({ layout: 'default' })

const { t, tm } = useSafeI18nWithRouter()
const { rt } = useI18n()
const { assetUrl } = useDirectus()

useHead({
  title: () => t('science.candidateSupport.title'),
  meta: [{ name: 'description', content: () => t('science.candidateSupport.subtitle') }],
})

/** Legislation the кандидат наук track is governed by; plain links, as on the legacy page. */
const CANDIDATE_LAWS = [
  { key: 'law1', url: 'https://zakon.rada.gov.ua/laws/show/567-2013-%D0%BF#Text' },
  { key: 'law2', url: 'https://zakon.rada.gov.ua/laws/show/z0155-17#Text' },
  { key: 'law3', url: 'https://zakon.rada.gov.ua/laws/show/z1086-19#n10' },
  {
    key: 'law4',
    url: 'https://mon.gov.ua/nauka/nauka-2/atestatsiya-kadriv-vishchoi-kvalifikatsii/instruktivni-listi',
  },
  {
    key: 'law5',
    url: 'https://mon.gov.ua/static-objects/mon/sites/1/atestatsiya-kadriv-vyshchoi-kvalifikatisii/2023/10/04/pro-rozm-povidoml-pro-pryyn-dysert-do-zakhystu-1-5632-23-vid-21-04-2023.pdf',
  },
  {
    key: 'law6',
    url: 'https://mon.gov.ua/static-objects/mon/sites/1/atestatsiya-kadriv-vyshchoi-kvalifikatisii/2022/02/09/Lyst.MON.1-2136-08.02.22-Shchodo.zastos.zak.z.pyt.prysudzh.nauk.stupeniv.pdf',
  },
] as const

/** «Перелік і зразки документів» for the кандидат наук track, kept by the academic secretary's office. */
const CANDIDATE_DOCS_URL
  = 'https://docs.google.com/document/d/1GdUvAxInEjUYaKVweObDxJzfSqevENOtX3MTx170RZA/edit?tab=t.0'

/**
 * «Накладання кваліфікованого електронного підпису» — the PDF instruction that replaced the
 * YouTube explainer (правки 17.12); uploaded to the Directus file library by the developer.
 */
const SIGNATURE_PDF_ID = 'e00d903a-2aa1-4ea5-b6be-805cf5177eb6'

const signatureLinks = computed(() => [
  {
    key: 'signaturePdf',
    url: assetUrl(SIGNATURE_PDF_ID) ?? `/assets/${SIGNATURE_PDF_ID}`,
    badge: 'PDF',
  },
  { key: 'czo', url: 'https://czo.gov.ua/sign', badge: t('documents.externalLink') },
])

/**
 * The кандидат наук track as rows in the same design as `SharedDocumentList` (the доктор наук
 * tab), so both tabs look alike: the list of documents first, then the legislation under its own
 * subheading.
 */
const candidateGroups = [
  { key: 'docs', heading: null, rows: [{ key: 'candidateDocs', url: CANDIDATE_DOCS_URL }] },
  {
    key: 'laws',
    heading: 'lawsTitle',
    rows: CANDIDATE_LAWS.map(law => ({ key: law.key, url: law.url })),
  },
]

interface CandidateContact {
  unit: string
  person?: string
  address: string
  email: string
  phone?: string
}

/**
 * `tm()` hands back compiled message nodes in the production build, not strings — rendered as-is
 * they showed up on the page as `{ "t": 0, "b": … }`. Every field goes through `rt()`.
 */
const contacts = computed<CandidateContact[]>(() =>
  (tm('science.candidateSupport.contacts') as unknown as Record<keyof CandidateContact, unknown>[])
    .map((entry) => {
      const resolved = {} as CandidateContact
      for (const [key, value] of Object.entries(entry)) {
        if (value != null) (resolved as unknown as Record<string, string>)[key] = rt(value as never)
      }
      return resolved
    }),
)
</script>

<template>
  <div class="bg-white min-h-screen">
    <div class="bg-navy py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-[11px] font-semibold tracking-wider uppercase text-gold mb-3">
          {{ t('science.candidateSupport.tag') }}
        </div>
        <h1 class="font-playfair text-3xl md:text-4xl font-bold text-white">
          {{ t('science.candidateSupport.title') }}
        </h1>
        <p class="mt-4 text-white/70 max-w-2xl">
          {{ t('science.candidateSupport.subtitle') }}
        </p>
      </div>
    </div>

    <SharedSectionTabs :tabs="COUNCIL_TABS" />

    <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-4">
      <!-- Здобувачу наукового ступеня -->
      <SharedAccordion :title="t('science.candidateSupport.phdTitle')">
        <div class="pt-4 flex flex-col gap-6">
          <SharedDocumentList section="candidate-support" />

          <div>
            <h3 class="font-playfair text-lg font-semibold text-navy mb-3">
              {{ t('science.candidateSupport.signatureTitle') }}
            </h3>
            <div class="space-y-3">
              <div
                v-for="(link, index) in signatureLinks"
                :key="link.key"
                class="rounded-12 p-4 sm:px-4 sm:py-3 flex flex-col sm:grid sm:gap-4 sm:items-center gap-1.5 border border-border"
                :class="index % 2 === 0 ? 'bg-off-white' : 'bg-white'"
                style="grid-template-columns: 110px 1fr auto"
              >
                <span class="text-body-sm text-text-muted" />
                <span class="min-w-0">
                  <a
                    :href="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-medium text-navy hover:text-gold transition-colors no-underline"
                  >
                    {{ t(`science.candidateSupport.${link.key}`) }}
                    <span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                  </a>
                </span>
                <span class="text-body-sm">
                  <span class="inline-block px-2.5 py-0.5 rounded bg-gold/15 text-gold font-medium whitespace-nowrap">
                    {{ link.badge }}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </SharedAccordion>

      <!-- Здобувачу наукового ступеня кандидата наук -->
      <SharedAccordion :title="t('science.candidateSupport.candidateTitle')">
        <div class="pt-4">
          <p class="text-body text-text-muted max-w-3xl">
            {{ t('science.candidateSupport.candidateIntro') }}
          </p>
          <template v-for="group in candidateGroups" :key="group.key">
            <h3
              v-if="group.heading"
              class="font-playfair text-lg font-semibold text-navy mt-6 mb-3"
            >
              {{ t(`science.candidateSupport.${group.heading}`) }}
            </h3>
            <div class="space-y-3" :class="group.heading ? '' : 'mt-4'">
              <div
                v-for="(row, index) in group.rows"
                :key="row.key"
                class="rounded-12 p-4 sm:px-4 sm:py-3 flex flex-col sm:grid sm:gap-4 sm:items-center gap-1.5 border border-border"
                :class="index % 2 === 0 ? 'bg-off-white' : 'bg-white'"
                style="grid-template-columns: 110px 1fr auto"
              >
                <span class="text-body-sm text-text-muted" />
                <span class="min-w-0">
                  <a
                    :href="row.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-medium text-navy hover:text-gold transition-colors no-underline"
                  >
                    {{ t(`science.candidateSupport.${row.key}`) }}
                    <span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                  </a>
                </span>
                <span class="text-body-sm">
                  <span class="inline-block px-2.5 py-0.5 rounded bg-gold/15 text-gold font-medium whitespace-nowrap">
                    {{ t('documents.externalLink') }}
                  </span>
                </span>
              </div>
            </div>
          </template>
        </div>
      </SharedAccordion>

      <!-- Здобувачу наукового ступеня доктора наук -->
      <SharedAccordion :title="t('science.candidateSupport.doctorTitle')">
        <div class="pt-4">
          <SharedDocumentList section="doctor-of-science-support" />
        </div>
      </SharedAccordion>

      <!-- Здобувачу вченого звання -->
      <SharedAccordion :title="t('science.candidateSupport.titleTrackTitle')">
        <div class="pt-4">
          <SharedDocumentList section="academic-title-support" />
        </div>
      </SharedAccordion>
    </div>

    <!-- Відповідальні особи -->
    <div class="bg-off-white border-t border-border py-12 lg:py-16">
      <div class="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="font-playfair text-2xl font-bold text-navy mb-6">
          {{ t('science.candidateSupport.contactsTitle') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <div
            v-for="contact in contacts"
            :key="contact.unit"
            class="bg-white border border-border rounded-16 p-6"
          >
            <p class="text-body-sm font-semibold text-navy">{{ contact.unit }}</p>
            <p v-if="contact.person" class="font-playfair text-lg font-semibold text-navy mt-1">
              {{ contact.person }}
            </p>
            <p class="text-body-sm text-text-muted mt-2">{{ contact.address }}</p>
            <p v-if="contact.phone" class="text-body-sm text-text-muted">{{ contact.phone }}</p>
            <a
              :href="`mailto:${contact.email}`"
              class="text-body-sm text-navy underline hover:text-gold break-all"
            >
              {{ contact.email }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
