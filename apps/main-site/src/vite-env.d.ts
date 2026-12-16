/// <reference types="vite/client" />

declare global {
  interface Window {
    ScholarMeshActions?: Record<
      string,
      (args: Record<string, unknown>) => unknown
    >;
    __nsweb?: {
      engine: { run: (text: string) => Promise<unknown> };
      trace: unknown;
    };
  }
}

export {};
