import { createGraphiQLFetcher } from "@graphiql/toolkit";
import { GraphiQL } from "graphiql";
import "graphiql/graphiql.css";

interface Props {
  endpoint: string;
}

const DEFAULT_QUERY = `# Fetch the 5 most recent Stellar transactions
{
  transactions(limit: 5) {
    hash
    ledgerSequence
    sourceAccount
    successful
  }
}`;

/**
 * Full GraphiQL explorer panel pointed at the given endpoint.
 */
export function Explorer({ endpoint }: Props) {
  const fetcher = createGraphiQLFetcher({ url: endpoint });

  return (
    <div className="explorer-wrapper">
      <GraphiQL fetcher={fetcher} defaultQuery={DEFAULT_QUERY} />
    </div>
  );
}
