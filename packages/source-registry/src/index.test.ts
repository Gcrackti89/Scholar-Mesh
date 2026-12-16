import { describe, expect, it } from "vitest";
import { OpportunitySchema } from "@scholarmesh/schemas";
import {
  DEMO_OPPORTUNITIES,
  DEMO_PROVIDERS,
  getOpportunity,
  listOpportunities,
} from "./index";

describe("demo source registry", () => {
  it("provides twenty valid, explicitly fictional records with placeholder evidence", () => {
    expect(DEMO_OPPORTUNITIES).toHaveLength(20);
    expect(DEMO_PROVIDERS).toHaveLength(20);
    for (const item of DEMO_OPPORTUNITIES) {
      expect(OpportunitySchema.parse(item).demo_fixture).toBe(true);
      expect(item.verification_status).toBe("manual_review_required");
      expect(item.deadline).toBeNull();
      expect(item.stipend.amount).toBeNull();
      expect(item.sources[0]?.domain).toBe("example.org");
      expect(item.sources[0]?.source_type).toBe("demo");
    }
    expect(DEMO_PROVIDERS.every((provider) => provider.demo_fixture)).toBe(
      true,
    );
    expect(
      DEMO_PROVIDERS.every(
        (provider) => provider.official_domain === "example.org",
      ),
    ).toBe(true);
  });

  it("filters and looks up only known records", () => {
    expect(listOpportunities({ country: "Finland" }).length).toBeGreaterThan(0);
    expect(listOpportunities({ q: "robotics" }).length).toBeGreaterThan(0);
    expect(
      listOpportunities({ degree: "masters" }).every((item) =>
        item.degree_levels.includes("masters"),
      ),
    ).toBe(true);
    expect(getOpportunity("demo-opportunity-01")?.id).toBe(
      "demo-opportunity-01",
    );
    expect(getOpportunity("not-real")).toBeUndefined();
  });
});
