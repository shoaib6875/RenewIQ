import { build } from 'vite'
import viteConfig from './vite.config.js'

// Import the project config directly so Vite does not need to bundle the config file first.
await build({ ...viteConfig, root: process.cwd(), configFile: false })
