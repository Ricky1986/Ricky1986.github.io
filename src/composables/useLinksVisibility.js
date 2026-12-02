import { ref } from 'vue'

// 友情链接默认隐藏，可通过控制台 hideLinks() / links() / toggleLinks() 切换
export const linksHidden = ref(true)

export function setLinksHidden(hidden) {
  linksHidden.value = hidden
  return hidden ? '友情链接已隐藏' : '友情链接已显示'
}

export function installLinksControls() {
  window.hideLinks = () => setLinksHidden(true)
  window.links = () => setLinksHidden(false)
  window.toggleLinks = () => setLinksHidden(!linksHidden.value)

  return () => {
    delete window.hideLinks
    delete window.links
    delete window.toggleLinks
  }
}
