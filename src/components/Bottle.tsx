export default function Bottle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 190" role="img" aria-label="Perfume bottle">
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0" stopColor="#a97d14" /><stop offset=".45" stopColor="#f0cf6a" /><stop offset="1" stopColor="#a97d14" />
        </linearGradient>
      </defs>
      <rect x="44" y="6" width="32" height="30" rx="3" fill="url(#g)" />
      <rect x="52" y="36" width="16" height="14" fill="#a97d14" />
      <path d="M26 58h68a10 10 0 0 1 10 10v102a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10V68a10 10 0 0 1 10-10z" fill="rgba(210,159,34,.08)" stroke="url(#g)" strokeWidth="2.5" />
      <rect x="32" y="102" width="56" height="40" fill="none" stroke="url(#g)" strokeWidth="1.5" />
      <path d="M44 122h32" stroke="url(#g)" strokeWidth="1.5" />
    </svg>
  );
}
