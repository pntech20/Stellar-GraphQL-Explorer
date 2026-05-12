# stellar-graphql-explorer

A lightweight browser UI for exploring Stellar and Soroban data via GraphQL — built for use with [stellar-graphql-indexer](https://github.com/Soro-Testing-ORG/Stellar-GraphQL-Indexer).

Think Apollo Studio or GraphiQL, but pre-configured for the Stellar ecosystem.

## Features

- Full GraphiQL editor with schema introspection, autocomplete, and syntax highlighting
- Configurable endpoint bar — point it at any GraphQL server
- Endpoint persisted to `localStorage` across sessions
- Zero backend required — runs entirely in the browser

## Status

🚧 **Early development.** Core explorer shell is working. Contributions welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. Set the endpoint to your running indexer (default: `http://localhost:4000/graphql`).

## Build

```bash
npm run build   # production build → dist/
npm run preview # preview production build locally
```

## Project Structure

```
src/
  App.tsx                  # Root shell — header + explorer layout
  components/
    Explorer.tsx           # GraphiQL panel
    EndpointBar.tsx        # Editable endpoint URL input
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
