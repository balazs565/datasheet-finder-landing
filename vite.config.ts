import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      // Main entry is the "interactive datasheet" design; /classic.html keeps
      // the original SaaS-style landing page as a fallback.
      input: {
        main: `${root}index.html`,
        classic: `${root}classic.html`,
      },
      output: {
        // Keep the heavy 3D stack out of the critical path — it is lazy-loaded.
        manualChunks: {
          three: ['three', '@react-three/fiber'],
        },
      },
    },
  },
});
