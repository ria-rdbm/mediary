// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
  },
  {
    // Account data must be cached per user: build keys with useQueryKey()
    // instead of a bare array so one account's cache is never served to another.
    files: ["src/**/*.{ts,tsx}"],
    ignores: [
      "src/hooks/useProfile.ts", // key already contains userId
      "src/hooks/useLifetimePrice.ts", // global, not account data
      "src/context/EntitlementProvider.tsx", // key already contains userId
    ],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Property[key.name='queryKey'] > ArrayExpression",
          message: "Use useQueryKey() so the query key is scoped to the signed-in user.",
        },
      ],
    },
  },
]);
