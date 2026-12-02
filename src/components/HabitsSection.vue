<script setup>
import { useI18n } from 'vue-i18n'
import { useSite } from '../composables/useSite'

const { t } = useI18n()
const { habits } = useSite()
</script>

<template>
  <section class="wrap section" id="habits">
    <div class="section-head" v-reveal>
      <p class="kicker">04 / Principles</p>
      <h2>{{ t('habits.title') }}</h2>
    </div>

    <div class="habits">
      <div v-for="habit in habits" :key="habit.num" class="habit" v-reveal>
        <b>{{ habit.num }}</b>
        <p v-html="habit.text"></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.habits {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.habit {
  display: flex;
  gap: 16px;
  padding: 22px 24px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}

.habit b {
  flex-shrink: 0;
  padding-top: 3px;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
}

.habit p {
  color: var(--body);
  font-size: 14px;
  line-height: 1.75;
}

.habit p :deep(strong) {
  color: var(--text);
  font-weight: 600;
}

@media (max-width: 720px) {
  .habits {
    grid-template-columns: 1fr;
  }
}
</style>
