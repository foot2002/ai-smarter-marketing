import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { componentTagger } from "lovable-tagger";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // GitHub Pages: https://foot2002.github.io/ai-smarter-marketing/
  base: mode === "production" ? "/ai-smarter-marketing/" : "/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  optimizeDeps: {
    force: true, // 504 Outdated Optimize Dep 방지: 매번 의존성 재최적화
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    // GitHub Pages: 서브 경로 접근 시(index 제외) 404 → 404.html 로 서빙되므로, 404.html = index.html 로 SPA 라우팅 동작
    mode === "production" && {
      name: "copy-404",
      closeBundle() {
        const out = path.resolve(__dirname, "dist");
        const idx = path.join(out, "index.html");
        const f404 = path.join(out, "404.html");
        if (fs.existsSync(idx)) fs.copyFileSync(idx, f404);
      },
    },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
