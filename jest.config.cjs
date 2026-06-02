/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest/presets/default-esm', 
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    // Garante que o ts-jest processe tanto .ts quanto .js como módulos ES
    '^.+\\.(t|j)sx?$': [
      'ts-jest',
      {
        useESM: true,
      },
    ],
  },
  moduleNameMapper: {
    // Remove a extensão .js dos imports internos para o Jest não se confundir
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};