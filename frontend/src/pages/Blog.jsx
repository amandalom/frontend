import { scamPosts } from "../data/scamPosts.js";
import ScamPostCard from "../components/ScamPostCard.jsx";

export default function Blog() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display text-2xl sm:text-3xl mb-2">Case files</h1>
      <p className="text-paper/60 mb-10 max-w-2xl">
        Real patterns we've seen reported, written up so you can recognize them
        before they cost you anything.
      </p>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {scamPosts.map((post) => (
          <ScamPostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
