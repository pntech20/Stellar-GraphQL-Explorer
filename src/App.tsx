import { useState } from "react";
import { Explorer } from "./components/Explorer";
import { EndpointBar } from "./components/EndpointBar";
import "./App.css";

const DEFAULT_ENDPOINT = "http://localhost:4000/graphql";

function App() {
  const [endpoint, setEndpoint] = useState(
    () => localStorage.getItem("explorer_endpoint") ?? DEFAULT_ENDPOINT,
  );

  function handleEndpointChange(url: string) {
    setEndpoint(url);
    localStorage.setItem("explorer_endpoint", url);
  }

  return (
    <div className="app">
      <header className="app-header">
        <span className="app-title">Stellar GraphQL Explorer</span>
        <EndpointBar endpoint={endpoint} onChange={handleEndpointChange} />
      </header>
      <main className="app-main">
        <Explorer endpoint={endpoint} />
      </main>
    </div>
  );
}

export default App;
