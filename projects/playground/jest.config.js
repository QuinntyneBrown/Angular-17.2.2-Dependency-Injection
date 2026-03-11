const path = require('path');

module.exports = {
  displayName: 'playground',
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: path.join(__dirname, 'tsconfig.spec.json'),
        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ],
  },
  testEnvironment: 'jsdom',
  collectCoverageFrom: [
    path.join(__dirname, 'src/**/*.ts'),
    '!' + path.join(__dirname, 'src/main.ts'),
  ],
  coverageDirectory: path.join(__dirname, '../../coverage/playground'),
  roots: [path.join(__dirname, 'src')],
  testMatch: ['**/*.spec.ts'],
  moduleNameMapper: {
    '^@spacex/components$': path.join(__dirname, '../components/src/public-api.ts'),
    '^@spacex/components/(.*)$': path.join(__dirname, '../components/src/$1'),
  },
};
