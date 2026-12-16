import type { FundingComponent, Opportunity } from "@scholarmesh/domain";

export interface FundingSummary {
  opportunity_id: string;
  tuition_fee: FundingComponent;
  tuition_coverage: FundingComponent;
  remaining_tuition: {
    amount: number | null;
    currency: string | null;
    status: "known" | "unknown";
  };
  stipend: FundingComponent;
  living_support: FundingComponent;
  other_funding: FundingComponent[];
  fully_funded: false | "unknown";
  unknown_components: string[];
  notes: string[];
}

export function compareFunding(opportunity: Opportunity): FundingSummary {
  const fee = opportunity.tuition_fee;
  const cover = opportunity.tuition_coverage;
  const coverageAmount =
    cover.amount ??
    (cover.coverage_percentage !== null && fee.amount !== null
      ? (fee.amount * cover.coverage_percentage) / 100
      : null);
  const coverageCurrency =
    cover.amount !== null
      ? cover.currency
      : cover.coverage_percentage !== null
        ? fee.currency
        : cover.currency;
  const coveragePeriod =
    cover.amount !== null
      ? cover.payment_period
      : cover.coverage_percentage !== null
        ? fee.payment_period
        : cover.payment_period;
  const remainingKnown =
    fee.status === "confirmed" &&
    cover.status === "confirmed" &&
    fee.amount !== null &&
    coverageAmount !== null &&
    fee.currency !== null &&
    fee.currency === coverageCurrency &&
    fee.payment_period === coveragePeriod;
  const remaining = remainingKnown
    ? Math.max(fee.amount! - coverageAmount!, 0)
    : null;
  const components: Array<[string, FundingComponent]> = [
    ["Annual tuition fee", fee],
    ["Tuition coverage", cover],
    ["Stipend", opportunity.stipend],
    ["Living support", opportunity.living_support],
    ...opportunity.other_funding.map(
      (component) => [component.type, component] as [string, FundingComponent],
    ),
  ];
  return {
    opportunity_id: opportunity.id,
    tuition_fee: fee,
    tuition_coverage: cover,
    remaining_tuition: {
      amount: remaining,
      currency: remainingKnown ? fee.currency : null,
      status: remainingKnown ? "known" : "unknown",
    },
    stipend: opportunity.stipend,
    living_support: opportunity.living_support,
    other_funding: opportunity.other_funding,
    fully_funded: remaining !== null && remaining > 0 ? false : "unknown",
    unknown_components: components
      .filter(([, value]) => value.status === "unknown")
      .map(([name]) => name),
    notes: [
      "Missing amounts remain unknown, not zero.",
      "Values are not converted between currencies or payment periods.",
      "A fully funded claim is not made without evidence for all relevant costs.",
    ],
  };
}
