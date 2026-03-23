import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "http://localhost:4000/graphql",
  documents: ["src/graphql/**/*.graphql"],
  generates: {
    "src/store/generated.ts": {
      plugins: ["typescript", "typescript-operations", "typescript-rtk-query"],
      config: {
        importBaseApiFrom: "./baseApi",
        importBaseApiName: "baseApi",
        exportHooks: true,
        documentMode: "documentNode",
      },
    },
  },
};
export default config;
