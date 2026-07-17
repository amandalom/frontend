export default function StampBadge({ status }) {
  // status: "verified" | "not_found" | "scam"
  const config = {
    verified: {
      label: "VERIFIED",
      color: "text-stampGreen border-stampGreen",
    },
    not_found: {
      label: "NOT FOUND",
      color: "text-stampRed border-stampRed",
    },
    scam: {
      label: "REPORTED SCAM",
      color: "text-stampRed border-stampRed",
    },
  }[status];

  return (
    <div
      className={`stamp-animate inline-block border-4 ${config.color} rounded-sm px-4 py-1 font-display uppercase tracking-widest text-lg -rotate-6 select-none`}
      style={{ transform: "rotate(-8deg)" }}
    >
      {config.label}
    </div>
  );
}
