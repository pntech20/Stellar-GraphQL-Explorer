# Architecture

## Overview

A static single-page application that wraps GraphiQL and points it at a configurable GraphQL endpoint. No backend, no auth, no build-time config — just a browser app you drop in front of any GraphQL server.

## Component Tree

```
App
├── Header
│   ├── AppTitle
│   └── EndpointBar       ← editable URL input, persisted to localStorage
└── Explorer              ← full GraphiQL panel (editor, schema, history, docs)
```

## Data Flow

```
User types query
      │
      ▼
GraphiQL editor (Monaco-based)
      │  POST {endpoint}
      ▼
Stellar GraphQL Indexer  (or any GraphQL server)
      │  JSON response
      ▼
GraphiQL result pane
```

No state management library needed. The only state is:
- `endpoint` — stored in `App` and `localStorage`
- GraphiQL's internal state (query, variables, response, history) — managed by the `graphiql` library

## Key Dependencies

| Package | Purpose |
|---------|---------|
| `graphiql` | Full GraphQL IDE — editor, schema explorer, docs, history |
| `@graphiql/toolkit` | `createGraphiQLFetcher` — handles HTTP + WebSocket transport |
| `@apollo/client` | Available for custom query hooks in future panels |
| `vite` | Build tool — fast dev server, static output |

## File Structure

```
src/
  App.tsx               # Root — layout, endpoint state
  App.css               # Global styles
  main.tsx              # React entry point
  components/
    Explorer.tsx        # GraphiQL wrapper
    EndpointBar.tsx     # URL input bar
```

## Deployment

The app builds to a static `dist/` directory. Deploy anywhere:

```bash
npm run build   # → dist/
```

- **Vercel / Netlify** — drop the repo, zero config
- **GitHub Pages** — push `dist/` to `gh-pages` branch
- **Self-hosted** — serve `dist/` with any static file server (nginx, caddy)

## Future Panels (Phase 2+)

The shell is designed to support additional panels alongside GraphiQL:

- **Schema Browser** — visual type graph
- **Event Stream** — live Soroban contract events via GraphQL subscriptions
- **Saved Queries** — named query bookmarks stored in localStorage
