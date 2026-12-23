import type { Config } from "stylelint";
import { propertyGroups } from "stylelint-config-clean-order";

const patternRegex = "^[a-z0-9]+(-[a-z0-9]+)*(__([a-z0-9]+(-[a-z0-9]+)*))?(--([a-z0-9]+(-[a-z0-9]+)*))?$";
const propertiesOrder = propertyGroups.map((properties) => ({
  emptyLineBefore: "never",
  noEmptyLineBetween: true,
  properties,
}));

const config = {
  extends: [
    "stylelint-config-standard",
    "@stylistic/stylelint-config",
    "stylelint-config-clean-order",
  ],
  plugins: [
    "@stylistic/stylelint-plugin",
    "stylelint-order",
  ],
  rules: {
    // Order & Structure
    "order/order": [
      "dollar-variables",
      "custom-properties",
      "declarations",
      "at-rules",
      "at-variables",
      "less-mixins",
      "rules",
    ],
    "order/properties-order": [
      propertiesOrder,
      {
        emptyLineBeforeUnspecified: "never",
        severity: "warning",
        unspecified: "bottomAlphabetical",
      },
    ],

    // Quality
    "declaration-block-no-redundant-longhand-properties": true,
    "declaration-no-important": true,
    "no-duplicate-selectors": true,
    "shorthand-property-no-redundant-values": true,

    // Descending
    "no-descending-specificity": [ true, { ignore: [ "selectors-within-list" ] } ],

    // Empty lines
    "at-rule-empty-line-before": [
      "always",
      {
        except: [ "first-nested" ],
        ignoreAtRules: [ "import" ],
      },
    ],
    "comment-empty-line-before": null,
    "custom-property-empty-line-before": null,
    "declaration-empty-line-before": "never",
    "rule-empty-line-before": [ "always", { except: [ "first-nested", "after-single-line-comment" ] } ],

    // Color
    "color-named": "never",

    // Invalid
    "function-calc-no-unspaced-operator": true,
    "no-invalid-double-slash-comments": true,

    // Notation
    "font-weight-notation": "numeric",

    // Length
    "length-zero-no-unit": true,
    "@stylistic/max-line-length": 150,
    "@stylistic/number-leading-zero": "never",

    // Pattern
    "custom-media-pattern": [ patternRegex ],
    "keyframes-name-pattern": [ patternRegex ],
    "custom-property-pattern": [ patternRegex ],
    "selector-class-pattern": [ patternRegex ],
  },
} satisfies Config;

export default config;
