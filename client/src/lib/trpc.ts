import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { errorCategories, errorExamples } from "@shared/errorLibrary";

// Mocking the tRPC structure
export const trpc = {
  useUtils: () => {
    const queryClient = useQueryClient();
    return {
      auth: {
        me: {
          setData: () => {},
          invalidate: async () => {},
        },
      },
      learn: {
        getExamples: {
          invalidate: async () => {},
        },
      },
    };
  },
  auth: {
    me: {
      useQuery: () => ({
        data: null,
        isLoading: false,
        error: null,
        refetch: async () => ({ data: null }),
      }),
    },
    logout: {
      useMutation: () => ({
        mutateAsync: async () => ({ success: true }),
        isPending: false,
        error: null,
      }),
    },
  },
  code: {
    analyze: {
      useMutation: (options: any) => {
        return useMutation({
          mutationFn: async (input: any) => {
            console.log("Mock analysis for:", input);
            // Return a mock response
            return {
              explanation: "This is a static version of the app. AI analysis is disabled.",
              steps: ["To use AI features, you would need a backend server."],
              correctedCode: input.code,
              errorType: "StaticMode",
              severity: "info",
              tips: ["Check out the Learn section for common errors."],
              inlineErrors: [],
            };
          },
          ...options,
        });
      },
    },
    execute: {
      useMutation: (options: any) => {
        return useMutation({
          mutationFn: async (input: any) => {
            return {
              output: "Execution simulation is disabled in static mode.",
              error: "",
              exitCode: 0,
              executionTime: "0ms",
            };
          },
          ...options,
        });
      },
    },
  },
  learn: {
    getCategories: {
      useQuery: () => ({
        data: errorCategories,
        isLoading: false,
        error: null,
      }),
    },
    getExamples: {
      useQuery: (input: any) => {
        let filtered = errorExamples;
        if (input?.category && input.category !== "all") {
          filtered = filtered.filter((e) => e.category === input.category);
        }
        if (input?.difficulty && input.difficulty !== "all") {
          filtered = filtered.filter((e) => e.difficulty === input.difficulty);
        }
        if (input?.search) {
          const q = input.search.toLowerCase();
          filtered = filtered.filter(
            (e) =>
              e.title.toLowerCase().includes(q) ||
              e.description.toLowerCase().includes(q) ||
              e.language.toLowerCase().includes(q)
          );
        }
        return {
          data: filtered,
          isLoading: false,
          error: null,
        };
      },
    },
    getExample: {
      useQuery: (input: { id: string }) => ({
        data: errorExamples.find((e) => e.id === input.id) || null,
        isLoading: false,
        error: null,
      }),
    },
  },
};
