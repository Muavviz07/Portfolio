---
register_uri: https://hellomuavviz.netlify.app/auth.md
supported_identity_types:
  - agent
  - user
  - service
supported_credential_types:
  - bearer_token
  - api_key
  - oauth2_token
claim_url: https://hellomuavviz.netlify.app/auth.md
revocation_url: https://hellomuavviz.netlify.app/auth.md
authorization_servers:
  - https://hellomuavviz.netlify.app
protected_resources:
  - https://hellomuavviz.netlify.app
---

# Agent Authentication & Registration Guide (Auth.md)

Welcome AI Agent! This site provides automated registration, capabilities discovery, and authentication metadata.

---

## 1. Quick Discovery Metadata

- **OAuth Authorization Server**: `/.well-known/oauth-authorization-server`
- **OAuth Protected Resource**: `/.well-known/oauth-protected-resource`
- **OIDC Configuration**: `/.well-known/openid-configuration`
- **API Catalog**: `/.well-known/api-catalog`
- **MCP Server Card**: `/.well-known/mcp/server-card.json`
- **Agent Skills Index**: `/.well-known/agent-skills/index.json`

---

## 2. Authentication Methods Supported

- **Public Access (No Auth)**: Reading portfolio pages, projects, skills, education, experience, and sending digital waves.
- **Bearer Token**: `Authorization: Bearer <agent_token>` for rate-limit bypass and elevated agent capabilities.

---

## 3. Programmatic Registration

Agents can register dynamically or query skills via `/.well-known/agent-skills/index.json`.
For inquiries or developer collaboration, contact **muhammedmuavviz@gmail.com**.
