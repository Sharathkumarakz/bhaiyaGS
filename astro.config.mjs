import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    server: {
        allowedHosts: [
          'localhost',
          '127.0.0.1',
          'returns-recommendation-assess-web.trycloudflare.com' // your tunnel host
        ]
      }
  },
});