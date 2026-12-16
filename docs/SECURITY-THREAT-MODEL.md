# Security threat model

## Assets and boundaries

- Browser-held BYOK credentials and local student profile.
- Public agent manifests/network instructions and static demo catalogue.
- Hono API request data and D1 demo catalogue.
- Cross-origin peer response and consent decision.

## Threats and mitigations

| Threat                                  | Current mitigation                                                                                             | Remaining risk                                                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Prompt injection in source or peer text | Treat outputs as data in network instructions; schemas and text rendering                                      | LLM may still be influenced; don't use the demo for high-impact decisions                    |
| Credential leakage to peer or backend   | Runtime handles BYOK; peer receives request text only; no key fields in API                                    | Provider sees prompts/tool results; browser runtime storage is subject to same-origin access |
| Unapproved peer fetch                   | Runtime peer allowlist is closed and the official consent card precedes contact; UI preview lists exact fields | Local static preview; production HTTPS origin is not configured                              |
| Malformed request or unknown ID         | Zod validation, bounded query parameters, safe API errors                                                      | Further abuse controls required before public hosting                                        |
| Cross-origin misuse                     | Exact local CORS origins and closed peer list                                                                  | Development CORS behavior differs from production deployment                                 |
| Fabricated opportunity information      | Every record uses explicit demo labeling and null funding/deadlines                                            | Keep labels and source registry provenance intact in future data imports                     |

## Known gaps

- Application-level in-memory API throttling is isolate-local; add an edge
  rate-limit service before public deployment.
- No production CSP/HTTP headers configuration or security scanner pipeline is
  included.
- Runtime does not enforce a ScholarMesh-specific field allowlist on arbitrary
  user-written peer request text; the user sees the request in consent UI and
  the instructions prohibit private information. Never inject saved profile
  data into peer calls.
- The required separate HTTPS peer origin and adversarial/runtime interoperability
  tests have not been deployed or verified.
- No credential, profile or peer request is logged by ScholarMesh.
