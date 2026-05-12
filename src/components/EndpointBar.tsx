interface Props {
  endpoint: string;
  onChange: (url: string) => void;
}

/**
 * Editable URL bar for switching the target GraphQL endpoint.
 *
 * TODO: add connection status indicator (ping endpoint on change)
 */
export function EndpointBar({ endpoint, onChange }: Props) {
  return (
    <div className="endpoint-bar">
      <label htmlFor="endpoint-input" className="endpoint-label">
        Endpoint
      </label>
      <input
        id="endpoint-input"
        className="endpoint-input"
        type="url"
        value={endpoint}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        aria-label="GraphQL endpoint URL"
      />
    </div>
  );
}
