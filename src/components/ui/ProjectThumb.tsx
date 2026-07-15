type Variant = 'agent' | 'site' | 'seo' | 'dashboard' | 'linkedin';

const Agent = (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="pg1" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="250" fill="#0e0420" />
    <circle cx="200" cy="125" r="120" fill="url(#pg1)" />
    <g stroke="#A855F7" strokeWidth="0.8" fill="none" opacity="0.5">
      <circle cx="200" cy="125" r="40" />
      <circle cx="200" cy="125" r="70" />
      <circle cx="200" cy="125" r="100" />
    </g>
    <g fill="#EC4899">
      <circle cx="200" cy="85" r="5" /><circle cx="240" cy="125" r="5" />
      <circle cx="200" cy="165" r="5" /><circle cx="160" cy="125" r="5" />
      <circle cx="130" cy="85" r="3" /><circle cx="270" cy="85" r="3" />
      <circle cx="270" cy="165" r="3" /><circle cx="130" cy="165" r="3" />
    </g>
    <g stroke="#A855F7" strokeWidth="0.8" opacity="0.7">
      <line x1="200" y1="85" x2="240" y2="125" />
      <line x1="240" y1="125" x2="200" y2="165" />
      <line x1="200" y1="165" x2="160" y2="125" />
      <line x1="160" y1="125" x2="200" y2="85" />
    </g>
  </svg>
);

const Site = (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="250" fill="#0e0420" />
    <rect x="40" y="40" width="320" height="170" rx="10" fill="none" stroke="#A855F7" opacity="0.3" />
    <rect x="60" y="60" width="80" height="8" rx="2" fill="#A855F7" opacity="0.9" />
    <rect x="60" y="80" width="160" height="6" rx="2" fill="#F5F3FF" opacity="0.45" />
    <rect x="60" y="92" width="120" height="6" rx="2" fill="#F5F3FF" opacity="0.3" />
    <rect x="60" y="120" width="92" height="30" rx="15" fill="#A855F7" stroke="#A855F7" strokeWidth="1" />
    <text x="74" y="140" fill="#F5F3FF" fontFamily="Inter" fontSize="11" fontWeight="500">Book call →</text>
    <rect x="220" y="60" width="120" height="120" rx="8" fill="#EC4899" opacity="0.12" stroke="#EC4899" strokeWidth="0.5" />
    <circle cx="280" cy="120" r="36" fill="none" stroke="#EC4899" strokeWidth="1.2" />
  </svg>
);

const Seo = (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="250" fill="#0e0420" />
    <g stroke="#A855F7" strokeWidth="1.2" opacity="0.5" fill="none">
      <path d="M 30 200 Q 100 120 170 140 T 310 80 T 380 60" />
    </g>
    <g fill="#A855F7">
      <rect x="60" y="160" width="14" height="40" rx="2" />
      <rect x="100" y="130" width="14" height="70" rx="2" opacity="0.85" />
      <rect x="140" y="100" width="14" height="100" rx="2" opacity="0.75" />
      <rect x="180" y="80" width="14" height="120" rx="2" opacity="0.65" />
      <rect x="220" y="110" width="14" height="90" rx="2" opacity="0.8" />
      <rect x="260" y="70" width="14" height="130" rx="2" opacity="0.55" />
      <rect x="300" y="50" width="14" height="150" rx="2" opacity="0.45" />
    </g>
    <g fill="#EC4899" opacity="0.8">
      <circle cx="67" cy="158" r="2" /><circle cx="107" cy="128" r="2" />
      <circle cx="147" cy="98" r="2" /><circle cx="187" cy="78" r="2" />
      <circle cx="227" cy="108" r="2" /><circle cx="267" cy="68" r="2" />
      <circle cx="307" cy="48" r="2" />
    </g>
  </svg>
);

const Dashboard = (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="250" fill="#0e0420" />
    <rect x="30" y="30" width="160" height="80" rx="10" fill="none" stroke="#A855F7" opacity="0.4" />
    <rect x="210" y="30" width="160" height="80" rx="10" fill="none" stroke="#A855F7" opacity="0.4" />
    <rect x="30" y="130" width="340" height="90" rx="10" fill="none" stroke="#A855F7" opacity="0.4" />
    <text x="50" y="65" fill="#A855F7" fontFamily="Space Grotesk" fontSize="22" fontWeight="700">$12.4k</text>
    <text x="50" y="90" fill="#8d83b0" fontFamily="Inter" fontSize="10" letterSpacing="1">REVENUE / MO</text>
    <text x="230" y="65" fill="#EC4899" fontFamily="Space Grotesk" fontSize="22" fontWeight="700">7</text>
    <text x="230" y="90" fill="#8d83b0" fontFamily="Inter" fontSize="10" letterSpacing="1">ACTIVE PROJECTS</text>
    <polyline points="40,210 90,190 140,200 190,170 240,180 290,150 340,160" stroke="#22D3EE" fill="none" strokeWidth="2" />
    <polyline points="40,210 90,190 140,200 190,170 240,180 290,150 340,160 340,220 40,220" fill="#22D3EE" opacity="0.1" />
  </svg>
);

const LinkedIn = (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="lp-glow" cx="50%" cy="40%">
        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="250" fill="#0e0420" />
    <rect width="400" height="250" fill="url(#lp-glow)" />

    {/* compose card */}
    <rect x="30" y="40" width="170" height="170" rx="12" fill="none" stroke="#A855F7" strokeWidth="0.8" opacity="0.55" />
    <text x="46" y="62" fill="#8d83b0" fontFamily="Inter" fontSize="9" letterSpacing="2">COMPOSE</text>
    <rect x="46" y="74" width="138" height="36" rx="6" fill="#1a0a30" stroke="#A855F7" strokeWidth="0.6" opacity="0.85" />
    <rect x="54" y="84" width="100" height="4" rx="2" fill="#F5F3FF" opacity="0.8" />
    <rect x="54" y="94" width="74" height="4" rx="2" fill="#F5F3FF" opacity="0.5" />
    <rect x="46" y="120" width="64" height="22" rx="11" fill="#A855F7" />
    <text x="60" y="135" fill="#fff" fontFamily="Inter" fontSize="9" fontWeight="600">Write post</text>
    <rect x="116" y="120" width="68" height="22" rx="11" fill="none" stroke="#A855F7" strokeWidth="0.8" opacity="0.7" />
    <text x="128" y="135" fill="#A855F7" fontFamily="Inter" fontSize="9" fontWeight="600">5 ideas</text>

    {/* draft preview */}
    <rect x="215" y="40" width="155" height="125" rx="12" fill="none" stroke="#A855F7" strokeWidth="0.8" opacity="0.55" />
    <rect x="228" y="54" width="34" height="11" rx="5" fill="#A855F7" opacity="0.18" stroke="#A855F7" strokeWidth="0.5" />
    <text x="234" y="62" fill="#A855F7" fontFamily="Inter" fontSize="6" fontWeight="700" letterSpacing="1">DRAFT</text>
    <rect x="228" y="74" width="128" height="3" rx="1.5" fill="#F5F3FF" opacity="0.85" />
    <rect x="228" y="82" width="118" height="3" rx="1.5" fill="#F5F3FF" opacity="0.55" />
    <rect x="228" y="90" width="100" height="3" rx="1.5" fill="#F5F3FF" opacity="0.55" />
    <rect x="228" y="98" width="124" height="3" rx="1.5" fill="#F5F3FF" opacity="0.55" />
    <rect x="228" y="106" width="80" height="3" rx="1.5" fill="#F5F3FF" opacity="0.45" />
    <rect x="228" y="118" width="110" height="3" rx="1.5" fill="#EC4899" opacity="0.9" />
    <rect x="228" y="138" width="44" height="16" rx="8" fill="#A855F7" />
    <rect x="278" y="138" width="58" height="16" rx="8" fill="none" stroke="#22D3EE" strokeWidth="0.8" />
    <text x="286" y="149" fill="#22D3EE" fontFamily="Inter" fontSize="8" fontWeight="600">Schedule</text>

    {/* status row */}
    <rect x="215" y="178" width="155" height="32" rx="8" fill="#1a0a30" stroke="#A855F7" strokeWidth="0.5" opacity="0.7" />
    <circle cx="228" cy="194" r="3.5" fill="#22D3EE" />
    <text x="238" y="197" fill="#F5F3FF" fontFamily="Inter" fontSize="9" fontWeight="500">scheduled · Mon 9:00</text>

    {/* connecting line — agent → post */}
    <g stroke="#EC4899" strokeWidth="0.8" opacity="0.6" strokeDasharray="3 3">
      <line x1="200" y1="120" x2="215" y2="105" />
    </g>
  </svg>
);

const map: Record<Variant, React.ReactNode> = {
  agent: Agent,
  site: Site,
  seo: Seo,
  dashboard: Dashboard,
  linkedin: LinkedIn,
};

export default function ProjectThumb({ variant }: { variant: Variant }) {
  return <>{map[variant]}</>;
}
