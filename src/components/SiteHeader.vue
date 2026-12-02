<script setup>
import { useI18n } from 'vue-i18n'
import { useSite } from '../composables/useSite'
import { useLocale } from '../composables/useLocale'
import { linksHidden } from '../composables/useLinksVisibility'

const { t } = useI18n()
const { nav } = useSite()
const { locale, toggleLocale } = useLocale()
</script>

<template>
  <header class="site-head">
    <div class="wrap head-inner">
      <a class="brand" href="#top" :aria-label="t('common.brandAria')">
        <span>{ }</span> Ricky C.
      </a>
      <nav class="navlinks" :aria-label="t('common.mainNav')">
        <a v-for="item in nav" :key="item.href" :href="item.href">{{ item.label }}</a>
        <a href="#links" :hidden="linksHidden">{{ t('common.linksLabel') }}</a>
      </nav>
      <div class="head-actions">
        <button class="lang-btn" type="button" :aria-label="t('common.switchLanguage')"
          :title="t('common.switchLanguage')" @click="toggleLocale">
          {{ locale === 'zh-CN' ? 'EN' : '中文' }}
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-head {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid var(--line);
  background: rgba(0, 0, 0, .78);
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  backdrop-filter: blur(14px) saturate(1.4);
}

.head-inner {
  display: flex;
  align-items: center;
  gap: 28px;
  height: 68px;
  padding-left: 0;
  padding-right: 0;
}

.brand {
  font-weight: 700;
  letter-spacing: .04em;
}

.brand span {
  color: var(--accent);
  font-family: var(--mono);
}

.navlinks {
  display: flex;
  gap: 24px;
  margin-left: auto;
  color: var(--muted);
  font-size: 13px;
}

.navlinks a:hover {
  color: var(--accent);
}

.head-actions {
  display: flex;
  align-items: center;
  gap: 9px;
}

.lang-btn {
  padding: 7px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .06em;
  cursor: pointer;
  transition: border-color .2s ease, color .2s ease, background .2s ease;
}

.lang-btn:hover {
  border-color: var(--accent-line);
  color: var(--text);
  background: rgba(62, 224, 143, .05);
}

@media (max-width: 720px) {
  .navlinks {
    display: none;
  }

  .head-actions {
    margin-left: auto;
  }
}
</style>
