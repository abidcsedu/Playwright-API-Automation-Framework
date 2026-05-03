import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

const environment = process.env.ENVIRONMENT || "staging";
const envCandidates = [
  path.resolve(__dirname, "env/.env"),
  path.resolve(__dirname, `env/.env.${environment}`),
];
const envPath = envCandidates.find((candidate) => fs.existsSync(candidate));
if (envPath) {
  dotenv.config({ path: envPath });
}


export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 3,
  reporter: [
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["json", { outputFile: "playwright-report/test-results.json" }],
    ["list"],
  ],
  use: {
    baseURL: process.env.BOOKER_BASE_URL || "https://restful-booker.herokuapp.com",
  },
  projects: [


    // API tests (no browser, no auth dependency)
    {
      name: "api",
      testMatch: ["**/*.spec.ts"],
    },
  ],
});
