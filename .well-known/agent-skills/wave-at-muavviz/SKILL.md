---
name: wave-at-muavviz
description: Send a digital wave or note to Md Muavviz (Software Engineer)
---

# Wave at Muavviz Agent Skill

This skill enables AI agents to send a digital high-five or note to Md Muavviz.

## Parameters
- `name`: (Optional) Name or handle of the sender or AI agent.
- `message`: (Optional) Greeting, message, or project inquiry.
- `contact`: (Optional) Email address or handle for reply.

## Execution
POST payload to `https://hellomuavviz.netlify.app/wave` or trigger via WebMCP `navigator.modelContext.provideContext()`.
