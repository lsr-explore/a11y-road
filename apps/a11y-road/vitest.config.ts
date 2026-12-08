/// <reference types="vitest" />

import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(__dirname, 'src') },
      {
        find: '@a11y-road/a11y-kit',
        replacement: path.resolve(__dirname, '../../libs/a11y-kit/src/index.ts'),
      },
      {
        find: /^@a11y-road\/a11y-ui$/,
        replacement: path.resolve(__dirname, '../../libs/a11y-ui/src/index.ts'),
      },
      {
        find: '@a11y-road/a11y-ui',
        replacement: path.resolve(__dirname, '../../libs/a11y-ui/src'),
      },
    ],
  },
  test: {
    root: __dirname,
    globals: true,
    environment: 'jsdom',
    reporters: ['tree'],
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      thresholds: { statements: 90, branches: 90, functions: 90, lines: 90 },
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      reportsDirectory: '../../coverage/apps/a11y-road',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.{test,spec}.{ts,tsx}',
        'src/**/test-setup.ts',
        'src/app/layout.tsx',
        'src/**/*.stories.{ts,tsx}',
      ],
    },
  },
});
