import { createGraphiQLFetcher } from "@graphiql/toolkit";
import { GraphiQL } from "graphiql";
import "graphiql/graphiql.css";

interface Props {
  endpoint: string;
}

/**
 * Full GraphiQL explorer panel pointed at the given endpoint.
 *
 * TODO: inject default query examples for Stellar-specific queries
 * (transactions, contractEvents) so new users have a starting point.
 */
export function Explorer({ endpoint }: Props) {
  const fetcher = createGraphiQLFetcher({ url: endpoint });

  return (
    <div className="explorer-wrapper">
      <GraphiQL fetcher={fetcher} />
    </div>
  );
}
