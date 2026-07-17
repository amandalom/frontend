import { Link } from "react-router-dom";

export default function ScamPostCard({ post }) {
  return (
    <Link
      to={`/reports/${post.slug}`}
      className="block bg-paper text-ink paper-grain rounded-sm p-6 border border-black/10 hover:-translate-y-1 transition-transform"
    >
      <p className="font-mono text-xs text-muted uppercase tracking-wide mb-2">
        {post.date}
      </p>
      <h3 className="font-display text-lg leading-snug mb-2">{post.title}</h3>
      <p className="text-sm text-ink/70 leading-relaxed">{post.summary}</p>
      <span className="inline-block mt-4 text-xs font-mono uppercase tracking-wide text-stampRed">
        Read case file →
      </span>
    </Link>
  );
}
