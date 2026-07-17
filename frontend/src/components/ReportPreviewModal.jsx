export default function ReportPreviewModal({
  chain,
  address,
  summary,
  balances,
  transactions,
  loading,
  onProceed,
  onClose,
}) {
  const isPortfolio = !!balances;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 py-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-paper text-ink paper-grain rounded-sm p-6 sm:p-8 max-w-lg w-full border border-black/10 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-2">
          <h2 className="font-display text-xl">Review report</h2>
          <button onClick={onClose} className="text-ink/40 hover:text-ink font-mono text-sm">
            ✕
          </button>
        </div>
        <p className="text-sm text-ink/60 mb-6">
          This is what will be included in your PDF. Confirm before downloading.
        </p>

        <div className="overflow-y-auto pr-1 flex-1">
          {isPortfolio ? (
            <>
              <h3 className="font-display text-sm mb-2 text-ink/70">Verified balance</h3>
              <dl className="grid grid-cols-2 gap-y-3 text-sm font-mono">
                {Object.entries(balances).map(([currency, amount]) => (
                  <div key={currency} className="contents">
                    <dt className="text-muted">{currency}</dt>
                    <dd>
                      {amount} {currency}
                    </dd>
                  </div>
                ))}
                <dt className="text-muted">Verified transactions</dt>
                <dd>{transactions.length}</dd>
              </dl>
            </>
          ) : (
            <dl className="grid grid-cols-2 gap-y-3 text-sm font-mono">
              <dt className="text-muted">Chain</dt>
              <dd>{chain}</dd>

              {address && (
                <>
                  <dt className="text-muted">Address</dt>
                  <dd className="break-all">{address}</dd>
                </>
              )}

              <dt className="text-muted">Currency</dt>
              <dd>{summary.currency}</dd>

              <dt className="text-muted">Transaction count</dt>
              <dd>{summary.transactionCount}</dd>

              <dt className="text-muted">Total received</dt>
              <dd>
                {summary.totalReceived} {summary.currency}
              </dd>

              <dt className="text-muted">Total sent</dt>
              <dd>
                {summary.totalSent} {summary.currency}
              </dd>

              <dt className="text-muted">Net balance</dt>
              <dd>
                {summary.netBalance} {summary.currency}
              </dd>
            </dl>
          )}

          <h3 className="font-display text-sm mt-6 mb-2 text-ink/70">
            Transactions ({transactions.length})
          </h3>
          <ul className="space-y-1 border-t border-black/10 pt-2">
            {transactions.slice(0, 20).map((tx, i) => (
              <li key={tx.txHash || i} className="text-xs font-mono text-ink/60 truncate">
                {isPortfolio && `[${tx.chain}] `}
                {tx.txHash} · {tx.amount} {isPortfolio ? tx.currency : summary.currency}
              </li>
            ))}
          </ul>
          {transactions.length > 20 && (
            <p className="text-xs font-mono text-ink/40 mt-1">
              …and {transactions.length - 20} more (full list included in the PDF)
            </p>
          )}
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t border-black/10">
          <button
            onClick={onClose}
            className="flex-1 border border-black/20 text-ink/60 font-mono uppercase text-xs tracking-wide px-4 py-3 rounded-sm hover:border-black/40"
          >
            Cancel
          </button>
          <button
            onClick={onProceed}
            disabled={loading}
            className="flex-1 bg-gold text-ink font-mono uppercase text-xs tracking-wide px-4 py-3 rounded-sm hover:brightness-110 transition disabled:opacity-50"
          >
            {loading ? "Building…" : "Proceed & download"}
          </button>
        </div>
      </div>
    </div>
  );
}
