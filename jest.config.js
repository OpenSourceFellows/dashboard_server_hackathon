/** @type {import('ts-jest').JestConfigWithTsJest} */

export default {
  preset: "ts-jest",
  testEnvironment: "node",
  globalSetup: "<rootDir>/.jest/jest.global-setup.ts",
  setupFilesAfterEnv: ["<rootDir>/.jest/jest.setup.ts"],
  globalTeardown: "<rootDir>/.jest/jest.global-teardown.ts",
  transform: {
    "^.+\\.ts?$": "ts-jest",
  },
  moduleNameMapper: {
    "@/(.*)": "<rootDir>/src/$1",
    "@db/(.*)": "<rootDir>/src/db/$1",
    "@routes/(.*)$": "<rootDir>/src/routes/$1",
  },
  transformIgnorePatterns: ["<rootDir>/node_modules/"],
  modulePathIgnorePatterns: ["<rootDir>/dist/"], // Ignore build artifacts
};
