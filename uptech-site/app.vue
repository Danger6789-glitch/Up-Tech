<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const { locale } = useI18n()
onMounted(() => {
  if (import.meta.client) {
    document.documentElement.setAttribute('lang', locale.value)
  }
})
watch(locale, (lang) => {
  if (import.meta.client) {
    document.documentElement.setAttribute('lang', lang)
  }
})
</script>
