import { defineConfig } from 'vite';

// El build se publica dentro de la web de juegos: E:\juegos\juegos\derrape
export default defineConfig({
  base: './',
  build: {
    outDir: '../../juegos/derrape',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 2000,
  },
  server: { port: 5174 },
  test: {
    include: ['tests/**/*.test.ts'],
    testTimeout: 120000,
  },
} as never);