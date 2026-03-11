const path = require('path');

module.exports = {
  displayName: 'components',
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
    '!' + path.join(__dirname, 'src/public-api.ts'),
  ],
  coverageDirectory: path.join(__dirname, '../../coverage/components'),
  roots: [path.join(__dirname, 'src')],
  testMatch: ['**/*.spec.ts'],
  moduleNameMapper: {
    '@spacex/components': path.join(__dirname, 'src/public-api.ts'),
  },
};
