import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import chatPreview from './chat-preview.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), chatPreview],
  build: {
    outDir: 'dist', // Ensure this matches your desired output directory
  },
});
