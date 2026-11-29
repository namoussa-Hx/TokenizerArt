import { defineConfig } from "vite";

export default defineConfig({
  root: "frontend",
  server: {
    host: "localhost",
    fs: {
      allow: [".."]
    }
  }
});
