<script setup lang="ts">
/** Оголошення про «Зимовий вступ» з переходом на його сторінку. Оформлення — як у її шапки. */
const { t, localePath } = useSafeI18nWithRouter()

useHead({
  link: [{ rel: 'stylesheet', href: '/brand/winter-admission/kyiv-type-sans.css' }],
})
</script>

<template>
  <NuxtLink
    :to="localePath('/admissions/winter-admission')"
    class="block rounded-16 bg-gradient-to-br from-[#0045ff] via-[#0045ff] to-[#4cb4e7] p-6 sm:p-8 no-underline transition-shadow duration-280 hover:shadow-lg"
  >
    <span class="flex items-center gap-4">
      <img
        src="/brand/winter-admission/mon-logo-white.svg"
        alt="Міністерство освіти і науки України"
        class="h-6 sm:h-8 w-auto"
        width="178"
        height="32"
      >
      <img
        src="/brand/winter-admission/zv-logo-white.png"
        alt="Зимовий вступ"
        class="h-10 sm:h-12 w-auto"
        width="156"
        height="56"
      >
    </span>
    <span class="zv-black block mt-7 text-3xl sm:text-4xl uppercase leading-[1.05] text-white">
      {{ t('admissions.winter.title') }}
    </span>
    <span class="zv-regular block mt-4 max-w-xl text-base text-white/90">
      {{ t('admissions.winter.subtitle') }}
    </span>
    <span class="mt-6 flex flex-wrap gap-3">
      <span class="zv-black rounded-full bg-[#d3da47] px-5 py-2 text-sm text-black">
        {{ t('admissions.winter.applyDates') }}
      </span>
      <span class="zv-black rounded-full bg-white px-5 py-2 text-sm text-[#0045ff]">
        {{ t('admissions.winter.studyDates') }}
      </span>
    </span>
  </NuxtLink>
</template>
