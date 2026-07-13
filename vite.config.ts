import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const appSrc = path.resolve(__dirname, "frontend/src");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": appSrc,
    },
    tsconfigPaths: true,
  },
  publicDir: "frontend/public",
  server: {
    proxy: {
      "/api": "http://127.0.0.1:4000",
    },
  },
});
