import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: "./src/index.ts",
      name: "BreadCrumbs",
      fileName: (format) => `bread-crumbs.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react-router-dom"],
      output: {
        globals: {
          react: "React",
          "react-router-dom": "ReactRouterDOM",
        },
      },
    },
  },
});
