<script setup>
import { useI18n } from 'vue-i18n'
import { useSite } from '../composables/useSite'

const { t } = useI18n()
const { crafts } = useSite()
</script>

<template>
  <section class="wrap section" id="craft">
    <div class="section-head" v-reveal>
      <p class="kicker">02 / Engineering</p>
      <h2>{{ t('craft.title') }}</h2>
      <p class="section-desc">{{ t('craft.desc') }}</p>
    </div>

    <div class="craft-grid">
      <article v-for="craft in crafts" :key="craft.num" class="craft-card" v-reveal>
        <span class="craft-num">{{ craft.num }}</span>
        <h3>{{ craft.title }}</h3>
        <p>{{ craft.desc }}</p>
        <ul>
          <li v-for="item in craft.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.craft-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.craft-card {
  padding: 24px 24px 26px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  transition: border-color .25s ease, background .25s ease;
}

.craft-card:hover {
  border-color: rgba(62, 224, 143, .22);
  background: #111111;
}

.craft-card .craft-num {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .1em;
  color: var(--accent);
  text-transform: uppercase;
}

.craft-card h3 {
  margin-top: 10px;
  font-size: 17px;
  letter-spacing: -.01em;
  font-weight: 600;
}

.craft-card p {
  margin-top: 8px;
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.75;
}

.craft-card ul {
  margin-top: 12px;
  padding-left: 17px;
  color: var(--body);
  font-size: 13px;
  line-height: 1.7;
}

.craft-card li + li {
  margin-top: 4px;
}

@media (max-width: 980px) {
  .craft-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 720px) {
  .craft-grid {
    grid-template-columns: 1fr;
  }
}
</style>
