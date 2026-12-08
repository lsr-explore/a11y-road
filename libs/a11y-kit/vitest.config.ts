import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    root: __dirname,
    globals: true,
    environment: 'jsdom',
    reporters: ['tree'],
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      thresholds: { perFile: true, statements: 90, branches: 90, functions: 90, lines: 90 },
      provider: 'v8',
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      reportsDirectory: '../../coverage/libs/a11y-kit',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.{test,spec}.{ts,tsx}', 'src/test-setup.ts', 'src/**/*.stories.{ts,tsx}'],
    },
  },
});
