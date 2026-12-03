import { mountDemo } from '../../shared/harness'
import App from './App.vue'
import './style.css'
import 'vue-sonner/style.css'

void mountDemo({
  App,
  examples: import.meta.glob('./examples/*.vue'),
})
