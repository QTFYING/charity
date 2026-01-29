import js from "@eslint/js";
import prettierConfig from "eslint-config-prettier";
import eslintPluginVue from "eslint-plugin-vue";
import tseslint from "typescript-eslint";
import parserVue from "vue-eslint-parser";

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ["**/node_modules/**", "**/dist/**", "**/.bun/**"],
  },

  // Base JS Configuration
  js.configs.recommended,

  // TypeScript Configuration
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,vue}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        sourceType: "module",
      },
    },
  },

  // Vue Configuration
  ...eslintPluginVue.configs["flat/recommended"],
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: parserVue,
      parserOptions: {
        parser: tseslint.parser, // Parse TS inside Vue
        sourceType: "module",
      },
    },
  },

  // Prettier Integration (must be last)
  prettierConfig,
];
