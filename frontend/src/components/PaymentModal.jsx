import { useState } from "react";

export default function PaymentModal({ invoice, loading, checking, error, onCheck, onClose }) {
  const [copied, setCopied] = useState(false);

  function copyAddress() {
    navigator.clipboard.writeText(invoice.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const expiresAt = invoice.expires_at ? new Date(invoice.expires_at) : null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 py-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-paper text-ink paper-grain rounded-sm p-6 sm:p-8 max-w-sm w-full border border-black/10 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-2">
          <h2 className="font-display text-xl">Unlock this report</h2>
          <button onClick={onClose} className="text-ink/40 hover:text-ink font-mono text-sm">
            ✕
          </button>
        </div>

        {loading ? (
          <p className="text-sm text-ink/60 mt-4">Preparing your invoice…</p>
        ) : (
          <>
            <p className="text-sm text-ink/60 mb-6">
              Send exactly the amount below to this BTC address. Reports unlock automatically
              once the payment is confirmed on-chain — no need to tell us, just click "I've
              paid" after sending.
            </p>

            <div className="space-y-4 font-mono text-sm">
              <div>
                <p className="text-muted text-xs uppercase tracking-wide mb-1">Send exactly</p>
                <p className="text-xl text-stampGreen">{invoice.amount_btc} BTC</p>
                <p className="text-ink/50 text-xs">
                  (${invoice.price_usd} at today's rate — the odd decimals are intentional, so
                  we can match your payment automatically)
                </p>
              </div>

              <div>
                <p className="text-muted text-xs uppercase tracking-wide mb-1">To this address</p>
                <div className="flex items-center gap-2">
                  <p className="break-all bg-white border border-black/10 rounded-sm px-3 py-2 flex-1">
                    {invoice.address}
                  </p>
                  <button
                    onClick={copyAddress}
                    className="border border-black/20 rounded-sm px-3 py-2 text-xs uppercase hover:border-black/40 whitespace-nowrap"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              {expiresAt && (
                <p className="text-xs text-ink/50">
                  This invoice amount is valid until {expiresAt.toLocaleTimeString()}. If it
                  expires, just reopen this dialog for a fresh one.
                </p>
              )}
            </div>

            {error && (
              <p className="mt-4 text-stampRed text-xs font-mono border border-stampRed/30 rounded-sm px-3 py-2">
                {error}
              </p>
            )}

            <button
              onClick={onCheck}
              disabled={checking}
              className="w-full mt-6 bg-gold text-ink font-mono uppercase text-sm tracking-wide px-6 py-3 rounded-sm hover:brightness-110 transition disabled:opacity-50"
            >
              {checking ? "Checking blockchain…" : "I've paid — check now"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
