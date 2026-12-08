// Sync object
const config = {
  verbose: true,
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "\\.css$": "<rootDir>/src/tests/fileMock.cjs",
    "\\.svg$": "<rootDir>/src/tests/fileMock.cjs",
  },
};

module.exports = config;
