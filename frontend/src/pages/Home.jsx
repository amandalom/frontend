import { Link } from "react-router-dom";
import { scamPosts } from "../data/scamPosts.js";
import { testimonials } from "../data/testimonials.js";
import ScamPostCard from "../components/ScamPostCard.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-16 sm:pb-24">
        <p className="font-mono text-gold text-sm uppercase tracking-widest mb-4">
          Case No. {new Date().getFullYear()}-open
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-6xl leading-tight max-w-3xl">
          Don't take a transaction's word for it.
        </h1>
        <p className="mt-6 text-paper/70 max-w-xl text-base sm:text-lg leading-relaxed">
          Paste a transaction hash. We check it against the actual blockchain —
          Bitcoin, Ethereum, BNB Chain, or TRON — and hand you back a report
          you can trust, not a dashboard someone else controls.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/checker"
            className="bg-gold text-ink font-mono uppercase text-sm tracking-wide px-6 py-3 rounded-sm hover:brightness-110 transition text-center"
          >
            Verify a transaction
          </Link>
          <Link
            to="/reports"
            className="border border-paper/30 font-mono uppercase text-sm tracking-wide px-6 py-3 rounded-sm hover:border-gold hover:text-gold transition text-center"
          >
            Read scam case files
          </Link>
        </div>
      </section>

      {/* Scam reports / blog */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-paper/10">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-display text-2xl">Recent case files</h2>
          <Link to="/reports" className="font-mono text-sm text-gold hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {scamPosts.slice(0, 3).map((post) => (
            <ScamPostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-paper/10">
        <h2 className="font-display text-2xl mb-10">What people found</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
