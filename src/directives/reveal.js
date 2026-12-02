let observer

function getObserver() {
  if (observer || !('IntersectionObserver' in window)) return observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  )
  return observer
}

export default {
  created(el) {
    // 先挂上 reveal（初始隐藏），再由 IntersectionObserver 加 in 触发过渡
    el.classList.add('reveal')
  },
  mounted(el) {
    const io = getObserver()
    if (!io) {
      el.classList.add('in')
      return
    }
    io.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
