import ui from '@nuxt/ui/vue-plugin'
import { createMemoryHistory, createRouter } from 'vue-router'
import { mountDemo } from '../../shared/harness'
import App from './App.vue'
import './style.css'

// Keep the router from changing the example hash.
const router = createRouter({ history: createMemoryHistory(), routes: [] })

void mountDemo({
  App,
  examples: import.meta.glob('./examples/*.vue'),
  install(app) {
    app.use(router)
    app.use(ui)
  },
})
