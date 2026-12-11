const ESTRELLAS = [
  { top: '6%', left: '8%', size: 2.5, delay: '0s' },
  { top: '11%', left: '19%', size: 3.5, delay: '1.1s' },
  { top: '7%', left: '31%', size: 2, delay: '2.2s' },
  { top: '14%', left: '43%', size: 3, delay: '0.6s' },
  { top: '6%', left: '56%', size: 2.5, delay: '1.8s' },
  { top: '12%', left: '68%', size: 3.5, delay: '2.7s' },
  { top: '8%', left: '81%', size: 2, delay: '0.9s' },
  { top: '15%', left: '91%', size: 3, delay: '1.5s' },
  { top: '20%', left: '14%', size: 2, delay: '2.4s' },
  { top: '22%', left: '27%', size: 3, delay: '0.4s' },
  { top: '18%', left: '50%', size: 2, delay: '1.9s' },
  { top: '23%', left: '63%', size: 2.5, delay: '0.8s' },
  { top: '19%', left: '76%', size: 3, delay: '2.1s' },
  { top: '24%', left: '88%', size: 2, delay: '1.3s' },
  { top: '28%', left: '37%', size: 2, delay: '2.9s' },
  { top: '27%', left: '72%', size: 2.5, delay: '0.2s' },
]

const COPOS = [
  { left: '4%', size: 6, dur: '11s', delay: '-2s' },
  { left: '11%', size: 9, dur: '14s', delay: '-7s' },
  { left: '18%', size: 5, dur: '10s', delay: '-4s' },
  { left: '25%', size: 8, dur: '15s', delay: '-9s' },
  { left: '33%', size: 6, dur: '12s', delay: '-1s' },
  { left: '41%', size: 10, dur: '16s', delay: '-6s' },
  { left: '49%', size: 5, dur: '11s', delay: '-3s' },
  { left: '57%', size: 8, dur: '13s', delay: '-8s' },
  { left: '64%', size: 6, dur: '10s', delay: '-5s' },
  { left: '72%', size: 9, dur: '15s', delay: '-2s' },
  { left: '79%', size: 5, dur: '12s', delay: '-10s' },
  { left: '86%', size: 8, dur: '14s', delay: '-4s' },
  { left: '93%', size: 6, dur: '11s', delay: '-7s' },
  { left: '97%', size: 7, dur: '13s', delay: '-1s' },
]

export default function FondoPoloNorte() {
  return (
    <div className="escena-fondo" aria-hidden="true">
      {/* Estrellas en el cielo nocturno */}
      <div className="estrellas">
        {ESTRELLAS.map((s, i) => (
          <span
            key={i}
            className="estrella"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* Copos de nieve cayendo */}
      <div className="nieve">
        {COPOS.map((c, i) => (
          <span
            key={i}
            className="copo"
            style={{
              left: c.left,
              width: `${c.size}px`,
              height: `${c.size}px`,
              animationDuration: c.dur,
              animationDelay: c.delay,
            }}
          />
        ))}
      </div>

      {/* Paisaje del Polo Norte con cabaña */}
      <svg
        className="paisaje-polo"
        viewBox="0 0 1440 500"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Colinas nevadas lejanas */}
        <path
          d="M0 395 Q340 335 720 385 T1440 360 L1440 500 L0 500 Z"
          fill="#e3edf7"
        />
        <path
          d="M0 425 Q480 380 960 420 T1440 400 L1440 500 L0 500 Z"
          fill="#f2f7fc"
        />

        {/* Pinos nevados a la izquierda */}
        <g transform="translate(115, 325) scale(0.85)">
          <polygon points="35,0 0,65 70,65" fill="#2f5d46" />
          <polygon points="35,30 -8,105 78,105" fill="#28503c" />
          <polygon points="35,0 16,35 54,35" fill="#ffffff" opacity="0.92" />
          <rect x="28" y="105" width="14" height="24" fill="#6b442a" />
        </g>

        <g transform="translate(205, 345) scale(0.72)">
          <polygon points="35,0 0,65 70,65" fill="#35684f" />
          <polygon points="35,30 -8,105 78,105" fill="#2b5540" />
          <polygon points="35,0 16,35 54,35" fill="#ffffff" opacity="0.92" />
          <rect x="28" y="105" width="14" height="24" fill="#6b442a" />
        </g>

        {/* Cabaña completa en la parte inferior izquierda */}
        <g className="cabana-polo" transform="translate(110, 155)">
          {/* Chimenea y humo */}
          <rect x="132" y="10" width="22" height="46" rx="3" fill="#8f1d23" />
          <rect x="128" y="6" width="30" height="8" rx="3" fill="#ffffff" />
          <circle className="humo humo-1" cx="143" cy="-6" r="8" fill="#ffffff" />
          <circle className="humo humo-2" cx="151" cy="-24" r="11" fill="#ffffff" />
          <circle className="humo humo-3" cx="141" cy="-42" r="13" fill="#ffffff" />

          {/* Estructura de madera */}
          <rect x="28" y="74" width="154" height="96" rx="6" fill="#8c5332" />
          <line x1="28" y1="98" x2="182" y2="98" stroke="#6f3f24" strokeWidth="3" />
          <line x1="28" y1="122" x2="182" y2="122" stroke="#6f3f24" strokeWidth="3" />
          <line x1="28" y1="146" x2="182" y2="146" stroke="#6f3f24" strokeWidth="3" />

          {/* Techo y nieve acumulada */}
          <polygon points="10,78 105,14 200,78" fill="#b3262d" />
          <path
            d="M6 78 Q105 8 204 78 Q188 90 172 80 Q154 92 136 80 Q105 60 74 80 Q56 92 38 80 Q22 90 6 78 Z"
            fill="#ffffff"
          />

          {/* Puerta */}
          <rect x="52" y="110" width="34" height="60" rx="4" fill="#5e3219" />
          <circle cx="80" cy="142" r="3" fill="#ddc28a" />

          {/* Ventana cálida iluminada */}
          <rect
            x="108"
            y="104"
            width="48"
            height="40"
            rx="5"
            fill="#ffd97d"
            stroke="#5e3219"
            strokeWidth="4"
          />
          <line x1="132" y1="104" x2="132" y2="144" stroke="#5e3219" strokeWidth="3" />
          <line x1="108" y1="124" x2="156" y2="124" stroke="#5e3219" strokeWidth="3" />

          {/* Poste con letrero */}
          <rect x="-18" y="126" width="7" height="44" fill="#6f3f24" />
          <rect x="-38" y="130" width="46" height="15" rx="3" fill="#b3262d" />
        </g>

        {/* Pino nevado a la derecha */}
        <g transform="translate(1225, 325) scale(0.85)">
          <polygon points="35,0 0,65 70,65" fill="#2f5d46" />
          <polygon points="35,30 -8,105 78,105" fill="#28503c" />
          <polygon points="35,0 16,35 54,35" fill="#ffffff" opacity="0.92" />
          <rect x="28" y="105" width="14" height="24" fill="#6b442a" />
        </g>

        {/* Suelo de nieve en primer plano */}
        <path
          d="M0 445 Q380 422 760 442 T1440 428 L1440 500 L0 500 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  )
}