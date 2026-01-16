import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    include: ['**/*.spec.ts', '**/*.integration-spec.ts'],
    environment: 'node',
  },
  resolve: {
    alias: {
      '@core': path.resolve(__dirname, './src/core'),
      '@common': path.resolve(__dirname, './src/common'),
      '@infra': path.resolve(__dirname, './src/infra'),
      '@infrastructure': path.resolve(__dirname, './src/infrastructure'),
      '@modules': path.resolve(__dirname, './src/modules'),
    },
  },
  plugins: [
    swc.vite({
      module: { type: 'es6' },
    }),
  ],
});
