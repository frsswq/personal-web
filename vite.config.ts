import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  build: { rolldownOptions: { input: ["index.html", "about.html"] } },
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
});
