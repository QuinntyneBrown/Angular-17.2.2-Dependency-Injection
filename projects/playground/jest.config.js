module.exports = {
  displayName: 'playground',
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['../../setup-jest.ts'],
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ],
  },
  globalSetup: 'jest-preset-angular/global-setup',
  testEnvironment: 'jsdom',
  collectCoverageFrom: ['src/**/*.ts', '!src/main.ts'],
  coverageDirectory: '../../coverage/playground',
  testMatch: ['<rootDir>/src/**/*.spec.ts'],
  moduleNameMapper: {
    '^@spacex/components$': '<rootDir>/../../projects/components/src/public-api.ts',
    '^@spacex/components/(.*)$': '<rootDir>/../../projects/components/src/$1',
  },
};
