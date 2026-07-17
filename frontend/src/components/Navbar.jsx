import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useBalance } from "../context/BalanceContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { pathname } = useLocation();
  const { balances, totalUsd } = useBalance();
  const { user, firstName, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const hasBalance = Object.keys(balances).length > 0;

  const link = (to, label) => (
    <Link
      to={to}
      onClick={() => setMenuOpen(false)}
      className={`font-mono text-sm tracking-wide uppercase transition-colors ${
        pathname === to ? "text-gold" : "text-paper/70 hover:text-gold"
      }`}
    >
      {label}
    </Link>
  );

  const balancePill = (
    <Link
      to="/checker"
      onClick={() => setMenuOpen(false)}
      title="Go to transaction checker"
      className="block"
    >
      {hasBalance ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs border border-stampGreen/40 text-stampGreen rounded-sm px-4 py-1.5">
          <span className="uppercase tracking-wide text-stampGreen/70">Verified balance</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            {Object.entries(balances).map(([currency, amount]) => (
              <span key={currency}>
                {amount.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")} {currency}
              </span>
            ))}
          </span>
          {totalUsd > 0 && (
            <span className="text-gold sm:border-l border-stampGreen/30 sm:pl-4">
              ≈ ${totalUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
          )}
        </div>
      ) : (
        <span className="inline-block font-mono text-xs uppercase tracking-wide text-paper/30 border border-paper/10 rounded-sm px-4 py-1.5">
          No verified balance yet
        </span>
      )}
    </Link>
  );

  const authBlock = user ? (
    <div className="flex items-center gap-3 sm:border-l border-paper/10 sm:pl-6">
      <span className="font-mono text-xs text-gold uppercase tracking-wide">
        {firstName || user.email}
      </span>
      <button
        onClick={() => {
          signOut();
          setMenuOpen(false);
        }}
        className="font-mono text-xs text-paper/40 hover:text-stampRed uppercase tracking-wide"
      >
        Sign out
      </button>
    </div>
  ) : null;

  return (
    <header className="border-b border-paper/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 sm:gap-6">
        <Link to="/" className="font-display text-xl tracking-tight whitespace-nowrap">
          Chain<span className="text-gold">Proof</span>
        </Link>

        {/* Desktop: balance pill + inline nav */}
        <div className="hidden sm:flex flex-1 justify-center">{balancePill}</div>
        <nav className="hidden sm:flex gap-8 items-center whitespace-nowrap">
          {link("/", "Home")}
          {link("/reports", "Case Files")}
          {link("/checker", "Verify a Transaction")}
          {authBlock}
        </nav>

        {/* Mobile: hamburger toggle */}
        <button
          className="sm:hidden text-paper/70 hover:text-gold font-mono text-xs uppercase tracking-wide border border-paper/20 rounded-sm px-3 py-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile dropdown panel */}
      {menuOpen && (
        <div className="sm:hidden border-t border-paper/10 px-4 py-5 flex flex-col gap-5">
          {balancePill}
          <nav className="flex flex-col gap-4">
            {link("/", "Home")}
            {link("/reports", "Case Files")}
            {link("/checker", "Verify a Transaction")}
          </nav>
          {authBlock}
        </div>
      )}
    </header>
  );
}
