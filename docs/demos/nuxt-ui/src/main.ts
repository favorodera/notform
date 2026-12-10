import ui from '@nuxt/ui/vue-plugin'
import { mountDemo } from '../../shared/harness'
import App from './App.vue'
import './style.css'

void mountDemo({
  App,
  install(app) {
    app.use(ui)
  },
})
