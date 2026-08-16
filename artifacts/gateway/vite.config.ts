// Vite Configuration for Bubbly World Gateway
// Optimized for Replit deployment
// Based on Next.js deploy-replit best practices

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
  },
  
  // Server configuration for Replit
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: false, // Allow Replit to assign different port if needed
  },
  
  // Build optimizations for Replit
  build: {
    target: "node20", // Target Node.js 20 runtime on Replit
    outDir: ".output",
    emptyOutDir: true,
  },
});
