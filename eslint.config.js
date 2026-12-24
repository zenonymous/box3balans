import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

const CONTRACT_TYPES_ONLY = "The contract holds types only: `type` and `interface`, no values (ADR 0014).";

export default tseslint.config(
  { ignores: ["**/dist/**", "**/dist-demo/**", "**/node_modules/**", "**/.data/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
  },
  {
    files: ["server/**/*.ts"],
    languageOptions: { globals: globals.node },
  },
  {
    // The server reaches the internet only through fetch, which lib/net.ts guards with its list of
    // destinations (docs/privacy.md). Other ways out would go around that list.
    files: ["server/src/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            "http",
            "https",
            "net",
            "tls",
            "dgram",
            "http2",
            "undici",
            "axios",
            "got",
            "node-fetch",
            "ws",
          ].flatMap((name) =>
            [name, `node:${name}`].map((n) => ({
              name: n,
              message: "Use fetch: it only reaches the destinations in server/src/lib/net.ts.",
            })),
          ),
        },
      ],
    },
  },
  {
    // The API's types (docs/adr/0014-api-types-in-een-eigen-workspace.md): types only, so an import of
    // the contract compiles away and the runtime image doesn't need it. A plain import would stay in
    // the output and fail at runtime.
    files: ["server/**/*.ts", "web/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@box3balans/contract",
              allowTypeImports: true,
              message: "Use `import type`: the contract holds types only (ADR 0014).",
            },
          ],
          patterns: [
            {
              // A path into the workspace would get around the rule above.
              regex: "^(\\.\\./)+contract(/|$)",
              message: "Import the contract as @box3balans/contract, with `import type` (ADR 0014).",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          // `import()` stays in the output: there is nothing to load at runtime.
          selector: "ImportExpression[source.value=/^@box3balans\\/contract/]",
          message: "Use `import type`: the contract holds types only (ADR 0014).",
        },
      ],
    },
  },
  {
    // The contract itself: types and nothing else, and none of server's or web's code. Its files only
    // import each other, so it can't come to depend on either side.
    files: ["contract/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              // ./… only, and no .. anywhere: ./a/../../server would climb out.
              regex: "^(?!\\./)|\\.\\.",
              message: "The contract imports only its own files (./…), nothing from server, web or a package.",
            },
          ],
        },
      ],
      "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports" }],
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Program > :not(ImportDeclaration, ExportNamedDeclaration, ExportAllDeclaration, TSTypeAliasDeclaration, TSInterfaceDeclaration)",
          message: CONTRACT_TYPES_ONLY,
        },
        {
          selector:
            "ExportNamedDeclaration > :matches(VariableDeclaration, FunctionDeclaration, TSDeclareFunction, ClassDeclaration, TSEnumDeclaration, TSModuleDeclaration, TSImportEqualsDeclaration)",
          message: CONTRACT_TYPES_ONLY,
        },
      ],
    },
  },
  {
    // Node scripts; screenshots.js also runs functions inside the page (puppeteer's evaluate).
    files: ["scripts/**/*.js"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    files: ["web/**/*.{ts,tsx,js}"],
    languageOptions: { globals: globals.browser },
    plugins: { "react-hooks": reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-empty": ["error", { allowEmptyCatch: true }],
      // The code allows `any` (API responses in tests, parsed exports), so these would only repeat that.
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-return": "off",
      // Fastify handlers are async by convention, with or without an await inside.
      "@typescript-eslint/require-await": "off",
      // React event handlers may be async; a forgotten promise anywhere else is still an error.
      "@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: { attributes: false } }],
    },
  },
  // Plain JavaScript files (this config, web/public/theme.js) aren't part of a TypeScript project.
  { files: ["**/*.js"], extends: [tseslint.configs.disableTypeChecked] },
);
