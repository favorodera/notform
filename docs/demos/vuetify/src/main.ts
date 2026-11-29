import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { mountDemo } from '../../shared/harness'
import App from './App.vue'
import './style.css'

const vuetify = createVuetify({
  components,
  directives,
  theme: { defaultTheme: 'light' },
})

void mountDemo({
  App,
  examples: import.meta.glob('./examples/*.vue'),
  install(app) {
    app.use(vuetify)
  },
  onTheme(theme) {
    vuetify.theme.global.name.value = theme
  },
})
