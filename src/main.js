import { createApp } from 'vue'
import App from './App.vue'
import reveal from './directives/reveal'
import { i18n } from './i18n'
import './styles/base.css'

createApp(App).use(i18n).directive('reveal', reveal).mount('#app')
