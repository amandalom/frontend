// PLACEHOLDER CONTENT — replace with real, verified case reports before launch.
// Keep write-ups at the pattern level (how the scam works) rather than
// step-by-step scripts, so this stays educational rather than a how-to.

export const scamPosts = [
  {
    slug: "fake-recovery-services",
    title: "The 'crypto recovery expert' who asks for a fee upfront",
    date: "2026-06-02",
    summary:
      "A common pattern: someone who lost funds to a scam is contacted by a 'recovery specialist' who promises to trace and return the money — for an upfront fee.",
    body: `If you've already lost crypto to a scam, you may be targeted a second time. The pattern usually looks like this:

A stranger reaches out (often on social media or in the comments of a scam-victim support group) claiming they can recover your stolen funds. They ask for a small upfront "gas fee" or "unlocking fee" before they can release your money.

No legitimate recovery process requires you to pay first to get your own money back. Real blockchain analysis firms and law enforcement don't operate this way. If someone asks for payment before showing any concrete, verifiable proof — treat it as a second scam layered on top of the first.

What actually helps: independently verifying any transaction hash you're given (which is what this site's checker tool is for), and reporting the original theft to the platform involved and, where relevant, local authorities.`,
  },
  {
    slug: "fake-investment-platforms",
    title: "Investment dashboards that show fake returns",
    date: "2026-05-18",
    summary:
      "Some platforms show a dashboard with impressive 'returns' that only exist inside their own website — never on-chain.",
    body: `A frequent scam structure involves a slick-looking investment dashboard that shows your balance growing daily. The numbers look real because the site controls what you see.

The tell: none of it is verifiable on a public blockchain. Ask for a transaction hash for any deposit or withdrawal, and check it independently against the actual chain — not against the platform's own dashboard. If a platform can't or won't give you a real, checkable transaction hash for your funds, that's the core problem.`,
  },
  {
    slug: "impersonation-support-accounts",
    title: "Fake 'support' accounts in wallet or exchange communities",
    date: "2026-04-30",
    summary:
      "Accounts that copy real support branding and reach out first, offering to 'help' with a wallet issue.",
    body: `Genuine support teams almost never message you first. A common pattern is an account that mimics a wallet or exchange's branding, watches public help channels for people describing a problem, and then reaches out directly offering to help — usually asking for a seed phrase or a small transaction "to verify your wallet."

No legitimate support process ever needs your seed phrase or private keys. If in doubt, go directly to the official app or website rather than replying to someone who messaged you first.`,
  },
];
