import { onBeforeUnmount, ref } from 'vue'

export function useCopyEmail(value) {
  const copied = ref(0) // 0 默认 1 成功 -1 失败
  let timer

  function done(ok) {
    copied.value = ok ? 1 : -1
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = 0
    }, 1800)
  }

  function copy() {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(
        () => done(true),
        () => done(false)
      )
      return
    }

    const ta = document.createElement('textarea')
    ta.value = value
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch (e) {
      ok = false
    }
    document.body.removeChild(ta)
    done(ok)
  }

  onBeforeUnmount(() => clearTimeout(timer))

  return { copied, copy }
}
