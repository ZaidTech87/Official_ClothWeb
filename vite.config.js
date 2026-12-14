import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Different port from the admin dashboard (5173) so both can run together.
  server: { port: 5174 },
});
