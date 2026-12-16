# Peer network integration

The local provider demonstration is a separate Vite application at
`http://localhost:4174`, distinct from the main app at
`http://localhost:5173`. Its exact network is `provider_scholarships`.
Both domains are loopback-only development origins, not a deployed peer site.

The peer manifest lists only its own network and a closed peer policy. Its
read-only bridge action returns the public `demo-opportunities.json` catalogue
and accepts only the main local caller origin. Every record is fictional.

The main network references
`http://localhost:4174/provider_scholarships.network.json`, labels the network
for the consent card, and allows only `http://localhost:4174`. The Network page
describes the exact origin, network, purpose and proposed fields. The official
runtime asks for consent before it fetches the peer's public files. Denial
means no peer request is made.

The peer receives only the exact request text after approval. No BYOK key,
profile, grades, identity, documents or contacts are part of the peer action.
Before hosting, replace the URL in the main HOCON, `link_labels`, manifest
`allowed_peers`, and peer `callerOrigins` with a reviewed HTTPS origin; update
deployment headers and verify browser CORS and consent behavior.
