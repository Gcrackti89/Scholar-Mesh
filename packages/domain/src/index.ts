export type DegreeLevel = "undergraduate" | "masters" | "phd";
export type VerificationStatus =
  | "official_page_checked"
  | "secondary_source_only"
  | "source_unavailable"
  | "stale"
  | "conflicting_information"
  | "manual_review_required";
export type SourceType = "official" | "secondary" | "demo";
export type CriterionStatus = "MEETS" | "DOES_NOT_MEET" | "UNKNOWN";
export type EligibilityStatus =
  "LIKELY_ELIGIBLE" | "NOT_ELIGIBLE" | "INSUFFICIENT_INFORMATION";

export interface SourceEvidence {
  id: string;
  opportunity_id: string;
  url: string;
  domain: string;
  source_type: SourceType;
  evidence_text: string;
  retrieved_at: string | null;
  content_hash: string | null;
  verification_status: VerificationStatus;
}

export interface Provider {
  id: string;
  name: string;
  official_domain: string | null;
  country: string | null;
  provider_type: "university" | "government" | "foundation" | "other" | "demo";
  official_url: string | null;
  demo_fixture: true;
}

export interface EligibilityRule {
  id: string;
  requirement: string;
  mandatory: boolean;
  kind:
    | "degree_level"
    | "academic_field"
    | "destination_country"
    | "citizenship"
    | "minimum_gpa"
    | "language_test";
  accepted_values?: string[];
  minimum_value?: number;
  minimum_grading_scale?: string;
  test_name?: string;
  evidence_source_id: string;
}

export interface FundingComponent {
  type:
    "tuition_fee" | "tuition_coverage" | "stipend" | "living_support" | "other";
  amount: number | null;
  coverage_percentage: number | null;
  currency: string | null;
  payment_period: "annual" | "monthly" | "one_time" | null;
  status: "confirmed" | "unknown";
  source_id: string | null;
}

export interface Opportunity {
  id: string;
  title: string;
  provider_id: string;
  provider_name: string;
  destination_country: string;
  degree_levels: DegreeLevel[];
  academic_fields: string[];
  citizenship_rules: string;
  academic_requirements: string;
  language_requirements: string;
  application_open_date: string | null;
  deadline: string | null;
  deadline_timezone: string | null;
  tuition_fee: FundingComponent;
  tuition_coverage: FundingComponent;
  stipend: FundingComponent;
  living_support: FundingComponent;
  other_funding: FundingComponent[];
  application_url: string;
  sources: SourceEvidence[];
  eligibility_rules: EligibilityRule[];
  last_verified_at: string | null;
  verification_status: VerificationStatus;
  demo_fixture: true;
}

export interface StudentProfile {
  target_degree_level: DegreeLevel | null;
  target_fields: string[];
  target_countries: string[];
  citizenship_category: string | null;
  academic_score: number | null;
  grading_scale: string | null;
  language_tests: Array<{ name: string; score: number }>;
  funding_preference: "full" | "partial" | "any";
  annual_budget: number | null;
}

export interface CriterionResult {
  criterion_id: string;
  requirement: string;
  applicant_value: string | number | null;
  status: CriterionStatus;
  evidence_source: string;
  explanation: string;
  mandatory: boolean;
}

export interface EligibilityResult {
  opportunity_id: string;
  overall_status: EligibilityStatus;
  criteria: CriterionResult[];
}
