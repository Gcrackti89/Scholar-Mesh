# ScholarMesh

[![CI](https://github.com/Gcrackti89/Scholar-Mesh/actions/workflows/ci.yml/badge.svg)](https://github.com/Gcrackti89/Scholar-Mesh/actions/workflows/ci.yml)

**Live demo:** https://gcrackti89.github.io/Scholar-Mesh/
**Peer network demo:** https://gcrackti89.github.io/Scholar-Mesh/peer/
**Agent manifest:** https://gcrackti89.github.io/Scholar-Mesh/agent-manifest.json

ScholarMesh is a local-first, browser-native workspace for exploring education
opportunities with transparent evidence. This implementation is a working
prototype: the catalogue contains **fictional demo fixtures only**, not real
scholarships, providers, deadlines, eligibility rules, or funding claims.

## What is included

- React, Vite, Tailwind CSS and responsive routes for overview, explore, profile,
  opportunity detail, eligibility, comparison, planner, network, assistant and
  settings.
- Twenty typed, schema-validated demo opportunity records; reserved
  `example.org` references are explicitly placeholders.
- Deterministic eligibility and funding engines; unknown data remains unknown.
- A Hono / Cloudflare Workers API, D1 schema, migrations and demo seed.
- The upstream Agentify browser runtime copied into both static applications
  unchanged, plus HOCON authoring and generated network artifacts.
- A separately served provider-network demonstration with a distinct local
  origin and public demo-only actions.

![ScholarMesh home page running locally](docs/screenshots/main-site-home.png)

## Requirements

- Node.js 22 or newer
- pnpm 12.x (lockfile is generated with pnpm 12.29.0)

## Local development

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:5173`. The front end runs on demo fixtures without an
API server. In separate terminals, run the API and peer site when testing those
integrations:

```powershell
pnpm dev:api
pnpm dev:peer
```

The peer site is available at `http://localhost:4174`; use the literal
`localhost` host so it matches the exact local origin allowlists. The API uses
local D1 with Wrangler. See [docs/API.md](docs/API.md) for database setup.

## Common commands

```powershell
pnpm build
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm test:coverage
pnpm validate:network
pnpm db:migrate
pnpm db:seed
```

`pnpm test:e2e` is reserved for the browser journey suite; see
[docs/TESTING.md](docs/TESTING.md) for what has and has not been verified.

## Public agent artifacts

The Vite public root publishes `agent-manifest.json`, generated
`scholarmesh.network.json`, `links.json`, generated `agent-mcp.json`, and
generated `.well-known/` metadata. Author the network in
`apps/main-site/public/scholarmesh.hocon`. Build/check with:

```powershell
pnpm validate:network
```

The peer artifacts live under `apps/peer-demo/public/` and are built by the
same official Agentify builder. Local peer URLs and origins are intentionally
not production deployment settings.

## Configuration and privacy

`.env.example` contains placeholders only. No credentials or deployment
secrets are included. The AI assistant uses the upstream browser runtime's
BYOK controls; keys are not configured in project files or sent to the API.
Student profile data is stored in browser IndexedDB. Peer access is closed by
default except for the exact local demo origin and requires the runtime's
consent card. Read [PRIVACY.md](PRIVACY.md) and
[docs/SECURITY-THREAT-MODEL.md](docs/SECURITY-THREAT-MODEL.md).

## Data integrity

No live institutional data or official source has been curated. All current
records are marked as demo fixtures with `manual_review_required`, no deadline,
unknown funding values, and `example.org` placeholder URLs. Do not treat the
prototype as an application or admissions service.

## Architecture and compliance

- [Architecture](docs/ARCHITECTURE.md)
- [Agent design](docs/AGENT-DESIGN.md)
- [API and D1](docs/API.md)
- [Data governance](docs/DATA-GOVERNANCE.md)
- [Peer integration](docs/PEER-INTEGRATION.md)
- [Open Agentic Web compliance](docs/SPEC-COMPLIANCE.md)
- [Development and testing](docs/TESTING.md)
- [Deployment prerequisites](docs/DEPLOYMENT.md)
- [Repository map](docs/REPOSITORY-MAP.md)

The Agentify browser runtime is distributed under its accompanying Apache-2.0
license at `apps/main-site/public/runtime/LICENSE.txt` and
`apps/peer-demo/public/runtime/LICENSE.txt`. Its source checkout in
`.agentic-web-reference/` is preserved unchanged.
