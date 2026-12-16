# ScholarMesh Sub-Two-Minute Demo Script

Target runtime: 1 minute 50 seconds. Use the entrant's own voice. Do not use
AI-generated narration if the challenge rules require a human voiceover.

| Time      | Screen/action               | Spoken message                                                                                                               |
| --------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 0:00-0:15 | ScholarMesh home page       | "ScholarMesh is a local-first, evidence-based scholarship discovery workspace."                                              |
| 0:15-0:35 | Explore page                | Search for "AI", choose the MSc filter, and show that fixtures are explicitly labelled DEMO.                                 |
| 0:35-0:55 | Opportunity detail          | Open a fixture and show the source-evidence and unknown-funding states.                                                      |
| 0:55-1:15 | Eligibility and compare     | Run the deterministic assessment and compare unknown tuition/stipend components.                                             |
| 1:15-1:35 | Network and consent         | Show the two internal agent groups, then attempt to contact the separate local peer and demonstrate deny-by-default consent. |
| 1:35-1:50 | Assistant and privacy       | Open the assistant, show the official runtime/BYOK setup and execution trace; explain that no key or profile is shared.      |
| 1:50-1:59 | GitHub and public artifacts | Show the public manifest/network URLs and repository; do not claim a real university partnership or deployment.              |

Before recording:

1. Run `pnpm dev`, `pnpm dev:peer`, and `pnpm dev:api` in separate terminals.
2. Verify that every opportunity remains visibly labelled as a demo fixture.
3. Clear saved profile and BYOK state before the browser recording.
4. Do not enter a real API key into the demo.
5. Capture the running app only after local servers are healthy.
