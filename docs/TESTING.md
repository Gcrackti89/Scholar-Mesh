# Build and testing

## Local checks

```powershell
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm test:coverage
pnpm validate:network
pnpm build
```

Eligibility and funding engine tests target deterministic behavior and unknown
data handling. The Vitest coverage gate is configured for at least 90% line,
function, branch and statement coverage of those engine modules.

## Browser tests

`pnpm test:e2e` runs six Chromium journeys for explore, profile persistence,
opportunity evidence, peer-denial behavior, the home workspace, and assistant
runtime boot/BYOK UI. The suite currently requires no provider key.

Hosted-origin tests for consent before network request, live key isolation,
malformed remote networks, composition cycles, redirects, and runtime budget
exhaustion require separately deployed HTTPS origins and user/provider
configuration. They must not be reported as passed from local-only tests.

## Evidence status

Do not call tests passed unless the exact command was run in the current
workspace. The generated compliance report records the commands that were
actually validated and the gaps that remain.
