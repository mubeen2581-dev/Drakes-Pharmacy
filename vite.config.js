import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// When the backend exists, requests to /api are proxied to it during development.
// Set VITE_DEV_API_PROXY in .env.local, e.g. http://localhost:4000
export default defineConfig(({ mode }) => {
  const proxyTarget = process.env.VITE_DEV_API_PROXY;
  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: proxyTarget ? { "/api": { target: proxyTarget, changeOrigin: true } } : undefined,
    },
    build: {
      rollupOptions: {
        output: { manualChunks: { three: ["three"], react: ["react", "react-dom", "react-router-dom"] } },
      },
    },
    define: { __APP_MODE__: JSON.stringify(mode) },
  };
});
