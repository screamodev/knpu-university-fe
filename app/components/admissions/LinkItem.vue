<script setup lang="ts">
import type { AdmissionsLink } from '~/utils/admissionsCommittee'

/**
 * Один пункт структури вступної кампанії: `row` — рядок на всю ширину з позначкою «Посилання»,
 * `tile` — плитка з крапкою. Без адреси пункт лишається звичайним текстом.
 */
const props = defineProps<{ item: AdmissionsLink; variant: 'row' | 'tile' }>()

const { t, localePath } = useSafeI18nWithRouter()
const { assetUrl } = useDirectus()

const external = computed(() =>
  props.item.asset ? assetUrl(props.item.asset) ?? undefined : props.item.href,
)

const tag = computed(() => {
  if (props.item.path) return resolveComponent('NuxtLink')
  return external.value ? 'a' : 'div'
})

const attrs = computed(() => {
  if (props.item.path) return { to: localePath(props.item.path) }
  return external.value ? { href: external.value, target: '_blank', rel: 'noopener noreferrer' } : {}
})

const linked = computed(() => Boolean(props.item.path || external.value))
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="flex gap-3 h-full rounded-12 border border-border bg-white px-5 no-underline"
    :class="[
      variant === 'row' ? 'items-center py-3' : 'items-start py-4',
      linked ? 'transition-colors duration-280 hover:border-gold' : '',
    ]"
  >
    <span v-if="variant === 'tile'" class="w-2 h-2 rounded-full bg-gold shrink-0 mt-2" aria-hidden />
    <span class="flex-1 min-w-0 text-body text-navy" :class="variant === 'row' && linked ? 'font-medium' : ''">
      {{ item.title }}
      <span v-if="external" class="sr-only">{{ t('common.opensInNewTab') }}</span>
    </span>
    <span
      v-if="variant === 'row' && linked"
      class="shrink-0 px-2.5 py-0.5 rounded bg-gold/15 text-body-sm text-gold font-medium whitespace-nowrap"
    >
      {{ t('documents.externalLink') }}
    </span>
  </component>
</template>
