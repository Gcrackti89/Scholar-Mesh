# Deployment status and instructions

The static main site is deployed on GitHub Pages since Dec 22, 2026:
https://gcrackti89.github.io/Scholar-Mesh/ (built output on the `gh-pages`
branch; peer URLs point at the live origin). The API, DNS, Cloudflare
account, credentials, production origins and CI deployment secrets have not
been configured. Do not interpret a local build as deployment success for
those parts.

For a future deployment:

1. Choose distinct HTTPS origins for `apps/main-site` and `apps/peer-demo`.
2. Replace the local peer URL and exact allowlists in the main HOCON/manifest
   and peer bridge with those reviewed origins.
3. Configure exact API CORS origins, Cloudflare D1 binding and account secrets
   outside public `VITE_*` variables.
4. Run network builder validation, unit tests, type checks, all app builds,
   security checks and browser consent tests.
5. Deploy the API, apply D1 migrations in a controlled step, then publish the
   two static apps. Verify all manifest, network, bridge, runtime and
   `.well-known/` URLs over HTTPS and test in an external browser.

The upstream runtime may require CORS-compatible static hosting for public
network/manifest artifacts and the peer origin. Configure security headers and
cache policy only after validating their effect on runtime workers and module
loading. Deployment credentials must be stored as hosting secrets; never in
source or client bundles.
