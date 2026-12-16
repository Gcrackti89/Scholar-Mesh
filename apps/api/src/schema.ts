import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const providers = sqliteTable("providers", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  officialDomain: text("official_domain"),
  country: text("country"),
  providerType: text("provider_type").notNull(),
  officialUrl: text("official_url"),
});

export const opportunities = sqliteTable("opportunities", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  providerId: text("provider_id")
    .notNull()
    .references(() => providers.id),
  destinationCountry: text("destination_country").notNull(),
  degreeLevels: text("degree_levels").notNull(),
  academicFields: text("academic_fields").notNull(),
  payload: text("payload").notNull(),
  demoFixture: integer("demo_fixture", { mode: "boolean" })
    .notNull()
    .default(true),
});

export const eligibilityCriteria = sqliteTable("eligibility_criteria", {
  id: text("id").primaryKey(),
  opportunityId: text("opportunity_id")
    .notNull()
    .references(() => opportunities.id),
  requirement: text("requirement").notNull(),
  mandatory: integer("mandatory", { mode: "boolean" }).notNull(),
  payload: text("payload").notNull(),
});

export const fundingComponents = sqliteTable("funding_components", {
  id: text("id").primaryKey(),
  opportunityId: text("opportunity_id")
    .notNull()
    .references(() => opportunities.id),
  type: text("type").notNull(),
  amount: real("amount"),
  coveragePercentage: real("coverage_percentage"),
  currency: text("currency"),
  paymentPeriod: text("payment_period"),
  sourceId: text("source_id"),
  status: text("status").notNull(),
});

export const sources = sqliteTable("sources", {
  id: text("id").primaryKey(),
  opportunityId: text("opportunity_id")
    .notNull()
    .references(() => opportunities.id),
  url: text("url").notNull(),
  domain: text("domain").notNull(),
  sourceType: text("source_type").notNull(),
  evidenceText: text("evidence_text").notNull(),
  retrievedAt: text("retrieved_at"),
  contentHash: text("content_hash"),
  verificationStatus: text("verification_status").notNull(),
});

export const sourceChecks = sqliteTable("source_checks", {
  id: text("id").primaryKey(),
  sourceId: text("source_id")
    .notNull()
    .references(() => sources.id),
  checkedAt: text("checked_at").notNull(),
  status: text("status").notNull(),
  notes: text("notes"),
});

export const dataImportJobs = sqliteTable("data_import_jobs", {
  id: text("id").primaryKey(),
  source: text("source").notNull(),
  startedAt: text("started_at").notNull(),
  finishedAt: text("finished_at"),
  status: text("status").notNull(),
  recordCount: integer("record_count").notNull().default(0),
  notes: text("notes"),
});
