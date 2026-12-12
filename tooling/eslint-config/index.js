// tooling/eslint-config/index.js
// TODO(you, stage 1): finish this preset. It is the cheapest architecture enforcement you will ever write.
//
// Required pieces:
//   1. typescript-eslint recommended-type-checked
//   2. @typescript-eslint/no-explicit-any  -> error (allow with an eslint-disable + reason + expiry)
//   3. import/no-cycle                     -> error (circular modules = design smell)
//   4. no-restricted-imports, per folder:
//        domain/**         -> forbid: @nestjs/*, *orm*, @atlas/platform-*, http, axios, pg
//        application/**    -> forbid: @nestjs/common/decorators/http/*, orm, express
//        api/**            -> forbid: ../../domain/entities/* (import application use-cases instead)
//      and forbid deep imports into another module: '../<other-module>/(domain|infrastructure)/*'
//   5. import/order + naming conventions from docs/03 (file/class suffixes)
//
// Then: pnpm lint must fail if someone violates the dependency law in docs/03-repo-architecture.md.

module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "import"],
  extends: ["eslint:recommended", "plugin:@typescript-eslint/recommended"],
  rules: {
    // TODO(you): fill in
  },
};
