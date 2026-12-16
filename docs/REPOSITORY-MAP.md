# ScholarMesh repository map

## Initial inventory (before implementation)

The workspace root contained only the two supplied project specifications, a
reference screenshot, the `.claude` directory, and `.agentic-web-reference`.
There was no root `package.json`, workspace manifest, application source,
database migration, or root Git repository. The reference directory is itself
an upstream Git checkout and is preserved as supplied.

The supplied Agentify reference contains the website skill, its documentation
and templates, `scripts/build_network.mjs`, and the browser runtime. The runtime
is to be copied byte-for-byte into the main site's public assets; the reference
checkout itself is not modified.

## Implemented workspace layout

This section is updated as the project is implemented. Paths listed here are
first-party ScholarMesh files; the upstream reference checkout remains at
`.agentic-web-reference/`.

- `apps/main-site/` — public React/Vite application and Agentify artifacts.
- `apps/peer-demo/` — independently served peer-network demonstration.
- `apps/api/` — Hono Worker API and D1 schema/seed guidance.
- `packages/` — shared schemas, domain data, deterministic engines, source
  registry, and shared configuration.
- `docs/` — architecture, data provenance, development, privacy, and compliance.
- `tests/` — workspace-level integration tests where applicable.
