import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";

export default defineConfig({
  extends: [core, react],
  ignorePatterns: core.ignorePatterns,
  overrides: [
    {
      files: ["src/components/ui/**/*.tsx"],
      rules: { "func-style": "off" },
    },
  ],
});
