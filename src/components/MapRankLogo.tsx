export function MapRankLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M24 3c-8.837 0-16 6.94-16 15.5C8 30 24 45 24 45s16-15 16-26.5C40 9.94 32.837 3 24 3z"
        fill="var(--brand)"
      />
      <rect x="15" y="20" width="4" height="6" rx="1" fill="var(--emerald)" />
      <rect x="22" y="16" width="4" height="10" rx="1" fill="white" />
      <rect x="29" y="12" width="4" height="14" rx="1" fill="var(--emerald)" />
    </svg>
  );
}
