import { useParams, Link } from "react-router-dom";
import { scamPosts } from "../data/scamPosts.js";

export default function BlogPost() {
  const { slug } = useParams();
  const post = scamPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <p className="font-display text-2xl mb-4">Case file not found.</p>
        <Link to="/reports" className="text-gold font-mono text-sm hover:underline">
          ← Back to case files
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <Link to="/reports" className="text-gold font-mono text-xs uppercase tracking-wide hover:underline">
        ← Back to case files
      </Link>
      <p className="font-mono text-xs text-paper/50 uppercase tracking-wide mt-6">
        {post.date}
      </p>
      <h1 className="font-display text-2xl sm:text-3xl mt-2 mb-8 leading-snug">{post.title}</h1>
      <div className="prose prose-invert max-w-none text-paper/80 leading-relaxed whitespace-pre-line">
        {post.body}
      </div>
    </article>
  );
}
