import { App } from "./script.js";

const define = (name, description, required, properties) => ({
  name,
  description,
  effect: "read",
  inputSchema: {
    type: "object",
    properties,
    required,
    additionalProperties: false,
  },
  execute: (args) => App.page.invoke(name, args),
});

export const registerActions = (actions) => {
  actions.register(
    define(
      "search_opportunities",
      "Search the explicitly labelled local demo catalogue by optional title, country, degree level and field. Returns fictional examples only.",
      [],
      {
        query: { type: "string", maxLength: 120 },
        country: { type: "string", maxLength: 80 },
        degree: { type: "string", enum: ["undergraduate", "masters", "phd"] },
        field: { type: "string", maxLength: 80 },
      },
    ),
  );
  actions.register(
    define(
      "get_opportunity_details",
      "Read full structured details and source evidence for one demo opportunity. Use an ID returned by the search action.",
      ["opportunity_id"],
      {
        opportunity_id: {
          type: "string",
        },
      },
    ),
  );
  actions.register(
    define(
      "check_eligibility",
      "Run deterministic criterion-by-criterion evaluation for a demo opportunity using the provided profile values. Missing values stay UNKNOWN.",
      ["opportunity_id", "profile"],
      {
        opportunity_id: {
          type: "string",
        },
        profile: {
          type: "object",
          description:
            "Non-sensitive study values only; never include name, contact details, documents or credentials.",
          additionalProperties: false,
          properties: {
            target_degree_level: {
              type: "string",
              enum: ["undergraduate", "masters", "phd"],
            },
            target_fields: { type: "array", items: { type: "string" } },
            target_countries: { type: "array", items: { type: "string" } },
            academic_score: { type: "number", minimum: 0 },
            grading_scale: { type: "string", maxLength: 60 },
            language_tests: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                properties: {
                  name: { type: "string", minLength: 1, maxLength: 60 },
                  score: { type: "number", minimum: 0 },
                },
                required: ["name", "score"],
              },
            },
            funding_preference: {
              type: "string",
              enum: ["full", "partial", "any"],
            },
            annual_budget: { type: "number", minimum: 0 },
          },
        },
      },
    ),
  );
  actions.register(
    define(
      "compare_funding",
      "Return separately structured funding data for a demo opportunity; missing values are UNKNOWN, never zero.",
      ["opportunity_id"],
      {
        opportunity_id: {
          type: "string",
        },
      },
    ),
  );
  actions.register(
    define(
      "verify_source",
      "Read source metadata and current recorded verification status. Demo placeholders are not official sources.",
      ["opportunity_id"],
      {
        opportunity_id: {
          type: "string",
        },
      },
    ),
  );
  actions.register(
    define(
      "get_application_checklist",
      "Read the available checklist for a demo record. No unsupported application requirements or deadlines are generated.",
      ["opportunity_id"],
      {
        opportunity_id: {
          type: "string",
        },
      },
    ),
  );
};
