import { defineConfig } from "eslint/config";
import pluginPrettier from "eslint-plugin-prettier";
import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    languageOptions: { globals: globals.browser },
    ignores: [".next/**/*"],
    plugins: {
      "simple-import-sort": simpleImportSort,
      react: pluginReact,
      prettier: pluginPrettier,
      "@typescript-eslint": tseslint.plugin,
      "react-hooks": pluginReactHooks,
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "simple-import-sort/imports": "error",
      "react-hooks/exhaustive-deps": "off",
      "react-hooks/rules-of-hooks": "error",
      "prettier/prettier": ["error"],
    },
  },
  tseslint.configs.recommended,
]);
