import vue from "@vitejs/plugin-vue";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const certsDir = path.resolve(__dirname, "../api/certs");

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    https: {
      cert: fs.readFileSync(path.join(certsDir, "localhost.pem")),
      key: fs.readFileSync(path.join(certsDir, "localhost-key.pem")),
    },
  },
});
