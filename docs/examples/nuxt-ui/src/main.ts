import ui from '@nuxt/ui/vue-plugin'
import { createApp } from 'vue'
import App from './app.vue'
import './style.css'

createApp(App).use(ui)
  .mount('#app')
