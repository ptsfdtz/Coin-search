import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";

const cloudflarePages = process.env.CF_PAGES === "1";

export default defineConfig({
  base: process.env.BASE_URL?.trim() || (cloudflarePages ? "/" : "/Coin-search/"),
  // Older Pages projects may still publish Create React App's build/ directory.
  build: cloudflarePages ? { rollupOptions: { output: [{}, { dir: "build" }] } } : undefined,
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
