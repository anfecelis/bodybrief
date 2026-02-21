import type { Config } from "jest";
import nextJest from "next/jest";

const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
    "^@components/(.*)$": "<rootDir>/components/$1",
    "^@lib/(.*)$": "<rootDir>/lib/$1",
    "^@types/(.*)$": "<rootDir>/types/$1",
    "^@hooks/(.*)$": "<rootDir>/hooks/$1",
    "^@mock/(.*)$": "<rootDir>/mock/$1"
  }
};

export default createJestConfig(config);
