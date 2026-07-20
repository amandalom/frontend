import { useState } from "react";
import { TxResultCard, AddressSummaryCard } from "../components/ResultCards.jsx";
import { useBalance } from "../context/BalanceContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import AuthModal from "../components/AuthModal.jsx";
import ReportPreviewModal from "../components/ReportPreviewModal.jsx";
import PaymentModal from "../components/PaymentModal.jsx";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
const CHAINS = ["BTC", "ETH", "BNB", "TRON"];
const NATIVE_SYMBOL = { BTC: "BTC", ETH: "ETH", BNB: "BNB", TRON: "TRX" };
// Which chains this tool can check USDT on, alongside the native coin.
const USDT_SUPPORTED = { BTC: false, ETH: true, BNB: true, TRON: true };

/**
 * Parses a fetch response as JSON, but fails with a clear, actionable
 * message instead of a cryptic "JSON.parse: unexpected character" error
 * when the server returned something else entirely — most often an HTML
 * 404/500 page because the backend is stale, misconfigured, or the wrong
 * VITE_API_BASE_URL is pointing somewhere that isn't this API at all.
 */
async function parseJsonResponse(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(
      `The server didn't return a valid response (HTTP ${res.status}). This usually means the backend is unreachable, out of date, or the app is pointed at the wrong API URL — not something wrong with this specific request.`
    );
  }
}

export default function Checker() {
  const [mode, setMode] = useState("transaction"); // "transaction" | "address"
  const [chain, setChain] = useState("BTC");
  const [asset, setAsset] = useState("NATIVE"); // "NATIVE" | "USDT"
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [txResult, setTxResult] = useState(null);
  const [addressSummary, setAddressSummary] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showReportPreview, setShowReportPreview] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [invoice, setInvoice] = useState(null);
  const [invoiceLoading, setInvoiceLoading] = useState(false);
  const [paymentChecking, setPaymentChecking] = useState(false);
  const [paymentError, setPaymentError] = useState(null);

  const { balances, verifiedLog, addVerifiedTx, resetBalance, toUsd, totalUsd } = useBalance();
  const { user, getAccessToken } = useAuth();

  const canCreateReport =
    (mode === "transaction" && txResult?.found) ||
    (mode === "address" && addressSummary);

  async function handleVerify(e) {
    e.preventDefault();
    setError(null);
    setTxResult(null);
    setAddressSummary(null);
    setLoading(true);

    try {
      const endpoint = mode === "transaction" ? "/api/verify/transaction" : "/api/verify/address";
      const body =
        mode === "transaction"
          ? { chain, txHash: input.trim(), asset }
          : { chain, address: input.trim(), asset };

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await parseJsonResponse(res);
      if (!res.ok) throw new Error(data.error || "Verification failed");

      if (mode === "transaction") {
        setTxResult(data);

        // Add the verified amount to the running balance — but only once per
        // (chain, currency, tx hash) combo, so re-checking the same
        // transaction under a different asset (e.g. native then USDT)
        // still counts both, while re-checking the same one twice doesn't
        // double up. Skip entirely if a USDT check found the tx but no
        // actual token transfer inside it (tokenFound === false).
        if (data.found && data.tokenFound !== false) {
          addVerifiedTx({
            txHash: data.txHash,
            chain: data.chain,
            currency: data.currency,
            amount: data.amount,
          });
        }
      } else {
        setAddressSummary(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function buildReportPayload() {
    return mode === "transaction"
      ? {
          // Portfolio report: the full accumulated verified balance, not just
          // whatever was last checked.
          balances,
          transactions: verifiedLog,
        }
      : {
          chain,
          address: addressSummary.address,
          summary: addressSummary,
          transactions: addressSummary.transactions,
        };
  }

  async function handleCreateReport() {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    await checkPaymentAndProceed();
  }

  async function checkPaymentAndProceed() {
    setInvoiceLoading(true);
    setPaymentError(null);
    try {
      const token = await getAccessToken();
      const res = await fetch(`${API_BASE}/api/payment/invoice`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      const data = await parseJsonResponse(res);
      if (!res.ok) throw new Error(data.error || "Could not check payment status");

      if (data.status === "paid") {
        setShowReportPreview(true);
      } else {
        setInvoice(data);
        setShowPaymentModal(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setInvoiceLoading(false);
    }
  }

  async function handleCheckPayment() {
    setPaymentChecking(true);
    setPaymentError(null);
    try {
      const token = await getAccessToken();
      const res = await fetch(`${API_BASE}/api/payment/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      const data = await parseJsonResponse(res);
      if (!res.ok) throw new Error(data.error || "Could not check payment");

      if (data.status === "paid") {
        setShowPaymentModal(false);
        setShowReportPreview(true);
      } else if (data.status === "expired") {
        setPaymentError("This invoice expired — reopen this dialog for a fresh one.");
      } else {
        setPaymentError(
          "Payment not detected yet. It can take a few minutes to confirm on-chain — try again shortly."
        );
      }
    } catch (err) {
      setPaymentError(err.message);
    } finally {
      setPaymentChecking(false);
    }
  }

  async function generateReport() {
    setReportLoading(true);
    setError(null);
    try {
      const payload = buildReportPayload();
      const token = await getAccessToken();

      const res = await fetch(`${API_BASE}/api/report/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await parseJsonResponse(res).catch(() => ({}));
        throw new Error(data.error || "Report generation failed");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `chainproof-report-${Date.now()}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setShowReportPreview(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setReportLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display text-2xl sm:text-3xl mb-2">Verify a transaction</h1>
      <p className="text-paper/60 mb-8 sm:mb-10 text-sm sm:text-base">
        We check this directly against the live blockchain — nothing is taken on trust.
      </p>

      <div className="mb-8 sm:mb-10 bg-paper text-ink paper-grain rounded-sm p-4 sm:p-6 border border-black/10">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-lg">Verified balance</h2>
          {Object.keys(balances).length > 0 && (
            <button
              onClick={resetBalance}
              className="font-mono text-xs uppercase tracking-wide text-stampRed hover:underline"
            >
              Reset
            </button>
          )}
        </div>

        {Object.keys(balances).length === 0 ? (
          <p className="mt-3 text-sm text-ink/50 font-mono">
            No transactions verified yet. Amounts show up here as soon as a check comes back
            found on-chain.
          </p>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-3">
              {Object.entries(balances).map(([currency, amount]) => {
                const usd = toUsd(currency, amount);
                return (
                  <div key={currency}>
                    <p className="font-mono text-xl sm:text-2xl text-stampGreen break-all">
                      {amount.toFixed(8).replace(/0+$/, "").replace(/\.$/, "")}
                    </p>
                    <p className="font-mono text-xs text-muted uppercase tracking-wide">
                      {currency}
                      {usd !== null && (
                        <span className="text-ink/50">
                          {" "}
                          · ${usd.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </span>
                      )}
                    </p>
                  </div>
                );
              })}
              {totalUsd > 0 && (
                <div className="sm:border-l border-ink/10 sm:pl-8">
                  <p className="font-mono text-xl sm:text-2xl text-gold">
                    ${totalUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </p>
                  <p className="font-mono text-xs text-muted uppercase tracking-wide">
                    combined usd
                  </p>
                </div>
              )}
            </div>
            <p className="mt-4 text-xs text-ink/50 font-mono">
              {verifiedLog.length} verified transaction{verifiedLog.length !== 1 ? "s" : ""} counted below
            </p>
            <ul className="mt-2 space-y-1 max-h-32 overflow-y-auto">
              {verifiedLog.map((v) => (
                <li key={v.txHash} className="text-xs font-mono text-ink/60 truncate">
                  {v.chain} · {v.amount} {v.currency} · {v.txHash}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <form onSubmit={handleVerify} className="space-y-5">
        <div className="flex flex-wrap gap-3">
          {["transaction", "address"].map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => {
                setMode(m);
                setTxResult(null);
                setAddressSummary(null);
              }}
              className={`font-mono text-xs uppercase tracking-wide px-4 py-2 rounded-sm border ${
                mode === m
                  ? "border-gold text-gold"
                  : "border-paper/20 text-paper/50 hover:border-paper/40"
              }`}
            >
              {m === "transaction" ? "Single transaction" : "Wallet address (totals)"}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex gap-3">
            <select
              value={chain}
              onChange={(e) => {
                const newChain = e.target.value;
                setChain(newChain);
                if (asset === "USDT" && !USDT_SUPPORTED[newChain]) setAsset("NATIVE");
              }}
              className="bg-paper text-ink font-mono text-sm px-3 py-3 rounded-sm"
            >
              {CHAINS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={asset}
              onChange={(e) => setAsset(e.target.value)}
              className="bg-paper text-ink font-mono text-sm px-3 py-3 rounded-sm"
            >
              <option value="NATIVE">{NATIVE_SYMBOL[chain]}</option>
              {USDT_SUPPORTED[chain] && <option value="USDT">USDT</option>}
            </select>
          </div>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "transaction" ? "Transaction hash (0x... or txid)" : "Wallet address"}
            className="flex-1 bg-paper text-ink font-mono text-sm px-4 py-3 rounded-sm placeholder:text-muted min-w-0"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-gold text-ink font-mono uppercase text-sm tracking-wide px-6 py-3 rounded-sm disabled:opacity-50 hover:brightness-110 transition"
        >
          {loading ? "Checking chain…" : "Verify on blockchain"}
        </button>
      </form>

      {error && (
        <p className="mt-6 text-stampRed font-mono text-sm border border-stampRed/40 rounded-sm p-4">
          {error}
        </p>
      )}

      {txResult && (
        <div className="mt-10">
          <TxResultCard result={txResult} />
          {txResult.found && txResult.tokenFound !== false && (
            <p className="mt-3 font-mono text-xs text-stampGreen">
              + {txResult.amount} {txResult.currency}
              {toUsd(txResult.currency, txResult.amount) !== null &&
                ` (≈ $${toUsd(txResult.currency, txResult.amount).toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })})`}{" "}
              added to verified balance above.
            </p>
          )}
        </div>
      )}

      {addressSummary && (
        <div className="mt-10">
          <AddressSummaryCard summary={addressSummary} />
        </div>
      )}

      {canCreateReport && (
        <div className="mt-8">
          <button
            onClick={handleCreateReport}
            disabled={reportLoading || invoiceLoading}
            className="border border-gold text-gold font-mono uppercase text-sm tracking-wide px-6 py-3 rounded-sm hover:bg-gold hover:text-ink transition disabled:opacity-50"
          >
            {invoiceLoading ? "Checking access…" : reportLoading ? "Building report…" : "Recover Your Funds"}
          </button>
        </div>
      )}

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => checkPaymentAndProceed()}
        />
      )}

      {showPaymentModal && invoice && (
        <PaymentModal
          invoice={invoice}
          loading={invoiceLoading}
          checking={paymentChecking}
          error={paymentError}
          onCheck={handleCheckPayment}
          onClose={() => setShowPaymentModal(false)}
        />
      )}

      {showReportPreview &&
        (() => {
          const payload = buildReportPayload();
          return (
            <ReportPreviewModal
              chain={payload.chain}
              address={payload.address}
              summary={payload.summary}
              balances={payload.balances}
              transactions={payload.transactions}
              loading={reportLoading}
              onProceed={generateReport}
              onClose={() => setShowReportPreview(false)}
            />
          );
        })()}
    </div>
  );
}
