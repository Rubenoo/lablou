import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import svgr from "vite-plugin-svgr";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  resolve: {
    alias: {
      "~bootstrap": path.resolve(import.meta.dirname, "node_modules/bootstrap"),
      "@assets": path.resolve(import.meta.dirname, "public/assets"),
    },
  },
  plugins: [react(), svgr()],
});
