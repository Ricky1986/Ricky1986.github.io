<script setup>
import { useI18n } from 'vue-i18n'
import { links } from '../data/site'
import { linksHidden } from '../composables/useLinksVisibility'

const { t } = useI18n()
</script>

<template>
  <section class="wrap section" id="links" :hidden="linksHidden">
    <div class="section-head" v-reveal>
      <p class="kicker">06 / Links</p>
      <h2>{{ t('links.title') }}</h2>
      <p class="section-desc">{{ t('links.desc') }}</p>
    </div>

    <div class="links-grid">
      <a v-for="link in links" :key="link.url" class="link-card" :href="link.url" target="_blank"
        rel="noopener noreferrer" v-reveal>
        <span>
          <span class="link-name">{{ link.name }}</span>
          <span class="link-domain">{{ link.domain }}</span>
        </span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M5 11 11 5M6 5h5v5" />
        </svg>
      </a>
    </div>
  </section>
</template>

<style scoped>
.links-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.link-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 18px 20px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  transition: border-color .25s ease, background .25s ease, transform .25s ease;
}

.link-card:hover {
  border-color: rgba(62, 224, 143, .28);
  background: #111111;
  transform: translateY(-2px);
}

.link-name {
  display: block;
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.link-domain {
  display: block;
  margin-top: 2px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--dim);
}

.link-card svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: var(--dim);
  transition: color .2s ease, transform .2s ease;
}

.link-card:hover svg {
  color: var(--accent);
  transform: translate(1px, -1px);
}

@media (max-width: 980px) {
  .links-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 720px) {
  .links-grid {
    grid-template-columns: 1fr;
  }
}
</style>
