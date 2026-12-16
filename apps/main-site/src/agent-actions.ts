import { evaluateEligibility } from "@scholarmesh/eligibility-engine";
import { compareFunding } from "@scholarmesh/funding-engine";
import {
  getOpportunity,
  listOpportunities,
} from "@scholarmesh/source-registry";
import { StudentProfileSchema } from "@scholarmesh/schemas";
import { emptyProfile } from "./db";

export const agentActions: Record<
  string,
  (args: Record<string, unknown>) => unknown
> = {
  search_opportunities(args) {
    const results = listOpportunities({
      q: typeof args.query === "string" ? args.query : undefined,
      country: typeof args.country === "string" ? args.country : undefined,
      degree: typeof args.degree === "string" ? args.degree : undefined,
      field: typeof args.field === "string" ? args.field : undefined,
    });
    return {
      label: "DEMO FIXTURES",
      total: results.length,
      opportunities: results.slice(0, 10),
    };
  },
  get_opportunity_details(args) {
    const id =
      typeof args.opportunity_id === "string" ? args.opportunity_id : "";
    return (
      getOpportunity(id) ?? { ok: false, reason: "Unknown opportunity ID." }
    );
  },
  check_eligibility(args) {
    const id =
      typeof args.opportunity_id === "string" ? args.opportunity_id : "";
    const opportunity = getOpportunity(id);
    if (!opportunity) return { ok: false, reason: "Unknown opportunity ID." };
    const partialProfile = StudentProfileSchema.partial().parse(
      args.profile ?? {},
    );
    const profile = StudentProfileSchema.parse({
      ...emptyProfile,
      ...partialProfile,
    });
    return evaluateEligibility(opportunity, profile);
  },
  compare_funding(args) {
    const id =
      typeof args.opportunity_id === "string" ? args.opportunity_id : "";
    const opportunity = getOpportunity(id);
    return opportunity
      ? compareFunding(opportunity)
      : { ok: false, reason: "Unknown opportunity ID." };
  },
  verify_source(args) {
    const id =
      typeof args.opportunity_id === "string" ? args.opportunity_id : "";
    const opportunity = getOpportunity(id);
    if (!opportunity) return { ok: false, reason: "Unknown opportunity ID." };
    return {
      label: "DEMO FIXTURE — not verified",
      status: opportunity.verification_status,
      sources: opportunity.sources,
      checked_at: opportunity.last_verified_at,
    };
  },
  get_application_checklist(args) {
    const id =
      typeof args.opportunity_id === "string" ? args.opportunity_id : "";
    const opportunity = getOpportunity(id);
    if (!opportunity) return { ok: false, reason: "Unknown opportunity ID." };
    return {
      opportunity_id: id,
      label: "DEMO fixture",
      milestones: [],
      tasks: [],
      note: "No application tasks or deadlines are source-backed in this demo fixture. Add personal reminders in Planner.",
    };
  },
};
