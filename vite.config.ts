import { fileURLToPath } from "node:url";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    alias: [
      {
        find: "~",
        replacement: fileURLToPath(new URL("./app", import.meta.url)),
      },
      // The contact SDK has an optional Stripe dependency. Use its side-effect-free entry.
      { find: /^@stripe\/stripe-js$/, replacement: "@stripe/stripe-js/pure" },
    ],
  },
});
