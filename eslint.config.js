const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const typescriptEslint = require("typescript-eslint");

module.exports = defineConfig([
  {
    ignores: ["dist/*", "node_modules/*", ".expo/*"],
  },
  ...expoConfig,
  ...typescriptEslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "react-native/no-inline-styles": "off",
    },
  },
]);
