import type {
  CriterionResult,
  EligibilityResult,
  EligibilityRule,
  Opportunity,
  StudentProfile,
} from "@scholarmesh/domain";
import { StudentProfileSchema } from "@scholarmesh/schemas";

function matchesRule(
  rule: EligibilityRule,
  profile: StudentProfile,
): boolean | null {
  switch (rule.kind) {
    case "degree_level":
      return profile.target_degree_level === null
        ? null
        : rule.accepted_values
          ? rule.accepted_values.includes(profile.target_degree_level)
          : null;
    case "academic_field":
      return profile.target_fields.length === 0
        ? null
        : rule.accepted_values
          ? profile.target_fields.some((field) =>
              rule.accepted_values!.includes(field),
            )
          : null;
    case "destination_country":
      return profile.target_countries.length === 0
        ? null
        : rule.accepted_values === undefined
          ? null
          : profile.target_countries.some((country) =>
              rule.accepted_values!.includes(country),
            ) ||
            rule.accepted_values?.includes("*") ||
            false;
    case "citizenship":
      return profile.citizenship_category === null
        ? null
        : rule.accepted_values
          ? rule.accepted_values.includes(profile.citizenship_category)
          : null;
    case "minimum_gpa":
      if (
        profile.academic_score === null ||
        profile.grading_scale === null ||
        rule.minimum_value === undefined ||
        rule.minimum_grading_scale === undefined ||
        profile.grading_scale !== rule.minimum_grading_scale
      ) {
        return null;
      }
      return profile.academic_score >= rule.minimum_value;
    case "language_test": {
      if (rule.test_name === undefined || rule.minimum_value === undefined)
        return null;
      const test = profile.language_tests.find(
        (entry) => entry.name === rule.test_name,
      );
      if (!test) return null;
      return test.score >= rule.minimum_value;
    }
  }
}

export function evaluateEligibility(
  opportunity: Opportunity,
  untrustedProfile: StudentProfile,
): EligibilityResult {
  const profile = StudentProfileSchema.parse(untrustedProfile);
  const criteria: CriterionResult[] = opportunity.eligibility_rules.map(
    (rule) => {
      const result = matchesRule(rule, profile);
      const source = opportunity.sources.find(
        (item) => item.id === rule.evidence_source_id,
      );
      return {
        criterion_id: rule.id,
        requirement: rule.requirement,
        applicant_value:
          rule.kind === "degree_level"
            ? profile.target_degree_level
            : rule.kind === "academic_field"
              ? profile.target_fields.join(", ") || null
              : rule.kind === "destination_country"
                ? profile.target_countries.join(", ") || null
                : rule.kind === "citizenship"
                  ? profile.citizenship_category
                  : rule.kind === "language_test"
                    ? (profile.language_tests.find(
                        (item) => item.name === rule.test_name,
                      )?.score ?? null)
                    : profile.academic_score,
        status:
          result === null ? "UNKNOWN" : result ? "MEETS" : "DOES_NOT_MEET",
        evidence_source: source?.url ?? "No evidence source recorded.",
        explanation:
          result === null
            ? "Applicant information or a supported rule value is missing; no inference was made."
            : result
              ? "The provided applicant value matches this stated criterion."
              : "The provided applicant value does not match this stated criterion.",
        mandatory: rule.mandatory,
      };
    },
  );
  const mandatory = criteria.filter((criterion) => criterion.mandatory);
  const overall_status = mandatory.some(
    (item) => item.status === "DOES_NOT_MEET",
  )
    ? "NOT_ELIGIBLE"
    : mandatory.some((item) => item.status === "UNKNOWN")
      ? "INSUFFICIENT_INFORMATION"
      : "LIKELY_ELIGIBLE";
  return { opportunity_id: opportunity.id, overall_status, criteria };
}
