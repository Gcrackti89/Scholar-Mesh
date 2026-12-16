# Data governance

## Current dataset

`packages/source-registry` provides twenty synthetic opportunity examples.
Names and IDs explicitly carry a DEMO label. `example.org` is a reserved
placeholder, not an official source. Every record has
`manual_review_required`, `last_verified_at: null`, no real deadline, unknown
funding values, and evidence text stating that no real claim is made.

The records are fixtures for interface, schema and rule-engine testing. They
must never be reported as current, verified, open, institution-backed or
funded. Before adding a real listing, require an identifiable official page,
specific quoted evidence, retrieval date, source domain and human review.

## Provenance and verification

Source verification categories are constrained to
`official_page_checked`, `secondary_source_only`, `source_unavailable`,
`stale`, `conflicting_information`, and `manual_review_required`. An LLM
confidence score is not a verification state. The API's `/sources/check`
reports stored metadata only; it does not fetch or certify an official page.

Null values mean unknown, not zero. Currency values must be ISO 4217 and
periods remain distinct. No currency conversion or grading-scale equivalence
is inferred.

## User data

Profile values remain in browser IndexedDB. Planner and comparison state use
localStorage. Exports are user-initiated downloads. Peer messages are not
populated with profile values automatically.
