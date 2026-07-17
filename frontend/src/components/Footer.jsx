export default function Footer() {
  return (
    <footer className="border-t border-paper/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-4 text-sm text-paper/50">
        <p>© {new Date().getFullYear()} ChainProof. Public blockchain data, plainly reported.</p>
        <p className="font-mono">Not affiliated with any exchange. Not financial or legal advice.</p>
      </div>
    </footer>
  );
}
