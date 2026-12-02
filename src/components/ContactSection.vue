<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { email } from '../data/site'
import { useCopyEmail } from '../composables/useCopyEmail'

const { t } = useI18n()
const { copied, copy } = useCopyEmail(email)
const copyLabel = computed(() =>
  copied.value === 1 ? t('contact.copied') : copied.value === -1 ? t('contact.copyFailed') : t('contact.copy')
)
</script>

<template>
  <section class="wrap section" id="contact">
    <div class="contact-panel" v-reveal>
      <div>
        <p class="kicker">05 / Contact</p>
        <h2>{{ t('contact.title') }}</h2>
        <p>{{ t('contact.desc') }}</p>
        <p class="contact-note">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M2 4h12v8H2z" />
            <path d="m2 4 6 5 6-5" />
          </svg>
          <span>{{ email }} · {{ t('contact.location') }}</span>
        </p>
      </div>
      <div class="contact-links">
        <a class="btn primary" :href="`mailto:${email}`">
          {{ t('contact.send') }}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
        <button class="btn" type="button" @click="copy">{{ copyLabel }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-panel {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 40px 44px;
  border: 1px solid var(--line-strong);
  border-radius: 18px;
  background:
    radial-gradient(600px 220px at 88% -10%, rgba(62, 224, 143, .13), transparent 62%),
    linear-gradient(180deg, #0b0b0b, #060606);
  overflow: hidden;
}

.contact-panel h2 {
  margin-top: 8px;
  font-size: clamp(24px, 2.8vw, 30px);
}

.contact-panel p {
  margin-top: 10px;
  max-width: 52ch;
  color: var(--muted);
  font-size: 14px;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  flex-shrink: 0;
}

.contact-note {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--dim);
}

.contact-note svg {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}

@media (max-width: 720px) {
  .contact-panel {
    flex-direction: column;
    align-items: flex-start;
    padding: 28px 24px;
  }

  .contact-links {
    width: 100%;
  }
}
</style>
