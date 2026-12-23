import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Builds into one index.html that can be opened or hosted anywhere.
export default defineConfig({ plugins: [react(), viteSingleFile()] })
