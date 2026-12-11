import { useEffect, useRef, useState } from 'react'

const CARTAS_BASE = [
  { id: 'carta-1', nombre: 'Navidad Regalo' },
  { id: 'carta-2', nombre: 'Navidad Campana' },
  { id: 'carta-3', nombre: 'Navidad Árbol' },
  { id: 'carta-4', nombre: 'Navidad Bastón' },
  { id: 'carta-5', nombre: 'Navidad Estrella' },
  { id: 'carta-6', nombre: 'Navidad Cascabel' },
]

function obtenerPersonajePorPartida(numeroPartida) {
  if (numeroPartida <= 2) return 'mickey'
  if (numeroPartida <= 4) return 'pluto'
  if (numeroPartida <= 6) return 'goofy'
  return 'aleatorio'
}

function construirMazo(numeroPartida) {
  const personaje = obtenerPersonajePorPartida(numeroPartida)

  const mazoTematico = CARTAS_BASE.map((item) => {
    if (personaje === 'pluto') {
      return {
        ...item,
        personaje: 'pluto',
        nombre: `${item.nombre} · Pluto`,
      }
    }
    if (personaje === 'goofy') {
      return {
        ...item,
        personaje: 'goofy',
        nombre: `${item.nombre} · Goofy`,
      }
    }
    if (personaje === 'aleatorio') {
      const pool = ['mickey', 'pluto', 'goofy']
      const elegido = pool[Math.floor(Math.random() * pool.length)]
      const etiqueta =
        elegido === 'pluto' ? 'Pluto' : elegido === 'goofy' ? 'Goofy' : 'Mickey'
      return {
        ...item,
        personaje: elegido,
        nombre: `${item.nombre} · ${etiqueta}`,
      }
    }
    return {
      ...item,
      personaje: 'mickey',
      nombre: `${item.nombre} · Mickey`,
    }
  })

  const duplicadas = [...mazoTematico, ...mazoTematico].map((item, idx) => ({
    uid: `${item.id}-${item.personaje}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    tipo: item.id,
    personaje: item.personaje,
    nombre: item.nombre,
  }))

  for (let i = duplicadas.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = duplicadas[i]
    duplicadas[i] = duplicadas[j]
    duplicadas[j] = temp
  }

  return duplicadas
}

function IlustracionMickey() {
  return (
    <g>
      <defs>
        <radialGradient id="mickeyPielGrad" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fff5ed" />
          <stop offset="75%" stopColor="#f8decb" />
          <stop offset="100%" stopColor="#e8be9e" />
        </radialGradient>
        <linearGradient id="gorroRojoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e3343e" />
          <stop offset="100%" stopColor="#9e1920" />
        </linearGradient>
      </defs>

      {/* Orejas grandes */}
      <circle cx="21" cy="29" r="15.5" fill="#17171a" />
      <circle cx="75" cy="29" r="15.5" fill="#17171a" />
      <path
        d="M12 22C15 17 20 15.5 25 17"
        stroke="#4b5563"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M71 17C76 15.5 81 17 84 22"
        stroke="#4b5563"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Cabeza */}
      <circle cx="48" cy="52" r="21" fill="#17171a" />

      {/* Mejillas y hocico */}
      <ellipse cx="31" cy="55" rx="7.8" ry="9.2" fill="url(#mickeyPielGrad)" />
      <ellipse cx="65" cy="55" rx="7.8" ry="9.2" fill="url(#mickeyPielGrad)" />
      <path
        d="M34 52C34 44 62 44 62 52C62 67 56.5 76.5 48 76.5C39.5 76.5 34 67 34 52Z"
        fill="url(#mickeyPielGrad)"
      />

      {/* Sonrisa alegre */}
      <path
        d="M37.5 60.5C41.5 65.5 54.5 65.5 58.5 60.5"
        stroke="#1f1d20"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M39.5 61.5C41.8 69.5 54.2 69.5 56.5 61.5C52.5 63.5 43.5 63.5 39.5 61.5Z"
        fill="#d64554"
        stroke="#1f1d20"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <ellipse cx="48" cy="68" rx="4.5" ry="2.2" fill="#f07d89" />

      {/* Ojos con brillo */}
      <ellipse cx="42" cy="46.5" rx="3.9" ry="7.6" fill="#ffffff" stroke="#1f1d20" strokeWidth="1.6" />
      <ellipse cx="54" cy="46.5" rx="3.9" ry="7.6" fill="#ffffff" stroke="#1f1d20" strokeWidth="1.6" />
      <ellipse cx="42.4" cy="48.2" rx="1.9" ry="4" fill="#17171a" />
      <ellipse cx="53.6" cy="48.2" rx="1.9" ry="4" fill="#17171a" />
      <circle cx="41.4" cy="45" r="1.25" fill="#ffffff" />
      <circle cx="52.6" cy="45" r="1.25" fill="#ffffff" />

      {/* Nariz */}
      <ellipse cx="48" cy="54.5" rx="5" ry="3.3" fill="#17171a" />
      <ellipse cx="46.4" cy="53.3" rx="1.6" ry="0.9" fill="#6b7280" />

      {/* Gorro navideño */}
      <path
        d="M27 34C30 16 53 13 67 25C73 30 76.5 38.5 77.5 46.5L71 47.5C69 39 64.5 33.5 57.5 30L28.5 38L27 34Z"
        fill="url(#gorroRojoGrad)"
        stroke="#7f151b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M25 33C34.5 27.5 53 27.5 66 35.5C68.2 37 68.5 40 66.5 41.5C55 35.5 36 35.5 26 41C23.5 39.2 23.2 34.8 25 33Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.4"
      />
      <circle cx="74.5" cy="47.5" r="5.4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Acebo con bayas */}
      <g transform="translate(27, 20)">
        <path
          d="M9 10.5C3.5 9.5 0 6 2.5 2.8C5.5 2.8 9 5.2 10 8.5C12 5.2 15.5 2.8 18.5 4C19.5 7.5 16 10.5 10.5 10.5Z"
          fill="#2e7d4b"
          stroke="#194d2c"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <circle cx="9.2" cy="10.2" r="2.2" fill="#dc2626" />
        <circle cx="12.5" cy="10.2" r="2.2" fill="#dc2626" />
        <circle cx="10.8" cy="12.8" r="2.2" fill="#dc2626" />
      </g>
    </g>
  )
}

function IlustracionPluto() {
  return (
    <g>
      <defs>
        <linearGradient id="plutoPelajeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffc35c" />
          <stop offset="100%" stopColor="#e28b28" />
        </linearGradient>
        <linearGradient id="plutoHocicoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffe7b3" />
          <stop offset="100%" stopColor="#f5be62" />
        </linearGradient>
      </defs>

      {/* Orejas caídas */}
      <path
        d="M23 39C11 42 8 59 16 68C21 73 27 65 28 53Z"
        fill="#d97d1e"
        stroke="#6e3b0c"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M73 39C85 42 88 59 80 68C75 73 69 65 68 53Z"
        fill="#d97d1e"
        stroke="#6e3b0c"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* Cabeza */}
      <circle cx="48" cy="48" r="20.5" fill="url(#plutoPelajeGrad)" stroke="#6e3b0c" strokeWidth="1.6" />

      {/* Hocico expresivo */}
      <path
        d="M32 50C32 43 64 43 64 50C66 60 60 71 48 71C36 71 30 60 32 50Z"
        fill="url(#plutoHocicoGrad)"
        stroke="#6e3b0c"
        strokeWidth="1.5"
      />
      <path
        d="M36 53C36 48 60 48 60 53C60 61 55 66 48 66C41 66 36 61 36 53Z"
        fill="#fff4d6"
      />

      {/* Ojos */}
      <ellipse cx="41.5" cy="42.5" rx="3.8" ry="6.2" fill="#ffffff" stroke="#1f1d20" strokeWidth="1.5" />
      <ellipse cx="54.5" cy="42.5" rx="3.8" ry="6.2" fill="#ffffff" stroke="#1f1d20" strokeWidth="1.5" />
      <ellipse cx="42" cy="43.8" rx="1.9" ry="3.2" fill="#17171a" />
      <ellipse cx="54" cy="43.8" rx="1.9" ry="3.2" fill="#17171a" />
      <circle cx="41.2" cy="41.6" r="1.1" fill="#ffffff" />
      <circle cx="53.2" cy="41.6" r="1.1" fill="#ffffff" />

      {/* Nariz y sonrisa */}
      <ellipse cx="48" cy="51.5" rx="5.4" ry="3.7" fill="#17171a" />
      <ellipse cx="46.3" cy="50.3" rx="1.7" ry="1" fill="#6b7280" />
      <path
        d="M37.5 60.5C42.5 65.5 53.5 65.5 58.5 60.5"
        stroke="#6e3b0c"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Collar navideño */}
      <path
        d="M28 69C37 74.5 59 74.5 68 69"
        stroke="#c82d35"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <circle cx="48" cy="73" r="3.8" fill="#facc15" stroke="#854d0e" strokeWidth="1.3" />

      {/* Gorro navideño */}
      <path
        d="M28 32C31 15 52 12 65 23C70.5 27.8 73.5 35 74.5 42L68.5 43C66.5 35.5 62.5 31 56 28L29 35L28 32Z"
        fill="#c82d35"
        stroke="#7f151b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M26 31C35 26 52 26 64 33.5C66 34.8 66.4 37.5 64.5 39C53.5 33.5 36.5 33.5 27 38.5C24.8 37 24.5 32.8 26 31Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.3"
      />
      <circle cx="71.5" cy="43" r="4.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
    </g>
  )
}

function IlustracionGoofy() {
  return (
    <g>
      <defs>
        <linearGradient id="goofyHocicoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffe7d6" />
          <stop offset="100%" stopColor="#f2c4a2" />
        </linearGradient>
      </defs>

      {/* Orejas largas */}
      <path
        d="M22 40C10 44 8 63 16 71C21 76 27 67 28 54Z"
        fill="#17171a"
        stroke="#27272a"
        strokeWidth="1.5"
      />
      <path
        d="M74 40C86 44 88 63 80 71C75 76 69 67 68 54Z"
        fill="#17171a"
        stroke="#27272a"
        strokeWidth="1.5"
      />

      {/* Cabeza */}
      <circle cx="48" cy="48" r="20.5" fill="#17171a" />

      {/* Hocico y mandíbula simpática */}
      <path
        d="M34 47C34 41 62 41 62 47C65 58 61 73 48 74C35 73 31 58 34 47Z"
        fill="url(#goofyHocicoGrad)"
        stroke="#5c3a21"
        strokeWidth="1.5"
      />
      <ellipse cx="48" cy="64" rx="10" ry="7.5" fill="#fff3e8" />

      {/* Ojos con párpados suaves */}
      <ellipse cx="41.5" cy="42.5" rx="3.8" ry="6" fill="#ffffff" stroke="#1f1d20" strokeWidth="1.5" />
      <ellipse cx="54.5" cy="42.5" rx="3.8" ry="6" fill="#ffffff" stroke="#1f1d20" strokeWidth="1.5" />
      <path d="M38 40.5C39.5 38.5 43.5 38.5 45 40.5" stroke="#17171a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M51 40.5C52.5 38.5 56.5 38.5 58 40.5" stroke="#17171a" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="42" cy="43.8" r="1.8" fill="#17171a" />
      <circle cx="54" cy="43.8" r="1.8" fill="#17171a" />
      <circle cx="41.2" cy="42.2" r="1" fill="#ffffff" />
      <circle cx="53.2" cy="42.2" r="1" fill="#ffffff" />

      {/* Nariz */}
      <ellipse cx="48" cy="53.5" rx="5.4" ry="3.6" fill="#17171a" />
      <ellipse cx="46.3" cy="52.3" rx="1.7" ry="0.9" fill="#6b7280" />

      {/* Sonrisa con diente */}
      <path
        d="M36.5 61C42 67.5 54 67.5 59.5 61"
        stroke="#3b2314"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <rect
        x="45"
        y="64"
        width="6"
        height="4.5"
        rx="1.2"
        fill="#ffffff"
        stroke="#3b2314"
        strokeWidth="1.2"
      />

      {/* Gorro navideño */}
      <path
        d="M28 32C31 15 52 12 65 23C70.5 27.8 73.5 35 74.5 42L68.5 43C66.5 35.5 62.5 31 56 28L29 35L28 32Z"
        fill="#c82d35"
        stroke="#7f151b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M26 31C35 26 52 26 64 33.5C66 34.8 66.4 37.5 64.5 39C53.5 33.5 36.5 33.5 27 38.5C24.8 37 24.5 32.8 26 31Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.3"
      />
      <circle cx="71.5" cy="43" r="4.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
    </g>
  )
}

function DibujoCartaMickey({ tipo, personaje = 'mickey' }) {
  return (
    <svg
      className="memoria-svg"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {personaje === 'pluto' && <IlustracionPluto />}
      {personaje === 'goofy' && <IlustracionGoofy />}
      {personaje !== 'pluto' && personaje !== 'goofy' && <IlustracionMickey />}

      {/* Motivo navideño en la esquina inferior derecha */}
      {tipo === 'carta-1' && (
        <g transform="translate(70, 70)">
          <rect
            x="0"
            y="0"
            width="18"
            height="17"
            rx="3"
            fill="#c82d35"
            stroke="#7f151b"
            strokeWidth="1.5"
          />
          <path d="M9 0V17M0 8.5H18" stroke="#fffdf9" strokeWidth="2.2" />
        </g>
      )}
      {tipo === 'carta-2' && (
        <g transform="translate(71, 70)">
          <path
            d="M9 2C5 2 2.5 5.5 2.5 10.5L1 15H17L15.5 10.5C15.5 5.5 13 2 9 2Z"
            fill="#eab308"
            stroke="#854d0e"
            strokeWidth="1.5"
          />
          <circle cx="9" cy="17.2" r="2.2" fill="#b3262d" />
        </g>
      )}
      {tipo === 'carta-3' && (
        <g transform="translate(71, 69)">
          <polygon points="9,1 1.5,11 16.5,11" fill="#2e7d4b" />
          <polygon points="9,7 0.5,17 17.5,17" fill="#2e7d4b" />
          <rect x="7.2" y="17" width="3.6" height="4" fill="#7c581e" />
        </g>
      )}
      {tipo === 'carta-4' && (
        <g transform="translate(73, 70)">
          <path
            d="M4 18V6.5C4 3.5 6.5 1 9.5 1C12.5 1 15 3.5 15 6.5"
            stroke="#c82d35"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path d="M4 13H10.5M4 7.5H9.5" stroke="#fffdf9" strokeWidth="1.6" />
        </g>
      )}
      {tipo === 'carta-5' && (
        <polygon
          points="79,70 81.7,75.5 87.8,76.4 83.4,80.7 84.5,86.8 79,83.9 73.5,86.8 74.6,80.7 70.2,76.4 76.3,75.5"
          fill="#facc15"
          stroke="#a16207"
          strokeWidth="1.3"
        />
      )}
      {tipo === 'carta-6' && (
        <g transform="translate(71, 71)">
          <circle cx="9" cy="9" r="7.5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
          <path d="M2.5 9H15.5" stroke="#b3262d" strokeWidth="2" />
          <circle cx="9" cy="12" r="1.8" fill="#78350f" />
        </g>
      )}
    </svg>
  )
}

function MemoriaMickeyNavidad({ onCompletar }) {
  const [partidaActual, setPartidaActual] = useState(1)
  const [cartas, setCartas] = useState(() => construirMazo(1))
  const [seleccionadas, setSeleccionadas] = useState([])
  const [encontradas, setEncontradas] = useState([])
  const [movimientos, setMovimientos] = useState(0)
  const [bloqueado, setBloqueado] = useState(false)
  const [ganado, setGanado] = useState(false)

  const alCompletarRef = useRef(onCompletar)
  const timerRef = useRef(null)

  useEffect(() => {
    alCompletarRef.current = onCompletar
  }, [onCompletar])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function manejarClicCarta(indice) {
    if (bloqueado || ganado) return
    if (seleccionadas.includes(indice)) return

    const cartaActual = cartas[indice]
    if (!cartaActual || encontradas.includes(cartaActual.tipo)) return

    if (seleccionadas.length === 0) {
      setSeleccionadas([indice])
      return
    }

    const primerIdx = seleccionadas[0]
    const primeraCarta = cartas[primerIdx]
    const totalIntentos = movimientos + 1

    setSeleccionadas([primerIdx, indice])
    setMovimientos(totalIntentos)
    setBloqueado(true)

    if (primeraCarta && primeraCarta.tipo === cartaActual.tipo) {
      const nuevasEncontradas = [...encontradas, cartaActual.tipo]
      setEncontradas(nuevasEncontradas)
      setSeleccionadas([])
      setBloqueado(false)

      if (nuevasEncontradas.length === CARTAS_BASE.length) {
        setGanado(true)
        alCompletarRef.current?.(totalIntentos)
      }
    } else {
      timerRef.current = setTimeout(() => {
        setSeleccionadas([])
        setBloqueado(false)
      }, 750)
    }
  }

  function iniciarSiguientePartida() {
    if (timerRef.current) clearTimeout(timerRef.current)
    const siguiente = partidaActual + 1
    setPartidaActual(siguiente)
    setCartas(construirMazo(siguiente))
    setSeleccionadas([])
    setEncontradas([])
    setMovimientos(0)
    setBloqueado(false)
    setGanado(false)
  }

  const etiquetaTurno = obtenerPersonajePorPartida(partidaActual)

  return (
    <div className="memoria-box">
      <div className="memoria-cabecera">
        <span>
          Juego #{partidaActual} ({etiquetaTurno.toUpperCase()})
        </span>
        <span>
          Parejas: <strong>{encontradas.length}/{CARTAS_BASE.length}</strong>
        </span>
        <span>
          Intentos: <strong>{movimientos}</strong>
        </span>
        <button type="button" className="copiar" onClick={iniciarSiguientePartida}>
          Siguiente
        </button>
      </div>

      <div
        className="memoria-tablero"
        role="grid"
        aria-label="Juego de memoria navideño"
      >
        {cartas.map((carta, idx) => {
          const descubierta =
            seleccionadas.includes(idx) || encontradas.includes(carta.tipo)
          const emparejada = encontradas.includes(carta.tipo)

          return (
            <button
              key={carta.uid}
              type="button"
              disabled={bloqueado && !seleccionadas.includes(idx)}
              className={`memoria-carta ${descubierta ? 'abierta' : ''} ${
                emparejada ? 'emparejada' : ''
              }`}
              onClick={() => manejarClicCarta(idx)}
              aria-label={descubierta ? carta.nombre : 'Carta navideña oculta'}
            >
              {descubierta ? (
                <DibujoCartaMickey tipo={carta.tipo} personaje={carta.personaje} />
              ) : (
                <span className="memoria-reverso" aria-hidden="true">
                  ✦
                </span>
              )}
            </button>
          )
        })}
      </div>

      {ganado && (
        <div className="memoria-fin">
          <p>
            ¡Ho, ho, ho! ¡Completaste el juego #{partidaActual} en {movimientos}{' '}
            intentos!
          </p>
          <button type="button" className="boton" onClick={iniciarSiguientePartida}>
            Jugar de nuevo
          </button>
        </div>
      )}
    </div>
  )
}

export default MemoriaMickeyNavidad