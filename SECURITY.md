# Security policy

ScholarMesh is a prototype. Do not use it to submit applications or make
funding decisions. Never include API keys, passwords, passport details,
documents, or direct contact details in an issue.

Report a suspected vulnerability privately to the maintainers before public
disclosure. Include the affected component, impact, and safe reproduction
details. Do not test against third-party networks or services without
authorization.

Security boundaries and known limitations are documented in
[docs/SECURITY-THREAT-MODEL.md](docs/SECURITY-THREAT-MODEL.md). The API rate
limit is isolate-local and is not a substitute for an edge-level production
rate limiter. No production deployment has been configured.
