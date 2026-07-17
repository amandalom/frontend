import StampBadge from "./StampBadge.jsx";

export function TxResultCard({ result }) {
  if (!result.found) {
    return (
      <div className="bg-paper text-ink paper-grain rounded-sm p-5 sm:p-8 border border-black/10">
        <StampBadge status="not_found" />
        <p className="mt-4 text-sm text-ink/70 break-words">
          No transaction with hash <span className="font-mono break-all">{result.txHash}</span> was
          found on {result.chain}. Double-check the hash and chain, or it may not have
          broadcast yet.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-paper text-ink paper-grain rounded-sm p-5 sm:p-8 border border-black/10">
      <StampBadge status={result.tokenFound === false ? "not_found" : "verified"} />
      {result.note && (
        <p className="mt-4 text-sm text-ink/70 bg-gold/10 border border-gold/30 rounded-sm px-3 py-2">
          {result.note}
        </p>
      )}
      <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-sm font-mono">
        <dt className="text-muted">Chain</dt>
        <dd className="break-all">{result.chain}</dd>
        <dt className="text-muted">Tx hash</dt>
        <dd className="break-all">{result.txHash}</dd>
        <dt className="text-muted">Confirmations</dt>
        <dd>{result.confirmations}</dd>
        <dt className="text-muted">Amount</dt>
        <dd>
          {result.amount} {result.currency}
        </dd>
        {result.timestamp && (
          <>
            <dt className="text-muted">Timestamp</dt>
            <dd>{result.timestamp}</dd>
          </>
        )}
        {result.status && (
          <>
            <dt className="text-muted">Status</dt>
            <dd>{result.status}</dd>
          </>
        )}
      </dl>
    </div>
  );
}

export function AddressSummaryCard({ summary }) {
  return (
    <div className="bg-paper text-ink paper-grain rounded-sm p-5 sm:p-8 border border-black/10">
      <h3 className="font-display text-lg mb-4">Wallet totals</h3>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-sm font-mono">
        <dt className="text-muted">Transactions found</dt>
        <dd>{summary.transactionCount}</dd>
        <dt className="text-muted">Total received</dt>
        <dd>
          {summary.totalReceived.toFixed(6)} {summary.currency}
        </dd>
        <dt className="text-muted">Total sent</dt>
        <dd>
          {summary.totalSent.toFixed(6)} {summary.currency}
        </dd>
        <dt className="text-muted">Net balance</dt>
        <dd>
          {summary.netBalance.toFixed(6)} {summary.currency}
        </dd>
      </dl>
    </div>
  );
}
