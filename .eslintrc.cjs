module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
  ],
  ignorePatterns: ["dist"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  settings: { react: { version: "detect" } },
  rules: {
    "react/prop-types": "off",
    "react/no-unescaped-entities": "off",
    // Les éléments three.js utilisent des attributs inconnus du DOM
    "react/no-unknown-property": "off",
    // Simple conseil, pas une erreur : ne doit pas bloquer un déploiement
    "react-hooks/exhaustive-deps": "off",
  },
};
