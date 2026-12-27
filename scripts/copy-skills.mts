import { cpSync } from 'node:fs'

// Runs in `prepack` of each package, because npm only publishes files inside the package folder.
cpSync(new URL('../.agents/skills', import.meta.url), 'skills', { recursive: true })
