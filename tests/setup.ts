import '@testing-library/jest-dom';
import { afterAll, afterEach, beforeAll } from 'vitest';

// Mock environment variables for testing
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:test@localhost:5432/ai_academy_test';

// Clean up after each test
afterEach(() => {
  // Reset any mocks
});

// Global setup
beforeAll(() => {
  // Setup code that runs once before all tests
});

// Global teardown
afterAll(() => {
  // Cleanup code that runs once after all tests
});
