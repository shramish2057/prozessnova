export default function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const s = size === "large" ? "w-10 h-10" : "w-7 h-7";
  const text = size === "large" ? "text-xl" : "text-lg";

  return (
    <span className="inline-flex items-center gap-2">
      <svg
        className={s}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Rounded square container */}
        <rect width="40" height="40" rx="8" fill="#111111" />
        {/* P letter */}
        <path
          d="M12 30V12h6.5c3.59 0 6.5 2.46 6.5 5.5S22.09 23 18.5 23H16v7h-4z"
          fill="white"
        />
        {/* N as circuit/automation path */}
        <path
          d="M22 30V22l4-4v12"
          stroke="#FF5C35"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Automation dot */}
        <circle cx="24" cy="18" r="2" fill="#FF5C35" />
        {/* Connection line */}
        <path
          d="M26 18h3"
          stroke="#FF5C35"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className={`${text} font-bold tracking-tight text-ink`}>
        ProzessNova
      </span>
    </span>
  );
}
