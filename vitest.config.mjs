import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      reporter: ['html'],
      include: ['src/**/*.ts'],
      exclude: ['**/*.test.ts', '**/index.ts'],
      thresholds: {
        branches: 81,
        functions: 81,
        lines: 81,
        statements: 81,
      },
    },
    environmentOptions: {
      jsdom: {
        url: 'http://www.test.com/',
      },
    },
  },
});
