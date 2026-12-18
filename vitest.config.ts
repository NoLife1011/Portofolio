import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "~": fileURLToPath(new URL("./app", import.meta.url)) },
  },
  test: {
    include: ["tests/{unit,components,integration}/**/*.test.{ts,tsx}"],
    environment: "node",
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: [
        "app/lib/{content,seo}.ts",
        "app/features/contact/contact.validation.ts",
        "app/features/contact/contact.service.ts",
        "app/features/contact/components/FormspreeContactForm.tsx",
        "scripts/generate-seo.ts",
      ],
      thresholds: { statements: 80, branches: 80, functions: 80, lines: 80 },
    },
  },
});
