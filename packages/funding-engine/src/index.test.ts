import { describe, expect, it } from "vitest";
import { DEMO_OPPORTUNITIES } from "@scholarmesh/source-registry";
import type { FundingComponent } from "@scholarmesh/domain";
import { compareFunding } from "./index";

const component = (
  type: FundingComponent["type"],
  amount: number | null,
  currency: string | null = "EUR",
  payment_period: FundingComponent["payment_period"] = "annual",
  status: FundingComponent["status"] = "confirmed",
): FundingComponent => ({
  type,
  amount,
  coverage_percentage: null,
  currency,
  payment_period,
  status,
  source_id: null,
});

describe("compareFunding", () => {
  it("preserves demo funding values as unknown rather than zero", () => {
    const result = compareFunding(DEMO_OPPORTUNITIES[0]!);
    expect(result.remaining_tuition).toEqual({
      amount: null,
      currency: null,
      status: "unknown",
    });
    expect(result.stipend.amount).toBeNull();
    expect(result.unknown_components).toContain("Stipend");
    expect(result.fully_funded).toBe("unknown");
  });

  it("calculates remaining tuition only when currencies and periods match", () => {
    const opportunity = {
      ...DEMO_OPPORTUNITIES[0]!,
      tuition_fee: component("tuition_fee", 12000),
      tuition_coverage: component("tuition_coverage", 7000),
    };
    expect(compareFunding(opportunity).remaining_tuition).toEqual({
      amount: 5000,
      currency: "EUR",
      status: "known",
    });
    expect(compareFunding(opportunity).fully_funded).toBe(false);
  });

  it("does not convert currencies or mix payment periods", () => {
    const base = DEMO_OPPORTUNITIES[0]!;
    const currencyMismatch = {
      ...base,
      tuition_fee: component("tuition_fee", 12000, "EUR"),
      tuition_coverage: component("tuition_coverage", 7000, "USD"),
    };
    const periodMismatch = {
      ...base,
      tuition_fee: component("tuition_fee", 12000, "EUR", "annual"),
      tuition_coverage: component("tuition_coverage", 1000, "EUR", "monthly"),
    };
    expect(compareFunding(currencyMismatch).remaining_tuition.status).toBe(
      "unknown",
    );
    expect(compareFunding(periodMismatch).remaining_tuition.amount).toBeNull();
  });

  it("clamps over-coverage to zero but does not claim that all costs are funded", () => {
    const opportunity = {
      ...DEMO_OPPORTUNITIES[0]!,
      tuition_fee: component("tuition_fee", 10000),
      tuition_coverage: component("tuition_coverage", 14000),
      stipend: component("stipend", 5000),
    };
    const result = compareFunding(opportunity);
    expect(result.remaining_tuition.amount).toBe(0);
    expect(result.fully_funded).toBe("unknown");
  });

  it("calculates known percentage coverage while retaining tuition currency and period", () => {
    const opportunity = {
      ...DEMO_OPPORTUNITIES[0]!,
      tuition_fee: component("tuition_fee", 10000),
      tuition_coverage: {
        ...component("tuition_coverage", null, null, null),
        coverage_percentage: 50,
      },
    };
    expect(compareFunding(opportunity).remaining_tuition).toEqual({
      amount: 5000,
      currency: "EUR",
      status: "known",
    });
  });

  it("keeps confirmed but incomplete amounts unknown and reports component names", () => {
    const opportunity = {
      ...DEMO_OPPORTUNITIES[0]!,
      tuition_fee: component("tuition_fee", null, null),
      other_funding: [component("other", null, null, null, "unknown")],
    };
    const result = compareFunding(opportunity);
    expect(result.remaining_tuition.status).toBe("unknown");
    expect(result.unknown_components).toContain("other");
    expect(result.notes).toHaveLength(3);
  });
});
