import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES, saveLocale } from '../i18n'

export function useLocale() {
  const { locale } = useI18n()

  const nextLocale = computed(() => (locale.value === 'zh-CN' ? 'en' : 'zh-CN'))

  function setLocale(value) {
    if (!SUPPORTED_LOCALES.includes(value)) return
    locale.value = value
    saveLocale(value)
  }

  function toggleLocale() {
    setLocale(nextLocale.value)
  }

  return {
    locale,
    nextLocale,
    setLocale,
    toggleLocale,
  }
}
