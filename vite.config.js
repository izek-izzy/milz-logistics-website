import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/milz-logistics-website/",
  plugins: [react()],
});
