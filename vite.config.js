import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // This repository is published as the GitHub Pages project site
  // https://adz1999.github.io/adz/ rather than a user site at "/".
  // The same build also keeps its public assets under the correct prefix.
  base: "/adz/",
  plugins: [react()],
  server: {
    allowedHosts: [".ngrok-free.dev", ".ngrok-free.app"],
    hmr: { clientPort: 443 },
  },
});
