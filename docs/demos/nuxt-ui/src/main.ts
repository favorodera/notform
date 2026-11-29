import ui from '@nuxt/ui/vue-plugin'
import { createMemoryHistory, createRouter } from 'vue-router'
import { mountDemo } from '../../shared/harness'
import App from './App.vue'
import './style.css'

// Memory history keeps the router away from the URL hash, which names the example.
const router = createRouter({ history: createMemoryHistory(), routes: [] })

void mountDemo({
  App,
  examples: import.meta.glob('./examples/*.vue'),
  install(app) {
    app.use(router)
    app.use(ui)
  },
})
