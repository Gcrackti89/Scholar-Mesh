import { z } from "zod";

export const DegreeLevelSchema = z.enum(["undergraduate", "masters", "phd"]);
export const VerificationStatusSchema = z.enum([
  "official_page_checked",
  "secondary_source_only",
  "source_unavailable",
  "stale",
  "conflicting_information",
  "manual_review_required",
]);
export const ProviderSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  official_domain: z.string().nullable(),
  country: z.string().nullable(),
  provider_type: z.enum([
    "university",
    "government",
    "foundation",
    "other",
    "demo",
  ]),
  official_url: z.string().url().nullable(),
  demo_fixture: z.literal(true),
});
export const FundingComponentSchema = z.object({
  type: z.enum([
    "tuition_fee",
    "tuition_coverage",
    "stipend",
    "living_support",
    "other",
  ]),
  amount: z.number().nonnegative().nullable(),
  coverage_percentage: z.number().min(0).max(100).nullable(),
  currency: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .nullable(),
  payment_period: z.enum(["annual", "monthly", "one_time"]).nullable(),
  status: z.enum(["confirmed", "unknown"]),
  source_id: z.string().nullable(),
});
export const SourceEvidenceSchema = z.object({
  id: z.string().min(1),
  opportunity_id: z.string().min(1),
  url: z.string().url(),
  domain: z.string().min(1),
  source_type: z.enum(["official", "secondary", "demo"]),
  evidence_text: z.string().min(1),
  retrieved_at: z.string().datetime().nullable(),
  content_hash: z.string().nullable(),
  verification_status: VerificationStatusSchema,
});
export const EligibilityRuleSchema = z.object({
  id: z.string().min(1),
  requirement: z.string().min(1),
  mandatory: z.boolean(),
  kind: z.enum([
    "degree_level",
    "academic_field",
    "destination_country",
    "citizenship",
    "minimum_gpa",
    "language_test",
  ]),
  accepted_values: z.array(z.string()).optional(),
  minimum_value: z.number().nonnegative().optional(),
  minimum_grading_scale: z.string().optional(),
  test_name: z.string().optional(),
  evidence_source_id: z.string().min(1),
});
export const OpportunitySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  provider_id: z.string().min(1),
  provider_name: z.string().min(1),
  destination_country: z.string().min(1),
  degree_levels: z.array(DegreeLevelSchema).min(1),
  academic_fields: z.array(z.string()).min(1),
  citizenship_rules: z.string(),
  academic_requirements: z.string(),
  language_requirements: z.string(),
  application_open_date: z.string().date().nullable(),
  deadline: z.string().date().nullable(),
  deadline_timezone: z.string().nullable(),
  tuition_fee: FundingComponentSchema,
  tuition_coverage: FundingComponentSchema,
  stipend: FundingComponentSchema,
  living_support: FundingComponentSchema,
  other_funding: z.array(FundingComponentSchema),
  application_url: z.string().url(),
  sources: z.array(SourceEvidenceSchema).min(1),
  eligibility_rules: z.array(EligibilityRuleSchema),
  last_verified_at: z.string().datetime().nullable(),
  verification_status: VerificationStatusSchema,
  demo_fixture: z.literal(true),
});
export const StudentProfileSchema = z.object({
  target_degree_level: DegreeLevelSchema.nullable(),
  target_fields: z.array(z.string()),
  target_countries: z.array(z.string()),
  citizenship_category: z.string().nullable(),
  academic_score: z.number().nonnegative().nullable(),
  grading_scale: z.string().nullable(),
  language_tests: z.array(
    z.object({ name: z.string().min(1), score: z.number().nonnegative() }),
  ),
  funding_preference: z.enum(["full", "partial", "any"]),
  annual_budget: z.number().nonnegative().nullable(),
});
export const EligibilityRequestSchema = z.object({
  opportunity_id: z.string(),
  profile: StudentProfileSchema,
});
export const FundingCompareRequestSchema = z.object({
  opportunity_ids: z.array(z.string()).min(1).max(5),
});
export const OpportunityQuerySchema = z.object({
  q: z.string().max(120).optional(),
  country: z.string().max(80).optional(),
  degree: DegreeLevelSchema.optional(),
  field: z.string().max(80).optional(),
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type OpportunityInput = z.infer<typeof OpportunitySchema>;
export type StudentProfileInput = z.infer<typeof StudentProfileSchema>;
