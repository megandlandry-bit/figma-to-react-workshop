import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      compositions: path.resolve(__dirname, "./vendor/sds/src/ui/compositions"),
      data: path.resolve(__dirname, "./vendor/sds/src/data"),
      hooks: path.resolve(__dirname, "./vendor/sds/src/ui/hooks"),
      icons: path.resolve(__dirname, "./vendor/sds/src/ui/icons"),
      images: path.resolve(__dirname, "./vendor/sds/src/ui/images"),
      layout: path.resolve(__dirname, "./vendor/sds/src/ui/layout"),
      primitives: path.resolve(__dirname, "./vendor/sds/src/ui/primitives"),
      utils: path.resolve(__dirname, "./vendor/sds/src/ui/utils"),
    },
  },
  server: {
    port: 8000,
  },
});
