<script setup>
import { useI18n } from 'vue-i18n'
import wechatQr from '../assets/wechat-qr.png'

const { t } = useI18n()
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
            <path d="M8 14s4.5-3.6 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 10.4 8 14 8 14Z" />
            <circle cx="8" cy="6.5" r="1.5" />
          </svg>
          <span>{{ t('contact.location') }}</span>
        </p>
      </div>
      <figure class="contact-wechat">
        <img
          class="wechat-qr"
          :src="wechatQr"
          :alt="t('contact.wechatAlt')"
          width="180"
          height="180"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          <span class="wechat-title">{{ t('contact.wechat') }}</span>
          <span class="wechat-hint">{{ t('contact.wechatHint') }}</span>
        </figcaption>
      </figure>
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

.contact-wechat {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}

.wechat-qr {
  width: 180px;
  height: 180px;
  padding: 9px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 14px 40px rgba(0, 0, 0, .45);
}

.contact-wechat figcaption {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wechat-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
}

.wechat-hint {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .05em;
  color: var(--dim);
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
}
</style>
