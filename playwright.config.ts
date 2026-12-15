import { defineConfig } from "@playwright/test";

// Memakai Microsoft Edge yang sudah terpasang (tanpa mengunduh browser). Jalankan `npm run build` dulu.
export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  use: {
    baseURL: "http://localhost:3100",
    channel: "msedge",
    viewport: { width: 360, height: 740 },
  },
  webServer: {
    command: "npm run start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
