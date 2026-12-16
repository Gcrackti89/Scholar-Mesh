import { describe, expect, it } from "vitest";
import type { EligibilityRule, StudentProfile } from "@scholarmesh/domain";
import { DEMO_OPPORTUNITIES } from "@scholarmesh/source-registry";
import { evaluateEligibility } from "./index";

const blank: StudentProfile = {
  target_degree_level: null,
  target_fields: [],
  target_countries: [],
  citizenship_category: null,
  academic_score: null,
  grading_scale: null,
  language_tests: [],
  funding_preference: "any",
  annual_budget: null,
};

const full: StudentProfile = {
  ...blank,
  target_degree_level: "masters",
  target_fields: ["AI"],
  target_countries: ["Finland", "Germany"],
  citizenship_category: "category-a",
  academic_score: 3.8,
  grading_scale: "4.0",
  language_tests: [{ name: "IELTS", score: 7.5 }],
};

function withRules(rules: EligibilityRule[]) {
  return { ...DEMO_OPPORTUNITIES[0]!, eligibility_rules: rules };
}

function rule(
  kind: EligibilityRule["kind"],
  extra: Partial<EligibilityRule> = {},
): EligibilityRule {
  return {
    id: `rule-${kind}`,
    requirement: `Requirement ${kind}`,
    mandatory: true,
    kind,
    accepted_values: ["masters", "AI", "Germany", "category-a"],
    minimum_value: 3.5,
    minimum_grading_scale: "4.0",
    evidence_source_id: DEMO_OPPORTUNITIES[0]!.sources[0]!.id,
    ...extra,
  };
}

describe("evaluateEligibility", () => {
  it("keeps all missing applicant values unknown", () => {
    const result = evaluateEligibility(
      withRules([
        rule("degree_level"),
        rule("academic_field"),
        rule("destination_country"),
        rule("citizenship"),
        rule("minimum_gpa"),
        rule("language_test", { test_name: "IELTS", minimum_value: 7 }),
      ]),
      blank,
    );
    expect(result.overall_status).toBe("INSUFFICIENT_INFORMATION");
    expect(result.criteria.map((item) => item.status)).toEqual([
      "UNKNOWN",
      "UNKNOWN",
      "UNKNOWN",
      "UNKNOWN",
      "UNKNOWN",
      "UNKNOWN",
    ]);
  });

  it("matches each supported rule deterministically", () => {
    const result = evaluateEligibility(
      withRules([
        rule("degree_level"),
        rule("academic_field"),
        rule("destination_country", {
          accepted_values: ["Finland", "Germany"],
        }),
        rule("citizenship"),
        rule("minimum_gpa"),
        rule("language_test", { test_name: "IELTS", minimum_value: 7 }),
      ]),
      full,
    );
    expect(result.overall_status).toBe("LIKELY_ELIGIBLE");
    expect(result.criteria.every((item) => item.status === "MEETS")).toBe(true);
    expect(result.criteria[2]?.applicant_value).toBe("Finland, Germany");
  });

  it("marks mismatches and gives mandatory failures precedence over unknowns", () => {
    const profile = {
      ...full,
      target_degree_level: "phd" as const,
      target_fields: ["History"],
      academic_score: 2.4,
    };
    const result = evaluateEligibility(
      withRules([
        rule("degree_level"),
        rule("academic_field"),
        rule("destination_country", { accepted_values: ["Japan"] }),
        rule("minimum_gpa"),
        rule("language_test", { test_name: "IELTS", minimum_value: 8 }),
        rule("citizenship", { mandatory: false }),
      ]),
      profile,
    );
    expect(result.overall_status).toBe("NOT_ELIGIBLE");
    expect(result.criteria.slice(0, 5).map((item) => item.status)).toEqual([
      "DOES_NOT_MEET",
      "DOES_NOT_MEET",
      "DOES_NOT_MEET",
      "DOES_NOT_MEET",
      "DOES_NOT_MEET",
    ]);
    expect(result.criteria[5]?.status).toBe("MEETS");
  });

  it("does not allow optional failures to affect the overall result", () => {
    const result = evaluateEligibility(
      withRules([
        rule("degree_level"),
        rule("academic_field", { mandatory: false }),
      ]),
      { ...full, target_fields: ["History"] },
    );
    expect(result.criteria[1]?.status).toBe("DOES_NOT_MEET");
    expect(result.overall_status).toBe("LIKELY_ELIGIBLE");
  });

  it("returns unknown when a rule is incomplete and supports wildcard destination rules", () => {
    const incomplete = withRules([
      rule("degree_level", { accepted_values: undefined }),
      rule("academic_field", { accepted_values: undefined }),
      rule("destination_country", { accepted_values: undefined }),
      rule("citizenship", { accepted_values: undefined }),
      rule("minimum_gpa", {
        minimum_value: undefined,
        minimum_grading_scale: undefined,
      }),
      rule("language_test", {
        test_name: "IELTS",
        minimum_value: undefined,
      }),
    ]);
    expect(
      evaluateEligibility(incomplete, full).criteria.every(
        (item) => item.status === "UNKNOWN",
      ),
    ).toBe(true);
    const wildcard = evaluateEligibility(
      withRules([rule("destination_country", { accepted_values: ["*"] })]),
      full,
    );
    expect(wildcard.criteria[0]?.status).toBe("MEETS");
  });

  it("does not compare different grading scales or infer absent language scores", () => {
    const result = evaluateEligibility(
      withRules([
        rule("minimum_gpa", { minimum_grading_scale: "5.0" }),
        rule("language_test", { test_name: "TOEFL", minimum_value: 90 }),
      ]),
      full,
    );
    expect(result.criteria.map((item) => item.status)).toEqual([
      "UNKNOWN",
      "UNKNOWN",
    ]);
  });

  it("reports evidence fallback, applicant values and an empty mandatory-rule set", () => {
    const opportunity = withRules([
      rule("degree_level", {
        evidence_source_id: "missing-source",
        mandatory: false,
      }),
    ]);
    const result = evaluateEligibility(opportunity, full);
    expect(result.overall_status).toBe("LIKELY_ELIGIBLE");
    expect(result.criteria[0]?.evidence_source).toBe(
      "No evidence source recorded.",
    );
    expect(result.criteria[0]?.applicant_value).toBe("masters");
  });

  it("rejects malformed profiles rather than making a guess", () => {
    expect(() =>
      evaluateEligibility(DEMO_OPPORTUNITIES[0]!, {
        ...blank,
        academic_score: -1,
      }),
    ).toThrow();
  });
});
