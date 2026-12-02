import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

// 内容型文案（数组 / 带 HTML 的段落）用 tm 取当前语言的原始 message，
// 并显式依赖 locale，保证切换语言后 computed 重新求值。
export function useSite() {
  const { tm, locale } = useI18n()

  function section(key) {
    return computed(() => {
      void locale.value
      return tm(key)
    })
  }

  return {
    nav: section('nav'),
    metrics: section('hero.metrics'),
    heroLede: section('hero.lede'),
    projects: section('work.projects'),
    moreProjects: section('work.moreProjects'),
    crafts: section('craft.cards'),
    habits: section('habits.items'),
    stackGroups: section('stack.groups'),
  }
}
