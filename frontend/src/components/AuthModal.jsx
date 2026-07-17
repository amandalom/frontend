import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthModal({ onClose, onSuccess }) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkEmailNotice, setCheckEmailNotice] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "signup") {
        const data = await signUp({ email, password, firstName });
        // If email confirmation is required, there won't be a session yet.
        if (!data.session) {
          setCheckEmailNotice(true);
          setLoading(false);
          return;
        }
      } else {
        await signIn({ email, password });
      }
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 py-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-paper text-ink paper-grain rounded-sm p-6 sm:p-8 max-w-sm w-full border border-black/10 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <h2 className="font-display text-xl">
            {mode === "signin" ? "Sign in" : "Create an account"}
          </h2>
          <button onClick={onClose} className="text-ink/40 hover:text-ink font-mono text-sm">
            ✕
          </button>
        </div>

        <p className="text-sm text-ink/60 mb-5">
          You need an account to generate and keep track of reports.
        </p>

        {checkEmailNotice ? (
          <p className="text-sm text-stampGreen font-mono">
            Account created. Check your email to confirm it, then sign in.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                required
                className="w-full bg-white text-ink font-mono text-sm px-4 py-3 rounded-sm border border-black/10"
              />
            )}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="w-full bg-white text-ink font-mono text-sm px-4 py-3 rounded-sm border border-black/10"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              minLength={6}
              className="w-full bg-white text-ink font-mono text-sm px-4 py-3 rounded-sm border border-black/10"
            />

            {error && <p className="text-stampRed text-xs font-mono">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-ink font-mono uppercase text-sm tracking-wide px-6 py-3 rounded-sm hover:brightness-110 transition disabled:opacity-50"
            >
              {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>
        )}

        <button
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setError(null);
            setCheckEmailNotice(false);
          }}
          className="mt-5 text-xs font-mono text-ink/50 hover:text-ink underline"
        >
          {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
