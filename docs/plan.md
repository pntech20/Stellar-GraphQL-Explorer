# Build Plan

Ordered from most foundational to least critical.

---

## Phase 1 — Core Shell ✅ (done)
*The working explorer that contributors can run today.*

| # | Task | Status |
|---|------|--------|
| 1.1 | Vite + React + TypeScript project | ✅ |
| 1.2 | GraphiQL panel (`Explorer.tsx`) | ✅ |
| 1.3 | Configurable endpoint bar (`EndpointBar.tsx`) | ✅ |
| 1.4 | Endpoint persisted to `localStorage` | ✅ |
| 1.5 | CI — lint + build on every push/PR | ✅ |

---

## Phase 2 — UX Improvements
*Makes the tool noticeably better to use. Good contributor territory.*

| # | Task | Notes |
|---|------|-------|
| 2.1 | Connection status indicator on `EndpointBar` | Ping endpoint, show green/red dot |
| 2.2 | Default query examples pre-loaded in editor | Stellar-specific: transactions, contractEvents |
| 2.3 | Dark/light theme toggle | GraphiQL supports theming via CSS variables |
| 2.4 | Keyboard shortcut reference panel | Show common GraphiQL shortcuts |

**Milestone:** A new user opens the app and immediately knows what to query.

---

## Phase 3 — Saved Queries
*Lets users bookmark and share useful queries.*

| # | Task | Notes |
|---|------|-------|
| 3.1 | Save named queries to `localStorage` | Simple key-value store |
| 3.2 | Saved queries sidebar | List, load, delete saved queries |
| 3.3 | Export/import queries as JSON | Share query collections |

**Milestone:** Users can build a personal library of Stellar queries.

---

## Phase 4 — Live Event Stream
*Real-time Soroban contract event viewer.*

| # | Task | Notes |
|---|------|-------|
| 4.1 | WebSocket transport via `@graphiql/toolkit` | Requires indexer subscription support |
| 4.2 | Event stream panel | Subscribe to `contractEvents` in real time |
| 4.3 | Filter events by contract ID | Input + client-side filter |

**Milestone:** Watch Soroban contract events fire live in the browser.

---

## Phase 5 — Deployment & Polish
*Makes the project production-ready and discoverable.*

| # | Task | Notes |
|---|------|-------|
| 5.1 | GitHub Pages deploy via Actions | Auto-deploy `dist/` on push to `main` |
| 5.2 | `CHANGELOG.md` | Track releases |
| 5.3 | Accessibility audit | Keyboard nav, ARIA labels, contrast |
| 5.4 | Bundle size optimisation | Lazy-load Monaco editor |

---

## Contributor Issue Map

```
Phase 1 → maintainer-led (done)
Phase 2 → open as complexity: trivial / medium issues  ← current
Phase 3 → open after Phase 2 is complete
Phase 4 → depends on indexer subscription support
Phase 5 → open as complexity: trivial issues
```
