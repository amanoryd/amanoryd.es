import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
  { ignores: ["dist", "node_modules", ".netlify"] },

  // Código del frontend (React en el navegador)
  {
    files: ["**/*.{js,jsx}"],
    ignores: ["netlify/**"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: "18.3" },
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,
      "react/prop-types": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    },
  },

  // Funciones serverless de Netlify (Node.js)
  {
    files: ["netlify/functions/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: globals.node,
    },
    rules: {
      ...js.configs.recommended.rules,
    },
  },

  // Utilidades que se ejecutan en el navegador y leen process.env
  {
    files: ["src/utils/analytics.js"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  // Punto de entrada: no necesita Fast Refresh
  {
    files: ["index.jsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
];