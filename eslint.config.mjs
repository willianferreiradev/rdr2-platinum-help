import sort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";
import angular from "@angular-eslint/eslint-plugin";
import template from "@angular-eslint/eslint-plugin-template";
import parser from "@angular-eslint/template-parser";

export default [
  { ignores: ["dist/**", "coverage/**", ".angular/**"] },
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ["src/**/*.ts"],
  })),
  {
    files: ["src/**/*.ts"],
    plugins: {
      "simple-import-sort": sort,
      "@stylistic": stylistic,
      "@angular-eslint": angular,
    },
    rules: {
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            ["^@angular/"],
            ["^@?\\w"],
            ["^@(app|componentes|core|services|i18n|data)/", "^\\."],
            ["^\\u0000"],
          ],
        },
      ],
      "no-duplicate-imports": "error",
      "simple-import-sort/exports": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../*", "../**"],
              message: "Use an alias for imports outside the current folder.",
            },
          ],
        },
      ],
      "@stylistic/lines-between-class-members": [
        "error",
        {
          enforce: [
            { blankLine: "always", prev: "method", next: "*" },
            { blankLine: "always", prev: "field", next: "method" },
          ],
        },
      ],
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "import", next: "*" },
        { blankLine: "any", prev: "import", next: "import" },
        { blankLine: "always", prev: "function", next: "function" },
      ],
      "@angular-eslint/no-empty-lifecycle-method": "error",
      "@angular-eslint/no-input-rename": "error",
    },
  },
  {
    files: ["src/**/*.html"],
    languageOptions: { parser },
    plugins: { "@angular-eslint/template": template },
    rules: {
      "@angular-eslint/template/banana-in-box": "error",
      "@angular-eslint/template/no-negated-async": "error",
      "@angular-eslint/template/eqeqeq": "error",
    },
  },
];
