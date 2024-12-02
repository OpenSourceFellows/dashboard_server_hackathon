/** @type {import('ts-jest').JestConfigWithTsJest} */

export default {
  preset: 'ts-jest',
  testEnvironment: 'node',
  verbose: true,
  globalSetup: '<rootDir>/.jest/jest.global-setup.ts',
  setupFilesAfterEnv: ['<rootDir>/.jest/jest.setup.ts'],
  globalTeardown: '<rootDir>/.jest/jest.global-teardown.ts',
  preset: 'ts-jest/presets/default-esm',
  transform: {
    '^.+\\.ts?$': ['ts-jest', { useESM: true }],
  },
  moduleNameMapper: {
    '@/(.*)': '<rootDir>/src/$1',
    '@db/(.*)': '<rootDir>/src/db/$1',
    '@lib/(.*)': '<rootDir>/src/lib/$1',
    '@routes/(.*)$': '<rootDir>/src/routes/$1',
    '@logger': '<rootDir>/src/lib/logger/winston.ts',
  },
  transformIgnorePatterns: ['<rootDir>/node_modules/'],
  modulePathIgnorePatterns: ['<rootDir>/dist/'], // Ignore build artifacts
};
