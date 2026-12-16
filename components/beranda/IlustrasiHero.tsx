// Ilustrasi vektor: lengkung masjid, lampion, dan mushaf di atas rehal. Dekoratif.
export function IlustrasiHero({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 560" role="img" aria-label="Ilustrasi lengkung masjid, lampion, dan mushaf" className={className}>
      <defs>
        <linearGradient id="isi-lengkung" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14333a" />
          <stop offset="1" stopColor="#07141a" />
        </linearGradient>
        <radialGradient id="cahaya" cx="50%" cy="46%" r="52%">
          <stop offset="0" stopColor="#e8c982" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#1b7557" stopOpacity="0.28" />
          <stop offset="1" stopColor="#07141a" stopOpacity="0" />
        </radialGradient>
        <pattern id="bintang" width="48" height="48" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#c8a96b" strokeOpacity="0.28" strokeWidth="1">
            <rect x="9" y="9" width="30" height="30" />
            <rect x="9" y="9" width="30" height="30" transform="rotate(45 24 24)" />
          </g>
        </pattern>
        <clipPath id="klip-dalam">
          <path d="M88 540V252C88 150 160 74 240 50c80 24 152 100 152 202v288Z" />
        </clipPath>
      </defs>

      <path d="M60 548V244C60 120 150 40 240 14c90 26 180 106 180 230v304Z" fill="url(#isi-lengkung)" stroke="#c8a96b" strokeOpacity="0.7" strokeWidth="2" />
      <path d="M88 540V252C88 150 160 74 240 50c80 24 152 100 152 202v288Z" fill="#0a1b21" />
      <g clipPath="url(#klip-dalam)">
        <rect x="80" y="40" width="320" height="510" fill="url(#bintang)" />
        <rect x="80" y="40" width="320" height="510" fill="url(#cahaya)" className="berkedip" />
      </g>
      <path d="M88 540V252C88 150 160 74 240 50c80 24 152 100 152 202v288" fill="none" stroke="#c8a96b" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Lampion */}
      <g className="berkedip">
        <path d="M240 50v62" stroke="#c8a96b" strokeWidth="1.5" />
        <circle cx="240" cy="190" r="62" fill="#e8c982" fillOpacity="0.12" />
        <path d="M228 112h24l6 10h-36z" fill="#c8a96b" />
        <path d="M222 122c-14 18-14 52 0 70h36c14-18 14-52 0-70z" fill="#f3d79a" fillOpacity="0.85" stroke="#c8a96b" strokeWidth="2" />
        <path d="M240 122v70M229 126c-6 18-6 44 0 62M251 126c6 18 6 44 0 62" stroke="#8a6a2b" strokeWidth="1.2" fill="none" />
        <path d="M224 192h32l-4 10h-24z" fill="#c8a96b" />
        <path d="M240 202v10" stroke="#c8a96b" strokeWidth="2" />
      </g>

      {/* Mushaf di atas rehal */}
      <g>
        <path d="M170 520l70-52 70 52" fill="none" stroke="#8a6a2b" strokeWidth="6" strokeLinecap="round" />
        <path d="M240 330c-24-14-62-14-92-4v136c30-10 68-10 92 4z" fill="#f5f3ed" />
        <path d="M240 330c24-14 62-14 92-4v136c-30-10-68-10-92 4z" fill="#e9e4d4" />
        <path d="M240 330v136" stroke="#c8a96b" strokeWidth="2" />
        <g stroke="#1b7557" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
          <path d="M162 352c24-6 52-4 66 4M162 372c24-6 52-4 66 4M162 392c24-6 52-4 66 4M162 412c24-6 52-4 66 4" />
          <path d="M318 352c-24-6-52-4-66 4M318 372c-24-6-52-4-66 4M318 392c-24-6-52-4-66 4M318 412c-24-6-52-4-66 4" />
        </g>
        <circle cx="240" cy="304" r="6" fill="#c8a96b" />
      </g>
    </svg>
  );
}
