<script setup>
import { useI18n } from 'vue-i18n'
import { useSite } from '../composables/useSite'
import TerminalCard from './TerminalCard.vue'

const { t } = useI18n()
const { metrics, heroLede } = useSite()
</script>

<template>
  <section class="wrap hero" id="top">
    <div v-reveal>
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span>{{ t('hero.eyebrow') }}</p>
      <h1>
        Ricky C.
        <span class="cn">{{ t('hero.cnName') }}</span>
      </h1>
      <p class="lede" v-html="heroLede"></p>
      <div class="cta-row">
        <a class="btn primary" href="#work">
          {{ t('hero.ctaWork') }}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
      <div class="metrics">
        <div v-for="metric in metrics" :key="metric.label" class="metric">
          <span class="num">{{ metric.num }}<em>{{ metric.unit }}</em></span>
          <span class="label">{{ metric.label }}</span>
        </div>
      </div>
    </div>

    <TerminalCard class="reveal" v-reveal />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.06fr .94fr;
  align-items: center;
  gap: 56px;
  padding-top: 88px;
  padding-bottom: 80px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--accent);
}

.eyebrow .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px rgba(62, 224, 143, .13);
  animation: pulse 2.6s ease-out infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(62, 224, 143, .35);
  }

  70% {
    box-shadow: 0 0 0 8px rgba(62, 224, 143, 0);
  }

  100% {
    box-shadow: 0 0 0 0 rgba(62, 224, 143, 0);
  }
}

h1 {
  margin-top: 20px;
  font-size: clamp(44px, 5.6vw, 64px);
  line-height: 1.06;
  letter-spacing: -.025em;
  font-weight: 700;
}

h1 .cn {
  display: block;
  margin-top: 12px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: .3em;
  color: var(--dim);
}

.lede {
  margin-top: 24px;
  max-width: 54ch;
  font-size: 15.5px;
  line-height: 1.85;
  color: var(--body);
}

.lede strong {
  color: var(--text);
  font-weight: 600;
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-top: 46px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.metric .num {
  display: block;
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -.02em;
  color: var(--text);
}

.metric .num em {
  font-style: normal;
  font-size: 12px;
  font-weight: 500;
  color: var(--muted);
  margin-left: 2px;
}

.metric .label {
  display: block;
  margin-top: 2px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--dim);
}

@media (max-width: 980px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 44px;
    padding-top: 64px;
    padding-bottom: 64px;
  }
}

@media (max-width: 720px) {
  .metrics {
    grid-template-columns: repeat(2, 1fr);
    gap: 18px 12px;
  }
}

@media (max-width: 420px) {
  h1 {
    font-size: 40px;
  }
}
</style>
