# Contributing to stellar-graphql-explorer

## Prerequisites

- Node.js 18+
- npm 9+

## Getting Started

```bash
git clone https://github.com/Soro-Testing-ORG/Stellar-GraphQL-Explorer
cd Stellar-GraphQL-Explorer
npm install
npm run dev
```

## Project Layout

| File | Purpose |
|------|---------|
| `src/App.tsx` | Root shell — header, endpoint bar, layout |
| `src/components/Explorer.tsx` | GraphiQL panel |
| `src/components/EndpointBar.tsx` | Editable endpoint URL input |

## How to Contribute

1. Find an issue labeled `good first issue` or `complexity: trivial`
2. Comment on it before starting
3. Fork, branch (`feat/my-feature`), implement, open a PR
4. Link the issue with `Closes #<number>`

## Code Style

```bash
npm run lint    # ESLint
```

All lint warnings must be resolved before a PR is merged.

## Questions?

Open a [GitHub Discussion](https://github.com/Soro-Testing-ORG/Stellar-GraphQL-Explorer/discussions).
