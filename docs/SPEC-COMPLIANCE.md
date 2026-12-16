# Specification compliance and verification

## Profile and upstream provenance

- **Open Agentic Web profile:** MVP Profile **0.3**, dated 2026-11-18, as
  identified by the supplied ScholarMesh specification. This workspace has not
  independently verified a later profile publication.
- **Upstream checkout SHA:** `5aa9057dbef821083660eedae26ed507f7c16784`,
  confirmed by `git -C .agentic-web-reference rev-parse HEAD`.
- **Agentify skill revision:** the skill and runtime are from that same
  preserved checkout.
- **Runtime integration:** the upstream `skills/agentify-website/runtime/`
  directory is copied unchanged to both static apps. The official
  `scripts/build_network.mjs` generates each resolved network and its discovery
  files. The reference checkout is retained at `.agentic-web-reference/`.

## Gate status

| Gate                               | Status                             | Evidence / limits                                                                                                                                                                     |
| ---------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 — pnpm monorepo                  | Implemented                        | Workspace manifests, lockfile, strict shared TypeScript configuration, required app/package folders and documentation foundations are present.                                        |
| 2 — main UI                        | Implemented                        | Responsive React/Vite/Tailwind routes and usable search, profile, compare, planner, network, assistant and settings controls are present. Browser E2E is separate from build checks.  |
| 3 — typed demo data                | Implemented                        | Twenty fictional provider/opportunity fixtures, Zod schemas and `example.org` placeholders; all deadlines and funding values remain unknown. No real data is claimed.                 |
| 4 — deterministic engines          | Implemented                        | Eligibility and funding logic plus targeted tests. Coverage command and result are recorded below after execution.                                                                    |
| 5 — Hono Worker / D1               | Implemented locally                | Health, catalogue, eligibility, funding, source-status and peer routes; D1 schema/migrations/seed instructions. No remote database or deployment has been configured.                 |
| 6 — official runtime and artifacts | Implemented                        | Main and peer runtime copies and builder-generated network, manifest discovery and bridge outputs. The runtime has not been edited.                                                   |
| 7 — grounded actions / privacy     | Implemented, not live-LLM verified | Local website actions call deterministic code. Runtime BYOK, trace, consent and peer policies are wired. Provider credentials were not supplied; no paid or live model call was made. |
| 8 — separate peer                  | Local demo implemented             | Independent `apps/peer-demo` manifest/network/action bridge and separate local origin. **A distinct HTTPS origin is not deployed or claimed.**                                        |
| 9 — quality audit                  | Implemented locally                | Unit, coverage, Chromium, network, build, lint, formatting and dependency audits have results recorded below. Hosted and live-provider tests remain blocked.                          |
| 10 — CI and deployment preparation | CI implemented; deployment blocked | `.github/workflows/ci.yml` runs install, formatting, lint, typecheck, coverage, network validation, build and E2E. Cloudflare credentials and HTTPS origins are absent.               |
| 11 — demo and final audit          | Implemented locally                | A real local screenshot and sub-two-minute demo/Devpost drafts exist. Live recording, deployed screenshots and public submission remain human actions.                                |

## Verification run

- Upstream revision: verified as
  `5aa9057dbef821083660eedae26ed507f7c16784`.
- `pnpm typecheck`, `pnpm build`, `pnpm lint`, and `pnpm format:check` passed.
  The build reports upstream Zod annotation and main-bundle-size warnings;
  neither failed the build.
- `pnpm test:coverage` passed: 16 tests across 3 files. The configured
  coverage scope reports 100% statements, branches, functions and lines; this
  is not a claim of whole-repository coverage.
- `pnpm test:e2e` passed: 6 Chromium journeys, including local profile
  persistence, the no-network peer-denial path, and assistant runtime startup
  without a provider key. A live model call was not made.
- `pnpm validate:network` passed for both generated networks. The main network
  reports one intentional warning because its product-specific `partner_rules`
  differ from the generic booking-oriented template.
- Runtime source trees in the main and peer apps are byte-identical across all
  39 files (SHA-256 comparison).
- `pnpm audit --prod` passed with no known vulnerabilities after upgrading
  `drizzle-orm` to `^0.45.2` (resolved `0.45.4`).
- GitHub Actions CI is prepared at `.github/workflows/ci.yml`; it does not
  deploy and no remote workflow run is claimed.

A successful local build or browser test does not prove deployment, hosted
CORS, or cross-origin agent execution.

## Intentionally incomplete / not claimed

- No verified real university, government, foundation, or scholarship source
  data; no real deadlines, eligibility or funding assertions.
- No production HTTPS domains, Cloudflare account, secrets, DNS, publishing,
  deployment, remote CI deployment workflow, or remote D1 setup.
- No end-to-end remote agent invocation using a user's live BYOK credential.
- No hosted proof of consent denial, key isolation, router pinning, malformed
  network failure, composition-cycle handling or network budget enforcement.
- Current peer URL/allowlists are local-only and must be replaced with exact
  reviewed HTTPS origins before any public deployment.
