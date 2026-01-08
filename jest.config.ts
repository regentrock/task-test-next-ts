import nextJest from "next/jest";

const createJestConfig = nextJest({
  dir: "./"
});

export default createJestConfig({
  setupFilesAfterEnv: ["./jest.setup.ts"],
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1"
  }
});
