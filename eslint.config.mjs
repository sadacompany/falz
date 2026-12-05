import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Existing lint debt (314 errors on master when CI was added, 5 Dec 2026): these rules stay visible as
  // warnings so CI can gate on everything else. Turn each back to "error" once its warnings reach zero.
  // - no-explicit-any / no-unused-vars: 277 hits, mostly in tests and fixtures.
  // - react-hooks/* React Compiler rules (new in eslint-plugin-react-hooks 7): advisory refactors, 46 hits.
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/incompatible-library": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // generated test reports committed to the repo
    "playwright-report/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
