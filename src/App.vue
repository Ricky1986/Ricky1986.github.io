<script setup>
import { onMounted, onUnmounted, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import WorkSection from './components/WorkSection.vue'
import CraftSection from './components/CraftSection.vue'
import HabitsSection from './components/HabitsSection.vue'
import StackSection from './components/StackSection.vue'
import ContactSection from './components/ContactSection.vue'
import LinksSection from './components/LinksSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { installLinksControls } from './composables/useLinksVisibility'

const { t, locale } = useI18n()

let uninstallLinksControls

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// 语言切换时同步 <html lang>、标题与分享信息
watchEffect(() => {
  document.documentElement.setAttribute('lang', locale.value)
  document.title = t('meta.title')
  setMeta('name', 'description', t('meta.description'))
  setMeta('property', 'og:title', t('meta.ogTitle'))
  setMeta('property', 'og:description', t('meta.ogDescription'))
})

onMounted(() => {
  uninstallLinksControls = installLinksControls()
})

onUnmounted(() => {
  uninstallLinksControls?.()
})
</script>

<template>
  <a class="skip" href="#main">{{ t('common.skip') }}</a>

  <SiteHeader />

  <main id="main">
    <HeroSection />
    <WorkSection />
    <CraftSection />
    <HabitsSection />
    <StackSection />
    <ContactSection />
    <LinksSection />
  </main>

  <SiteFooter />
</template>
