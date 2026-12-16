# API and D1

The Hono Worker lives in `apps/api`. Local Vite development proxies `/api` to
`http://127.0.0.1:8787`; the UI itself uses local fixtures as a fallback.

## Endpoints

| Method and path                                                        | Behavior                                                   |
| ---------------------------------------------------------------------- | ---------------------------------------------------------- |
| `GET /api/v1/health`                                                   | Health and demo-mode indicator                             |
| `GET /api/v1/opportunities?q=&country=&degree=&field=&page=1&limit=12` | Bounded, validated, paginated demo catalogue               |
| `GET /api/v1/opportunities/:id`                                        | One known demo record                                      |
| `POST /api/v1/eligibility/evaluate`                                    | Zod-validated profile and deterministic evaluation         |
| `POST /api/v1/funding/compare`                                         | Up to five IDs, structured funding output                  |
| `POST /api/v1/sources/check`                                           | Recorded evidence status; does not claim live verification |
| `GET /api/v1/peers`                                                    | Local peer metadata                                        |
| `GET /api/v1/admin/import-jobs`                                        | Limited import-job metadata for local operations           |

Errors use `{ "error": { "code": "...", "message": "..." } }`. CORS accepts
only the exact local main/peer origins in `wrangler.toml`. A small isolate-local
limit is included as a development safeguard, not distributed production
rate-limiting.

## D1 local workflow

```powershell
pnpm db:migrate
pnpm db:seed
pnpm dev:api
```

`0001_schema.sql` creates providers, opportunities, eligibility criteria,
funding components, sources, source checks and import-job tables.
`0002_demo_seed.sql` inserts a synthetic index of twenty fixture records.
Values are not real institutional data; rich typed fixtures in
`packages/source-registry` remain the validated API response source.

`db:generate` uses Drizzle Kit and requires real Cloudflare account credentials
for remote D1 generation. No credentials are supplied or required for local
migrations. Do not deploy or run remote migrations as part of this prototype.
