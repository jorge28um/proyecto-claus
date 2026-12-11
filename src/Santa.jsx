export default function Santa({ hablando }) {
  return (
    <svg
      className={`santa ${hablando ? 'hablando' : ''}`}
      viewBox="0 0 300 330"
      role="img"
      aria-label="Santa Claus"
    >
      {/* abrigo */}
      <path d="M24 330 C24 272 76 246 150 246 C224 246 276 272 276 330 Z" fill="#b3262d" />
      <path d="M92 256 Q150 292 208 256 L222 270 Q150 312 78 270 Z" fill="#fff" stroke="#e6e2da" strokeWidth="2" />
      {/* cara */}
      <ellipse cx="150" cy="146" rx="60" ry="66" fill="#f6cbaa" />
      <circle cx="113" cy="158" r="9" fill="#f0a59a" opacity="0.55" />
      <circle cx="187" cy="158" r="9" fill="#f0a59a" opacity="0.55" />
      {/* barba */}
      <path
        d="M86 146 C68 196 78 256 108 284 C130 304 170 304 192 284 C222 256 232 196 214 146 C202 170 182 178 150 178 C118 178 98 170 86 146 Z"
        fill="#fff"
        stroke="#e6e2da"
        strokeWidth="2"
      />
      {/* boca */}
      <g className="boca">
        <ellipse cx="150" cy="204" rx="15" ry="11" fill="#7a1f1f" />
        <ellipse cx="150" cy="210" rx="8" ry="4" fill="#e0788a" />
      </g>
      {/* bigote */}
      <path
        d="M150 176 C130 164 100 168 94 186 C114 196 138 192 150 182 C162 192 186 196 206 186 C200 168 170 164 150 176 Z"
        fill="#fff"
        stroke="#e6e2da"
        strokeWidth="2"
      />
      {/* nariz, ojos y cejas */}
      <circle cx="150" cy="164" r="9" fill="#e9958a" />
      <ellipse className="ojo" cx="127" cy="144" rx="5" ry="6" fill="#2b2b2b" />
      <ellipse className="ojo" cx="173" cy="144" rx="5" ry="6" fill="#2b2b2b" />
      <path d="M113 132 Q127 123 141 131" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M159 131 Q173 123 187 132" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* gorro */}
      <path d="M92 106 C92 52 140 26 186 40 C214 48 234 64 232 84 C218 72 206 82 208 106 Z" fill="#c0272d" />
      <circle cx="230" cy="86" r="14" fill="#fff" stroke="#e6e2da" strokeWidth="2" />
      <rect x="80" y="98" width="140" height="28" rx="14" fill="#fff" stroke="#e6e2da" strokeWidth="2" />
    </svg>
  )
}