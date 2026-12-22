const CALLERS = ["http://localhost:5173"];

export const registerActions = (actions) => {
  actions.register({
    name: "search_demo_opportunities",
    description: "Search only this site's public fictional demo opportunity examples using an optional short keyword. No personal data is read or returned.",
    effect: "read",
    availability: "bridge",
    callerOrigins: CALLERS,
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", maxLength: 80 } },
      additionalProperties: false,
    },
    execute: async (args) => {
      const response = await fetch(new URL("../demo-opportunities.json", import.meta.url));
      if (!response.ok) throw new Error("Public demo catalogue is unavailable.");
      const items = await response.json();
      const query = String(args.query ?? "").toLowerCase();
      return {
        label: "DEMO FIXTURE ONLY",
        opportunities: items.filter((item) => `${item.title} ${item.academic_fields.join(" ")}`.toLowerCase().includes(query)),
      };
    },
  });
};
