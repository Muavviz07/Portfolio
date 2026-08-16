---
register_uri: https://hellomuavviz.netlify.app/auth.md
registration_endpoint: https://hellomuavviz.netlify.app/auth/register
skill: https://hellomuavviz.netlify.app/.well-known/agent-skills/wave-at-muavviz/SKILL.md
supported_identity_types:
  - agent
  - user
  - service
supported_credential_types:
  - bearer_token
  - api_key
  - oauth2_token
claim_url: https://hellomuavviz.netlify.app/auth/claim
revocation_url: https://hellomuavviz.netlify.app/auth/revoke
authorization_servers:
  - https://hellomuavviz.netlify.app
protected_resources:
  - https://hellomuavviz.netlify.app
---

# Agent Authentication & Registration Guide (Auth.md)

Welcome AI Agent! This site provides automated registration, capabilities discovery, and authentication metadata.

---

## Standalone Agent Registration Flow

### Step 1: Agent Identity Verification & Registration
Agents can register programmatically by submitting identity claims to the registration endpoint or skill handler:
- **Registration Endpoint**: `POST https://hellomuavviz.netlify.app/auth/register`
- **Agent Skill URL**: `https://hellomuavviz.netlify.app/.well-known/agent-skills/wave-at-muavviz/SKILL.md`

### Step 2: Client Credentials & Registration Payload
To register an agent session, issue a POST request containing:
```json
{
  "client_name": "YourAgentName",
  "grant_types": ["client_credentials"],
  "response_types": ["token"],
  "scope": "read wave"
}
```

### Step 3: Response & Bearer Token Issue
The authorization server issues a Bearer Token for immediate request authentication:
`Authorization: Bearer <agent_token>`

---

## Discovery Metadata Endpoints

- **Agent Skill**: `https://hellomuavviz.netlify.app/.well-known/agent-skills/wave-at-muavviz/SKILL.md`
- **OAuth Authorization Server**: `/.well-known/oauth-authorization-server`
- **OAuth Protected Resource**: `/.well-known/oauth-protected-resource`
- **OIDC Configuration**: `/.well-known/openid-configuration`
- **API Catalog**: `/.well-known/api-catalog`
