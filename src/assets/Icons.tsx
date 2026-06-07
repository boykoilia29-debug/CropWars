export const CoinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="url(#goldGrad)" stroke="#FFA000" strokeWidth="2" />
    <text x="12" y="16" textAnchor="middle" fontWeight="bold" fill="white" fontSize="12">$</text>
    <defs>
      <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#FFD700" />
        <stop offset="1" stopColor="#FF8C00" />
      </linearGradient>
    </defs>
  </svg>
);

export const EnergyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" fill="#FFD700" stroke="#FFA000" strokeWidth="2" />
  </svg>
);

export const CoopIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <rect x="6" y="14" width="20" height="14" rx="4" fill="#8B4513" stroke="#5C2E00" strokeWidth="2" />
    <polygon points="4,14 16,2 28,14" fill="#D2691E" stroke="#5C2E00" strokeWidth="2" />
    <circle cx="12" cy="10" r="2" fill="#FFD700" />
    <circle cx="16" cy="6" r="2" fill="#FFD700" />
  </svg>
);

export const SwordIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M6 18L18 6" stroke="#FF5252" strokeWidth="3" strokeLinecap="round" />
    <circle cx="6" cy="18" r="2" fill="#FF5252" />
    <circle cx="18" cy="6" r="2" fill="#FF5252" />
  </svg>
);