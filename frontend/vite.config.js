import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Forward /todos API calls to backend — no CORS issues
      "/todos": "http://localhost:3001",
    },
  },
});
