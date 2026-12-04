<script setup>
import { computed } from 'vue'

const props = defineProps({
  project: { type: Object, required: true },
})

const shots = computed(() => {
  if (props.project.images && props.project.images.length) return props.project.images
  if (props.project.image) {
    return [{
      src: props.project.image,
      alt: props.project.imageAlt || props.project.title,
      href: props.project.links && props.project.links.length ? props.project.links[0].url : undefined,
    }]
  }
  return []
})
</script>

<template>
  <article class="project" :class="{ 'has-shot': shots.length, 'has-gallery': shots.length > 1 }" v-reveal>
    <div class="project-top">
      <span class="idx">{{ project.idx }}</span>
      <div>
        <h3>{{ project.title }}</h3>
        <p class="project-role">{{ project.role }}</p>
      </div>
      <div class="project-side">
        <div v-if="project.links && project.links.length" class="project-links">
          <a v-for="link in project.links" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer">
            {{ link.label }}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M5 11 11 5M6 5h5v5" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    <div class="project-body">
      <div class="project-main">
        <p class="project-desc">{{ project.desc }}</p>
        <div class="stats">
          <span v-for="stat in project.stats" :key="stat" class="stat" v-html="stat"></span>
        </div>
        <div class="tags">
          <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
      <figure v-if="shots.length" class="project-shots" :class="{ 'is-multi': shots.length > 1 }">
        <a v-for="shot in shots" :key="shot.src" class="project-shot" :href="shot.href" target="_blank"
          rel="noopener noreferrer">
          <img :src="shot.src" :alt="shot.alt || project.title" loading="lazy" decoding="async" />
        </a>
      </figure>
    </div>
  </article>
</template>

<style scoped>
.project {
  position: relative;
  padding: 28px 30px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: linear-gradient(180deg, #0b0b0b, #070707);
  transition: border-color .25s ease, transform .25s ease, box-shadow .25s ease;
}

.project:hover {
  border-color: rgba(62, 224, 143, .28);
  transform: translateY(-3px);
  box-shadow: 0 22px 50px rgba(0, 0, 0, .35);
}

.project-top {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: start;
  gap: 18px;
}

/* 有截图时，文字与截图并排，截图不独占一行 */
.project.has-shot .project-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  align-items: start;
  gap: 26px;
}

/* 多图并排时，文字变窄，图片区占剩余宽度 */
.project.has-gallery .project-body {
  grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
}

.project-main {
  min-width: 0;
}

.project-side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.idx {
  padding-top: 3px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--dim);
  letter-spacing: .08em;
}

h3 {
  font-size: 20px;
  line-height: 1.35;
  letter-spacing: -.01em;
  font-weight: 700;
}

.project-role {
  margin-top: 3px;
  font-size: 12.5px;
  color: var(--muted);
}

.project-desc {
  margin-top: 14px;
  max-width: 74ch;
  color: var(--body);
  font-size: 14.5px;
  line-height: 1.8;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px 16px;
}

.project-links a {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--mono);
  font-size: 12.5px;
  color: var(--accent);
  border-bottom: 1px solid var(--accent-line);
  transition: border-color .2s ease, color .2s ease;
}

.project-links a:hover {
  color: #6ff0b2;
  border-color: var(--accent);
}

.project-links svg {
  width: 12px;
  height: 12px;
}

.project-shots {
  display: grid;
  gap: 10px;
  margin: 14px 0 0;
}

.project-shots.is-multi {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
}

.project-shot {
  display: block;
  border-radius: 10px;
  transition: transform .2s ease;
}

.project-shot[href]:hover {
  transform: translateY(-2px);
}

.project-shot img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--surface-2);
  box-shadow: 0 14px 36px rgba(0, 0, 0, .32);
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.stat {
  padding: 5px 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: rgba(255, 255, 255, .02);
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}

.stat :deep(b) {
  color: var(--accent);
  font-weight: 600;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}

.tag {
  padding: 3px 9px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--muted);
  font-size: 12px;
  white-space: nowrap;
}

@media (max-width: 980px) {
  .project.has-shot .project-body {
    display: block;
  }

  .project-shot img {
    max-width: 520px;
  }
}

@media (max-width: 560px) {
  .project-shots.is-multi {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .project {
    padding: 22px 20px;
  }

  .project-top {
    grid-template-columns: auto 1fr;
  }

  .project-top .project-side {
    grid-column: 2;
    align-items: flex-start;
  }
}
</style>
