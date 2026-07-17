import { createContext, useContext, useEffect, useState } from "react";

const BalanceContext = createContext(null);
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export function BalanceProvider({ children }) {
  const [balances, setBalances] = useState({}); // { BTC: 0.045, ETH: 1.2, ... }
  const [verifiedLog, setVerifiedLog] = useState([]);
  const [rates, setRates] = useState({}); // { BTC: 65000, ETH: 3400, ... } USD per coin

  useEffect(() => {
    let cancelled = false;

    async function fetchRates() {
      try {
        const res = await fetch(`${API_BASE}/api/price/rates`);
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) setRates(data);
      } catch {
        // Silently keep whatever rates we already have — USD display just
        // won't update until the next successful fetch.
      }
    }

    fetchRates();
    const interval = setInterval(fetchRates, 30_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  function addVerifiedTx({ txHash, chain, currency, amount }) {
    const dedupKey = `${chain}:${currency}:${txHash}`;
    setVerifiedLog((prev) => {
      if (prev.some((v) => v.dedupKey === dedupKey)) return prev; // no double count
      setBalances((b) => ({ ...b, [currency]: (b[currency] || 0) + amount }));
      return [{ txHash, chain, currency, amount, dedupKey }, ...prev];
    });
  }

  function resetBalance() {
    setBalances({});
    setVerifiedLog([]);
  }

  function toUsd(currency, amount) {
    const rate = rates[currency];
    return rate ? amount * rate : null;
  }

  const totalUsd = Object.entries(balances).reduce((sum, [currency, amount]) => {
    const usd = toUsd(currency, amount);
    return usd ? sum + usd : sum;
  }, 0);

  return (
    <BalanceContext.Provider
      value={{ balances, verifiedLog, addVerifiedTx, resetBalance, rates, toUsd, totalUsd }}
    >
      {children}
    </BalanceContext.Provider>
  );
}

export function useBalance() {
  const ctx = useContext(BalanceContext);
  if (!ctx) throw new Error("useBalance must be used inside BalanceProvider");
  return ctx;
}
