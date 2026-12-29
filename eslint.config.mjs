import js from "@eslint/js"
import react from "eslint-plugin-react"
import globals from "globals"

export default [
  { ignores: ["public/", ".cache/"] },
  js.configs.recommended,
  {
    plugins: { react },
    languageOptions: {
      ecmaVersion: 2018,
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2015,
        Atomics: "readonly",
        SharedArrayBuffer: "readonly",
      },
    },
    rules: {
      "react/jsx-uses-react": 1,
      "react/jsx-uses-vars": 1,
    },
  },
]
