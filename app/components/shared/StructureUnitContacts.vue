<script setup lang="ts">
import type { StructureUnitContacts } from '~/utils/structureContent'

/** Dean, address and social links for a unit. Shown beside every tab. */
const props = defineProps<{
  contacts: StructureUnitContacts
  kind: 'institute' | 'faculty' | 'department' | 'chair'
  /** Свій підпис над ПІБ керівника, коли жоден зі стандартних за `kind` не підходить (Центр цифровізації). */
  headLabel?: string
}>()

const { t } = useSafeI18nWithRouter()
const { localized } = useLocalizedField()

const headTitle = computed(() => {
  if (props.headLabel) return props.headLabel
  const own = localized(props.contacts, 'headLabel')
  if (own) return own
  if (props.kind === 'institute') return t('university.structure.unit.directorTitle')
  if (props.kind === 'department') return t('university.structure.unit.headTitle')
  if (props.kind === 'chair') return t('university.structure.unit.chairTitle')
  return t('university.structure.unit.deanTitle')
})

const dean = computed(() => localized(props.contacts, 'dean'))

/** Кафедра хореографії дала два номери — поле лишається одним рядком, показуємо їх окремо. */
const phones = computed(() =>
  (props.contacts.phone ?? '')
    .split(/[,;]/)
    .map(value => value.trim())
    .filter(Boolean),
)
const position = computed(() => localized(props.contacts, 'position'))
const address = computed(() => localized(props.contacts, 'address'))

/** Everyone besides the head, each with their own number. */
const staff = computed(() =>
  (props.contacts.staff ?? []).map(person => ({
    name: localized(person, 'name'),
    position: localized(person, 'position'),
    phone: person.phone?.trim() || '',
  })),
)

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`
}

const socials = computed(() =>
  [
    { key: 'facebook', url: props.contacts.facebook, label: 'Facebook' },
    { key: 'instagram', url: props.contacts.instagram, label: 'Instagram' },
  ].filter(entry => Boolean(entry.url)),
)

const hasAny = computed(() =>
  Boolean(
    dean.value || address.value || props.contacts.phone || props.contacts.email
    || staff.value.length || socials.value.length,
  ),
)
</script>

<template>
  <!-- Card only — sticky positioning lives on the parent sidebar stack in StructureUnitPage. -->
  <div
    v-if="hasAny"
    class="bg-off-white border border-border rounded-16 p-5"
  >
    <h2 class="font-playfair text-lg font-bold text-navy mb-4">
      {{ t('university.structure.unit.contactsTitle') }}
    </h2>

    <div v-if="dean" class="mb-4">
      <div class="text-[11px] font-semibold tracking-wider uppercase text-text-muted mb-1">
        {{ headTitle }}
      </div>
      <img
        v-if="contacts.photo"
        :src="contacts.photo"
        :alt="dean"
        loading="lazy"
        class="block w-40 max-w-full rounded-12 my-2"
      >
      <a
        v-if="contacts.deanUrl"
        :href="contacts.deanUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="text-navy font-semibold hover:text-gold transition-colors duration-280"
      >
        {{ dean }}
        <span class="sr-only">{{ t('common.opensInNewTab') }}</span>
      </a>
      <div v-else class="text-navy font-semibold">{{ dean }}</div>
      <div v-if="position" class="text-body-sm text-text-muted mt-0.5">{{ position }}</div>
      <a
        v-if="contacts.phone && staff.length"
        :href="telHref(contacts.phone)"
        class="text-body-sm text-navy hover:text-gold transition-colors duration-280"
      >
        {{ contacts.phone }}
      </a>
    </div>

    <!--
      Список співробітників іде під керівником і забирає собі телефони: коли в кожного свій
      номер, спільний рядок «Телефон» унизу лише плутає, тож він лишається тільки там, де
      списку немає.
    -->
    <ul v-if="staff.length" class="mb-4 flex flex-col gap-3 list-none m-0 p-0">
      <li v-for="person in staff" :key="person.name">
        <div class="text-navy font-semibold">{{ person.name }}</div>
        <div v-if="person.position" class="text-body-sm text-text-muted mt-0.5">
          {{ person.position }}
        </div>
        <a
          v-if="person.phone"
          :href="telHref(person.phone)"
          class="text-body-sm text-navy hover:text-gold transition-colors duration-280"
        >
          {{ person.phone }}
        </a>
      </li>
    </ul>

    <dl class="space-y-3 text-body-sm">
      <div v-if="address">
        <dt class="text-[11px] font-semibold tracking-wider uppercase text-text-muted mb-0.5">
          {{ t('university.structure.unit.addressLabel') }}
        </dt>
        <!-- A manifest address may carry its own line break, so «к. 103» is not orphaned (аспірантура). -->
        <dd class="text-navy whitespace-pre-line">{{ address }}</dd>
      </div>
      <div v-if="phones.length && !staff.length">
        <dt class="text-[11px] font-semibold tracking-wider uppercase text-text-muted mb-0.5">
          {{ t('university.structure.unit.phoneLabel') }}
        </dt>
        <dd v-for="phone in phones" :key="phone">
          <a :href="`tel:${phone.replace(/[^+\d]/g, '')}`" class="text-navy hover:text-gold transition-colors duration-280">
            {{ phone }}
          </a>
        </dd>
      </div>
      <div v-if="contacts.email">
        <dt class="text-[11px] font-semibold tracking-wider uppercase text-text-muted mb-0.5">
          {{ t('university.structure.unit.emailLabel') }}
        </dt>
        <dd>
          <a :href="`mailto:${contacts.email}`" class="text-navy break-all hover:text-gold transition-colors duration-280">
            {{ contacts.email }}
          </a>
        </dd>
      </div>
    </dl>

    <div v-if="socials.length" class="mt-4 pt-4 border-t border-border">
      <div class="text-[11px] font-semibold tracking-wider uppercase text-text-muted mb-2">
        {{ t('university.structure.unit.socialsTitle') }}
      </div>
      <ul class="flex flex-wrap gap-2">
        <li v-for="social in socials" :key="social.key">
          <a
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-block px-3 py-1 rounded-100 text-body-sm border border-border text-navy no-underline hover:border-navy transition-colors duration-280"
          >
            {{ social.label }}
            <span class="sr-only">{{ t('common.opensInNewTab') }}</span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>
