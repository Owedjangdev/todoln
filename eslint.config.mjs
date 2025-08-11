// eslint.config.mjs
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // C'est ici que l'on ajoute les chemins à ignorer
    ignores: [
      "node_modules/",
      "src/generated/",
      ".next/",
      "dist/",
      "public/",
    ],
  },
];

export default eslintConfig;