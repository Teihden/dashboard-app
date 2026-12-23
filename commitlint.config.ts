import type { UserConfig } from "@commitlint/types";
import { RuleConfigSeverity } from "@commitlint/types";

const Configuration: UserConfig = {
  extends: [ "@commitlint/config-conventional" ],
  rules: {
    "type-enum": [
      RuleConfigSeverity.Error,
      "always",
      [
        "build",
        "chore",
        "ci",
        "docs",
        "feat",
        "fix",
        "perf",
        "ref",
        "revert",
        "style",
        "test",
      ],
    ],
    "header-max-length": [ RuleConfigSeverity.Error, "always", 100 ],
    "header-full-stop": [ RuleConfigSeverity.Error, "never", "." ],
    "subject-empty": [ RuleConfigSeverity.Error, "never" ],
    "subject-full-stop": [ RuleConfigSeverity.Error, "never", "." ],
  },
};

export default Configuration;
