<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <footer>
    <div class="wrap foot-inner">
      <span>© 2026 Ricky C.</span>
      <span>
        <a href="#top">{{ t('footer.backToTop') }}</a>
      </span>
    </div>
  </footer>
</template>

<style scoped>
footer {
  border-top: 1px solid var(--line);
  padding: 26px 0 40px;
}

.foot-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 24px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .05em;
  color: var(--dim);
}

.foot-inner a {
  color: var(--muted);
}

.foot-inner a:hover {
  color: var(--accent);
}
</style>
