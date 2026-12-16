# Contributing

1. Use Node.js 22+ and pnpm 12.29.0.
2. Install with `pnpm install --frozen-lockfile`.
3. Keep source records explicitly sourced or marked as fictional demo data.
   Never invent real providers, deadlines, requirements, or funding.
4. Keep deterministic eligibility/funding behavior in the shared packages and
   add focused tests for behavior changes.
5. Do not edit either copied `public/runtime/` directory. Update the upstream
   reference or integration configuration only when its official source and
   revision are verified.
6. Run `pnpm typecheck`, `pnpm test`, `pnpm validate:network`, and the relevant
   application build before submitting changes.

Do not commit credentials, private student data, generated local databases,
deployment secrets, or real applicant documents. See `SECURITY.md`.
