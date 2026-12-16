import { App } from "./script.js";

export const registerActions = (actions) => {
  actions.register({
    name: "search_demo_opportunities",
    description:
      "Search the peer site's public fictional demo records by optional keyword. Returns only the labelled sample catalogue; no profile is read.",
    effect: "read",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", maxLength: 80 } },
      additionalProperties: false,
    },
    execute: async (args) => ({
      label: "DEMO FIXTURE ONLY",
      opportunities: await App.page.search(args.query ?? ""),
    }),
  });
};
