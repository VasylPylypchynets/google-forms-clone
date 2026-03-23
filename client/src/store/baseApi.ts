import { createApi } from "@reduxjs/toolkit/query/react";
import { request, ClientError } from "graphql-request";

interface GraphQLBaseQueryArgs {
  body?: string;
  document?: string | { toString(): string };
  variables?: Record<string, unknown>;
}

const graphqlBaseQuery =
  ({ baseUrl }: { baseUrl: string }) =>
  async ({ body, document, variables }: GraphQLBaseQueryArgs) => {
    const query = body ?? (document != null ? document.toString() : undefined);

    if (!query) {
      return { error: { status: 400, data: "No GraphQL query provided" } };
    }

    try {
      const result = await request(baseUrl, query, variables);
      return { data: result };
    } catch (error) {
      if (error instanceof ClientError) {
        return {
          error: {
            status: error.response.status,
            data: error.message,
          },
        };
      }
      return {
        error: {
          status: 500,
          data: (error as Error).message,
        },
      };
    }
  };

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: graphqlBaseQuery({ baseUrl: "http://localhost:4000/graphql" }),
  tagTypes: ["Forms"],
  endpoints: () => ({}),
});
