import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwind(),
    mode !== "android" &&
      VitePWA({
        registerType: "autoUpdate",
        manifest: {
          name: "PoliLink · Comunidad EPN",
          short_name: "PoliLink",
          lang: "es-EC",
          description:
            "Conoce estudiantes de la Poli y organiza actividades en el campus.",
          id: "./",
          start_url: "./",
          scope: "./",
          display: "standalone",
          theme_color: "#0b2a5b",
          background_color: "#f6f8fc",
          icons: [
            { src: "icon-192.png", sizes: "192x192", type: "image/png" },
            {
              src: "icon-512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any maskable",
            },
          ],
        },
        workbox: {
          globPatterns: ["**/*.{js,css,html,png,svg,woff2}"],
          navigateFallback: "index.html",
          cleanupOutdatedCaches: true,
        },
      }),
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "supabase", test: /node_modules\/@supabase/ },
            { name: "portraits", test: /node_modules\/@dicebear/ },
          ],
        },
      },
    },
  },
}));
