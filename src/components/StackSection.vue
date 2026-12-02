<script setup>
import { useI18n } from 'vue-i18n'
import { useSite } from '../composables/useSite'

const { t } = useI18n()
const { stackGroups } = useSite()
</script>

<template>
  <section class="wrap section" id="stack">
    <div class="section-head" v-reveal>
      <p class="kicker">03 / Stack</p>
      <h2>{{ t('stack.title') }}</h2>
      <p class="section-desc">{{ t('stack.desc') }}</p>
    </div>

    <div class="stack-grid">
      <div v-for="group in stackGroups" :key="group.title" class="stack-group" v-reveal>
        <h3>{{ group.title }}</h3>
        <div class="chips">
          <span v-for="item in group.items" :key="item">{{ item }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.stack-group {
  padding: 20px 22px 22px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}

.stack-group h3 {
  margin-bottom: 13px;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--accent);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chips span {
  padding: 4px 9px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: rgba(255, 255, 255, .025);
  color: #c3cfdd;
  font-size: 12.5px;
}

@media (max-width: 980px) {
  .stack-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 720px) {
  .stack-grid {
    grid-template-columns: 1fr;
  }
}
</style>
