import { mountDemo } from '../../shared/harness'
import App from './App.vue'
import './style.css'

void mountDemo({
  App,
  examples: import.meta.glob('./examples/*.vue'),
})
