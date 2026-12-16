# Devpost Draft

## Title

ScholarMesh: An Open Agentic Network for Education Opportunities

## Elevator pitch

ScholarMesh is a browser-native scholarship discovery prototype that combines
student-focused search, deterministic eligibility and funding explanations,
source evidence, application planning, official Agentify runtime integration,
and consent-controlled peer networking.

## About

ScholarMesh is implemented with React, TypeScript, Vite, Tailwind CSS, Hono,
Cloudflare Workers/D1 support, Vitest, Playwright, and the Cognizant Open
Agentic Web Agentify runtime. It demonstrates public agent manifests and
resolved Neuro SAN networks, browser execution, grounded local actions,
BYOK controls, and a separate peer-demo application.

## Inspiration

Students encounter scattered scholarship information across many institutional
and government websites. The project explores how source evidence,
deterministic rules, and browser-native agent interoperability can make that
information easier to inspect and compare.

## What it does

- Searches fictional demo opportunity records.
- Builds an IndexedDB-local student profile.
- Evaluates MEETS, DOES_NOT_MEET, and UNKNOWN eligibility states.
- Separates tuition, waiver, stipend, living support, and unknown costs.
- Generates an application checklist.
- Runs one front agent and specialist agent declarations through the official
  browser runtime.
- Shows consent before a separate-origin peer request.
- Keeps BYOK credentials out of project files and backend services.

## How it was built

The current implementation uses an pnpm monorepo, strict TypeScript, Zod,
shared domain engines, a Hono API, D1 migrations, and two Vite applications.
The Agentify runtime is copied unchanged from pinned upstream revision
`5aa9057dbef821083660eedae26ed507f7c16784`; HOCON is converted with the
official `build_network.mjs` validator.

## Challenges

The official runtime requires a precise HOCON and manifest schema. It also
requires public CORS-enabled hosting and real browser security boundaries for
hosted peer interoperability. Provider credentials and separate HTTPS origins
remain human-only deployment prerequisites.

## Accomplishments

- 16 passing unit tests and 100% coverage within the configured engine scope.
- 6 passing Chromium journeys.
- Production builds for both front ends and a Worker dry-run build.
- Official network validation for both the main and peer networks.
- Byte-identical unchanged runtime copies across both applications.

## Learnings

Browser-native agent systems require data grounding and protocol artifacts
rather than free-form response generation alone. Explicit privacy boundaries,
deny-by-default peer consent, and deterministic domain engines are necessary
for trustworthy user-facing results.

## Next steps

- Curate source-backed real scholarship records.
- Configure Cloudflare Pages, Workers, D1, and HTTPS origins.
- Replace local peer URLs and allowlists.
- Test live BYOK providers and hosted peer consent.
- Capture real deployment screenshots and a sub-two-minute browser recording.

## Technologies

React, TypeScript, Vite, Tailwind CSS, Hono, Cloudflare D1/Workers, Zod,
pnpm, Neuro SAN HOCON, Vitest, Playwright, GitHub Actions, Cognizant Open
Agentic Web Agentify runtime.
