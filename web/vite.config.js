import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const shared = fileURLToPath(new URL("../shared", import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@shared": shared }
  },
  server: {
    fs: { allow: [".", shared] },
    // Im Dev-Modus /api an das lokale Backend weiterleiten
    proxy: { "/api": "http://127.0.0.1:3001" }
  },
  preview: {
    proxy: { "/api": "http://127.0.0.1:3001" }
  }
});
