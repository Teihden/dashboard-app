import type { Linter } from "eslint";
import importX from "eslint-plugin-import-x";
import jsdoc, { configs as jsdocConfigs } from "eslint-plugin-jsdoc";
import jsxA11yX from "eslint-plugin-jsx-a11y-x";
import promisePlugin from "eslint-plugin-promise";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import reactX from "eslint-plugin-react-x";
import security from "eslint-plugin-security";
import globals from "globals";
import tseslint from "typescript-eslint";
import { fixupPluginRules } from "@eslint/compat";
import js from "@eslint/js";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import stylistic from "@stylistic/eslint-plugin";

const javascriptFiles = [ "**/*.{js,mjs,cjs,jsx,mjsx}" ];
const typescriptFiles = [ "**/*.{ts,mts,cts,tsx,mtsx}" ];
const typedFiles = [ "src/**/*.{ts,mts,cts,tsx,mtsx}", "*.config.{ts,mts,cts}", "*.d.ts", "scripts/**/*.{ts,mts,cts,tsx,mtsx}" ];
const frontendFiles = [ "src/**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx,mtsx}" ];
const jsxFiles = [ "src/**/*.{jsx,tsx,mjsx,mtsx}" ];
const nodeFiles = [ "*.config.{js,mjs,cjs,ts,mts,cts}", "scripts/**/*.{js,mjs,cjs,ts,mts,cts,tsx,mtsx}" ];

const eslintRules: Linter.RulesRecord = {
  ...js.configs.recommended.rules,
  curly: [ "error", "all" ],
  "no-console": [ "warn", { allow: [ "error" ] } ],
  "no-unused-vars": [ "error", { argsIgnorePattern: "^_" } ],
};

const stylisticPresetRules = stylistic.configs.customize({
  indent: 2,
  quotes: "double",
  semi: true,
  jsx: true,
  arrowParens: true,
  braceStyle: "1tbs",
  blockSpacing: true,
  quoteProps: "as-needed",
  commaDangle: "always-multiline",
  severity: "error",
}).rules as Linter.RulesRecord;

const stylisticRules: Linter.RulesRecord = {
  ...Object.fromEntries(Object.entries(stylisticPresetRules).filter(([ name ]) => !name.startsWith("@stylistic/jsx-"))),
  "@stylistic/arrow-spacing": "error",
  "@stylistic/brace-style": [ "error", "1tbs" ],
  "@stylistic/comma-dangle": [ "error", "always-multiline" ],
  "@stylistic/comma-spacing": [
    "error",
    {
      before: false,
      after: true,
    },
  ],
  "@stylistic/computed-property-spacing": [ "error", "never" ],
  "@stylistic/function-call-spacing": [ "error", "never" ],
  "@stylistic/indent": [
    "error",
    2,
    {
      SwitchCase: 1,
      offsetTernaryExpressions: true,
    },
  ],
  "@stylistic/key-spacing": [
    "error",
    {
      beforeColon: false,
      afterColon: true,
      mode: "strict",
    },
  ],
  "@stylistic/keyword-spacing": [
    "error",
    {
      before: true,
      after: true,
    },
  ],
  "@stylistic/list-style": [
    "error",
    {
      overrides: {
        "[]": { singleLine: { spacing: "always" } },
      },
    },
  ],
  "@stylistic/max-len": [
    "error",
    {
      code: 150,
      ignoreRegExpLiterals: true,
      ignoreStrings: true,
      ignoreTemplateLiterals: true,
      ignoreUrls: true,
      tabWidth: 2,
    },
  ],
  "@stylistic/new-parens": "error",
  "@stylistic/no-extra-semi": "error",
  "@stylistic/no-multi-spaces": "error",
  "@stylistic/no-whitespace-before-property": "error",
  "@stylistic/operator-linebreak": [ "error", "before", { overrides: { "|": "ignore" } } ],
  "@stylistic/padded-blocks": [
    "error",
    {
      classes: "always",
      switches: "never",
    },
    { allowSingleLineBlocks: false },
  ],
  "@stylistic/quotes": [ "error", "double", { avoidEscape: false } ],
  "@stylistic/rest-spread-spacing": [ "error", "never" ],
  "@stylistic/semi": [ "error", "always" ],
  "@stylistic/semi-spacing": "error",
  "@stylistic/space-infix-ops": "error",
  "@stylistic/switch-colon-spacing": "error",
  "@stylistic/template-curly-spacing": [ "error", "never" ],
  "@stylistic/wrap-regex": "error",
};

const jsxStylisticRules: Linter.RulesRecord = {
  ...Object.fromEntries(Object
    .entries(stylisticPresetRules)
    .filter(([ name ]) => name.startsWith("@stylistic/jsx-"))),
  "@stylistic/jsx-curly-brace-presence": [
    "error",
    {
      children: "ignore",
      propElementValues: "always",
      props: "always",
    },
  ],
  "@stylistic/jsx-curly-spacing": [
    "error",
    {
      allowMultiline: false,
      children: true,
      when: "never",
    },
  ],
  "@stylistic/jsx-equals-spacing": [ "error", "never" ],
  "@stylistic/jsx-pascal-case": [
    "error",
    {
      allowAllCaps: false,
      allowLeadingUnderscore: false,
      allowNamespace: true,
    },
  ],
  "@stylistic/jsx-self-closing-comp": [
    "error",
    {
      component: true,
      html: true,
    },
  ],
  "@stylistic/jsx-tag-spacing": [
    "error",
    {
      afterOpening: "never",
      beforeClosing: "never",
      beforeSelfClosing: "always",
      closingSlash: "never",
    },
  ],
};

const typescriptRules: Linter.RulesRecord = {
  "no-unused-vars": "off",
  "@typescript-eslint/consistent-type-imports": [
    "error",
    {
      disallowTypeAnnotations: false,
      fixStyle: "separate-type-imports",
      prefer: "type-imports",
    },
  ],
  "@typescript-eslint/naming-convention": [
    "error",
    {
      selector: "variable",
      format: [ "camelCase", "PascalCase", "UPPER_CASE" ],
    },
    {
      selector: "class",
      format: [ "PascalCase" ],
    },
    {
      selector: "typeAlias",
      format: [ "PascalCase" ],
      custom: {
        regex: "^T[A-Z]",
        match: true,
      },
    },
    {
      selector: "interface",
      format: [ "PascalCase" ],
      custom: {
        regex: "^I[A-Z]",
        match: true,
      },
    },
    {
      selector: "enum",
      format: [ "PascalCase" ],
      custom: {
        regex: "^(E)?[A-Z]",
        match: true,
      },
    },
    {
      selector: "enumMember",
      format: [ "PascalCase" ],
    },
    {
      selector: "typeParameter",
      format: [ "PascalCase" ],
    },
  ],
  "@typescript-eslint/no-import-type-side-effects": "error",
  "@typescript-eslint/no-unused-vars": [
    "error",
    {
      argsIgnorePattern: "^_",
      caughtErrorsIgnorePattern: "^_",
    },
  ],
};

const importRules: Linter.RulesRecord = {
  "import-x/consistent-type-specifier-style": [ "error", "prefer-top-level" ],
  "import-x/first": "error",
  "import-x/newline-after-import": [ "error", { count: 1 } ],
  "import-x/no-anonymous-default-export": "error",
  "import-x/no-cycle": "error",
  "import-x/no-duplicates": "error",
  "import-x/no-named-as-default": "off",
  "import-x/no-namespace": "off",
  "import-x/no-unresolved": "error",
};

const jsdocRules: Linter.RulesRecord = {
  "jsdoc/require-description": "error",
  "jsdoc/require-jsdoc": [
    "error",
    {
      require: {
        ArrowFunctionExpression: false,
        ClassDeclaration: true,
        ClassExpression: false,
        FunctionDeclaration: true,
        FunctionExpression: false,
        MethodDefinition: true,
      },
    },
  ],
  "jsdoc/tag-lines": [
    "warn",
    "never",
    {
      startLines: 1,
      startLinesWithNoTags: 0,
      endLines: 0,
    },
  ],
};

const reactRules: Linter.RulesRecord = {
  ...reactX.configs.recommended.rules,
  "react-x/no-children-map": "off",
  "react-x/no-children-to-array": "off",
  "react-x/no-clone-element": "off",
  "react-x/no-create-ref": "off",
  "react-x/no-unstable-context-value": "warn",
  "react-x/no-unnecessary-use-prefix": "off",
  "react-x/no-use-context": "off",
};

const reactHooksRules: Linter.RulesRecord = {
  ...reactHooks.configs.flat.recommended.rules,
};

const reactRefreshRules: Linter.RulesRecord = {
  ...reactRefresh.configs.recommended.rules,
};

const accessibilityRules: Linter.RulesRecord = {
  ...jsxA11yX.configs.recommended.rules,
};

const securityRules: Linter.RulesRecord = {
  ...security.configs.recommended.rules,
  "security/detect-object-injection": "off",
};

const promise = promisePlugin as unknown as NonNullable<Linter.Config["plugins"]>[string] & {
  configs: {
    "flat/recommended": {
      rules: Linter.RulesRecord;
    };
  };
};

const promiseRules: Linter.RulesRecord = {
  ...promise.configs["flat/recommended"].rules,
};

const commonPlugins = {
  "@stylistic": stylistic,
  "import-x": importX,
  jsdoc,
  promise,
  security,
};

const commonRules: Linter.RulesRecord = {
  ...eslintRules,
  ...stylisticRules,
  ...importRules,
  ...securityRules,
  ...promiseRules,
};

const commonSettings = {
  "import-x/internal-regex": "^@",
  "import-x/resolver": {
    node: {
      extensions: [ ".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx", ".mts", ".cts", ".json" ],
    },
    typescript: {
      // Vite provides this exact virtual ID; the PWA package exports its declaration.
      alias: { "virtual:pwa-register$": [ "vite-plugin-pwa/vanillajs" ] },
      alwaysTryTypes: true,
      project: "./tsconfig.json",
    },
  },
} satisfies Linter.Config["settings"];

const config: Linter.Config[] = [
  {
    name: "ignores",
    ignores: [
      "node_modules/",
      "build/",
      "dist/",
      "public/",
      "assets/",
      ".temp/",
      ".cache/",
    ],
  },
  {
    name: "common",
    files: [ ...javascriptFiles, ...typescriptFiles ],
    plugins: commonPlugins,
    rules: commonRules,
    settings: commonSettings,
    languageOptions: {
      ecmaVersion: "latest",
      parserOptions: {
        ecmaFeatures: { impliedStrict: true },
      },
    },
  },
  {
    name: "javascript-jsdoc",
    files: javascriptFiles,
    rules: { ...jsdocConfigs["flat/recommended"].rules, ...jsdocRules },
  },
  ...tseslint.configs.strictTypeChecked.map((preset) => ({
    ...preset,
    files: typedFiles,
  })),
  ...tseslint.configs.stylisticTypeChecked.map((preset) => ({
    ...preset,
    files: typedFiles,
  })),
  {
    name: "typescript",
    files: typedFiles,
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      ...typescriptRules,
      ...jsdocConfigs["flat/recommended-typescript"].rules,
      ...jsdocRules,
    },
  },
  {
    name: "frontend",
    files: frontendFiles,
    languageOptions: { globals: globals.browser },
    rules: {
      "no-restricted-globals": [ "error", ...Object.keys(globals.node).filter((name) => !(name in globals.browser)) ],
    },
  },
  {
    name: "node-tooling",
    files: nodeFiles,
    languageOptions: { globals: globals.node },
  },
  {
    name: "react",
    files: frontendFiles,
    plugins: {
      "react-hooks": fixupPluginRules(reactHooks as never),
      "react-x": fixupPluginRules(reactX),
    },
    rules: { ...reactRules, ...reactHooksRules },
  },
  {
    name: "jsx",
    files: jsxFiles,
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { "jsx-a11y-x": fixupPluginRules(jsxA11yX) },
    rules: { ...jsxStylisticRules, ...accessibilityRules },
  },
  {
    name: "react-refresh",
    files: jsxFiles,
    plugins: { "react-refresh": reactRefresh },
    rules: reactRefreshRules,
  },
  {
    name: "json",
    files: [ "**/*.json" ],
    plugins: { json },
    language: "json/json",
  },
  {
    name: "typescript-config-jsonc",
    files: [ "**/tsconfig*.json" ],
    language: "json/jsonc",
    languageOptions: { allowTrailingCommas: true },
  },
  {
    name: "markdown",
    files: [ "**/*.md" ],
    plugins: { markdown },
    language: "markdown/commonmark",
    processor: markdown.processors.markdown,
  },
  {
    name: "linter",
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },
];

export default config;
