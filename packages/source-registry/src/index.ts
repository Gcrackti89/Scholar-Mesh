import { OpportunitySchema, ProviderSchema } from "@scholarmesh/schemas";
import type {
  Opportunity,
  Provider,
  SourceEvidence,
  VerificationStatus,
} from "@scholarmesh/domain";

const countries = ["Finland", "Germany", "Netherlands", "Sweden", "Canada"];
const fields = [
  "Artificial intelligence",
  "Data science",
  "Computer science",
  "Robotics",
];
const degrees = ["masters", "phd"] as const;

const unknownFunding = (
  type: Opportunity["stipend"]["type"],
): Opportunity["stipend"] => ({
  type,
  amount: null,
  coverage_percentage: null,
  currency: null,
  payment_period: null,
  status: "unknown",
  source_id: null,
});

function demoSource(id: string): SourceEvidence {
  return {
    id: `${id}-source`,
    opportunity_id: id,
    url: `https://example.org/scholarmesh-demo/${id}`,
    domain: "example.org",
    source_type: "demo",
    evidence_text:
      "DEMO FIXTURE ONLY. This is a fictional example record. The reserved example.org URL is not an institution or funding source; no real deadline, award, or eligibility claim is made.",
    retrieved_at: null,
    content_hash: null,
    verification_status: "manual_review_required",
  };
}

function demoOpportunity(index: number): Opportunity {
  const suffix = String(index).padStart(2, "0");
  const id = `demo-opportunity-${suffix}`;
  const source = demoSource(id);
  const country = countries[(index - 1) % countries.length]!;
  const field = fields[(index - 1) % fields.length]!;
  const degree = degrees[(index - 1) % degrees.length]!;
  const rule = {
    id: `${id}-degree`,
    requirement: `DEMO rule: applicant target degree is ${degree}`,
    mandatory: true,
    kind: "degree_level" as const,
    accepted_values: [degree],
    evidence_source_id: source.id,
  };
  return {
    id,
    title: `DEMO Opportunity ${suffix} · ${field} Study Award`,
    provider_id: `demo-provider-${suffix}`,
    provider_name: `DEMO Provider ${suffix}`,
    destination_country: country,
    degree_levels: [degree],
    academic_fields: [field],
    citizenship_rules:
      "Unknown — this fictional fixture makes no citizenship claim.",
    academic_requirements:
      "Unknown — no real academic requirement is asserted.",
    language_requirements:
      "Unknown — no real language requirement is asserted.",
    application_open_date: null,
    deadline: null,
    deadline_timezone: null,
    tuition_fee: unknownFunding("tuition_fee"),
    tuition_coverage: unknownFunding("tuition_coverage"),
    stipend: unknownFunding("stipend"),
    living_support: unknownFunding("living_support"),
    other_funding: [],
    application_url: `https://example.org/scholarmesh-demo/apply/${id}`,
    sources: [source],
    eligibility_rules: [rule],
    last_verified_at: null,
    verification_status: "manual_review_required" satisfies VerificationStatus,
    demo_fixture: true,
  };
}

export const DEMO_OPPORTUNITIES: Opportunity[] = Array.from(
  { length: 20 },
  (_, index) => OpportunitySchema.parse(demoOpportunity(index + 1)),
);

export const DEMO_PROVIDERS: Provider[] = Array.from(
  { length: 20 },
  (_, index) => {
    const suffix = String(index + 1).padStart(2, "0");
    return ProviderSchema.parse({
      id: `demo-provider-${suffix}`,
      name: `DEMO Provider ${suffix}`,
      official_domain: "example.org",
      country: countries[index % countries.length],
      provider_type: "demo",
      official_url: `https://example.org/scholarmesh-demo/provider-${suffix}`,
      demo_fixture: true,
    });
  },
);

export function listOpportunities(
  filters: {
    q?: string;
    country?: string;
    degree?: string;
    field?: string;
  } = {},
): Opportunity[] {
  const query = filters.q?.trim().toLowerCase();
  return DEMO_OPPORTUNITIES.filter((item) => {
    const text =
      `${item.title} ${item.provider_name} ${item.academic_fields.join(" ")}`.toLowerCase();
    return (
      (!query || text.includes(query)) &&
      (!filters.country || item.destination_country === filters.country) &&
      (!filters.degree ||
        item.degree_levels.includes(
          filters.degree as Opportunity["degree_levels"][number],
        )) &&
      (!filters.field || item.academic_fields.includes(filters.field))
    );
  });
}

export function getOpportunity(id: string): Opportunity | undefined {
  return DEMO_OPPORTUNITIES.find((item) => item.id === id);
}
