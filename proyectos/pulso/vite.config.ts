import { defineConfig } from 'vite';

// El build se publica dentro de la web de juegos: E:\juegos\juegos\pulso
export default defineConfig({
  base: './',
  build: {
    outDir: '../../juegos/pulso',
    emptyOutDir: true,
    target: 'es2022',
  },
  server: { port: 5173 },
  test: {
    include: ['tests/**/*.test.ts'],
    testTimeout: 120000,
  },
} as never);
