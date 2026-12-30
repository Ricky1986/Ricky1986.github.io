<script setup>
import { useI18n } from 'vue-i18n'
import { useSite } from '../composables/useSite'
import ProjectCard from './ProjectCard.vue'
import MiniCard from './MiniCard.vue'

const { t } = useI18n()
const { projects, moreProjects } = useSite()
</script>

<template>
  <section class="wrap section" id="work">
    <div class="section-head" v-reveal>
      <p class="kicker">01 / Selected Work</p>
      <h2>{{ t('work.title') }}</h2>
      <p class="section-desc">{{ t('work.desc') }}</p>
    </div>

    <div class="projects">
      <ProjectCard v-for="project in projects" :key="project.idx" :project="project" />
    </div>

    <h3 class="more-title" v-reveal>{{ t('work.moreTitle') }}</h3>
    <div class="more-grid">
      <MiniCard v-for="project in moreProjects" :key="project.title" :project="project" />
    </div>
  </section>
</template>

<style scoped>
.projects {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 980px) {
  .projects {
    grid-template-columns: 1fr;
  }
}

.more-title {
  margin: 48px 0 18px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: var(--dim);
  font-weight: 500;
}

.more-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

@media (max-width: 980px) {
  .more-grid {
    grid-template-columns: 1fr;
  }
}
</style>
