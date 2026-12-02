<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="mini" v-reveal>
    <h4>{{ project.title }}</h4>
    <p class="mini-role">{{ project.role }}</p>
    <p>{{ project.desc }}</p>
    <div class="tags">
      <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
    </div>
  </article>
</template>

<style scoped>
.mini {
  padding: 20px 22px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  transition: border-color .25s ease, background .25s ease;
}

.mini:hover {
  border-color: rgba(62, 224, 143, .22);
  background: #111111;
}

h4 {
  font-size: 15px;
  font-weight: 600;
}

.mini-role {
  margin-top: 2px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .06em;
  color: var(--dim);
  text-transform: uppercase;
}

p {
  margin-top: 10px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.tag {
  padding: 3px 9px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--muted);
  font-size: 12px;
  white-space: nowrap;
}
</style>
