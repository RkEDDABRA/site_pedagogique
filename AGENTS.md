# Architecture rules

- Keep the Diététique S1 anatomy course behind the shared `dn-s1` course gate, and use `/chapitre/:num` for its chapter routes so chapter navigation resolves reliably.
- Keep repeated Master activity entries in a typed data module separate from page presentation so activity updates stay content-only.
- Protect the app-hosted MCP endpoint with OAuth token verification and preserve consent return paths through sign-in to authenticate external callers safely.