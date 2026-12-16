# Architecture

## Product and data flow

```text
React/Vite main site ── local IndexedDB profile / localStorage planner state
        │
        ├── shared domain + Zod schemas + deterministic engines
        ├── local demo source registry
        ├── official browser Agentify runtime ── visitor-selected LLM provider
        │       └── exact consent-gated local peer network (separate origin)
        └── optional Hono Worker API ── Cloudflare D1 binding/migrations
```

The browser is the product and agent execution surface. Eligibility/funding
decisions are deterministic shared code, not LLM decisions. The API is a
typed catalogue/engine surface and is not an LLM proxy. The page can operate
without the API using the same DEMO FIXTURES from `packages/source-registry`.

## Workspace

- `apps/main-site`: React, Vite, Tailwind v4, React Router and local-first user
  experience.
- `apps/peer-demo`: separately served sample website on a local port, with its
  own public manifest, network, actions and runtime.
- `apps/api`: Hono Worker, D1 binding and schema.
- `packages/domain`, `schemas`, `eligibility-engine`, `funding-engine`,
  `source-registry`, `shared-config`: shared TypeScript contracts and behavior.

## Trust boundaries

- Student profile is local and is not submitted to API requests by the UI.
- User-selected LLM provider receives assistant messages and data used to
  answer; BYOK key never goes to the API or peer network.
- A peer receives only the request text after the official runtime's consent.
  The local allowlist is exact and must be replaced with actual production
  origins before hosting.
- Peer and source content are untrusted data. The front agent receives
  grounding instructions; the API validates input with Zod.
- D1 contains demo indexes only. Application decisions and transactions are
  out of scope.

## Deployment shape

Static main and peer builds publish public Agentify artifacts; the Hono Worker
can be deployed separately. The repository has no production origins, Cloudflare
account identifiers, deployment secrets, DNS changes, CI deploy workflow, or
live data source configured. See `docs/DEPLOYMENT.md`.
