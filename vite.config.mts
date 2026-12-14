import { defineConfig } from 'vitest/config'; 
export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    globals: true,
    environment: 'node',
    clearMocks: true,
    restoreMocks: true,
    setupFiles: ['./test/setup.ts'],
  },
});