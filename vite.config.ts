import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('node_modules/three/')) {
            return 'three-vendor';
          }
          if (
            norm.includes('/src/engine/') ||
            (norm.includes('/src/core/') &&
              !norm.endsWith('/cad_browser_exporter.ts') &&
              !norm.endsWith('/capture_bridge.ts'))
          ) {
            return 'cad-engine';
          }
          return undefined;
        },
      },
    },
  },
});
