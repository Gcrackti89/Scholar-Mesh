CREATE TABLE IF NOT EXISTS providers (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  official_domain TEXT,
  country TEXT,
  provider_type TEXT NOT NULL,
  official_url TEXT
);

CREATE TABLE IF NOT EXISTS opportunities (
  id TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL,
  provider_id TEXT NOT NULL REFERENCES providers(id),
  destination_country TEXT NOT NULL,
  degree_levels TEXT NOT NULL,
  academic_fields TEXT NOT NULL,
  payload TEXT NOT NULL,
  demo_fixture INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS eligibility_criteria (
  id TEXT PRIMARY KEY NOT NULL,
  opportunity_id TEXT NOT NULL REFERENCES opportunities(id),
  requirement TEXT NOT NULL,
  mandatory INTEGER NOT NULL,
  payload TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS funding_components (
  id TEXT PRIMARY KEY NOT NULL,
  opportunity_id TEXT NOT NULL REFERENCES opportunities(id),
  type TEXT NOT NULL,
  amount REAL,
  coverage_percentage REAL,
  currency TEXT,
  payment_period TEXT,
  source_id TEXT,
  status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sources (
  id TEXT PRIMARY KEY NOT NULL,
  opportunity_id TEXT NOT NULL REFERENCES opportunities(id),
  url TEXT NOT NULL,
  domain TEXT NOT NULL,
  source_type TEXT NOT NULL,
  evidence_text TEXT NOT NULL,
  retrieved_at TEXT,
  content_hash TEXT,
  verification_status TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS source_checks (
  id TEXT PRIMARY KEY NOT NULL,
  source_id TEXT NOT NULL REFERENCES sources(id),
  checked_at TEXT NOT NULL,
  status TEXT NOT NULL,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS data_import_jobs (
  id TEXT PRIMARY KEY NOT NULL,
  source TEXT NOT NULL,
  started_at TEXT NOT NULL,
  finished_at TEXT,
  status TEXT NOT NULL,
  record_count INTEGER NOT NULL DEFAULT 0,
  notes TEXT
);

CREATE INDEX IF NOT EXISTS opportunities_country_idx ON opportunities(destination_country);
CREATE INDEX IF NOT EXISTS sources_opportunity_idx ON sources(opportunity_id);
