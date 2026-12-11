import { useEffect, useRef, useState } from 'react'

const CARTAS_BASE = [
  { id: 'minnie-acebo', nombre: 'Navidad Acebo' },
  { id: 'minnie-regalo', nombre: 'Navidad Regalo' },
  { id: 'minnie-campana', nombre: 'Navidad Campana' },
  { id: 'minnie-arbol', nombre: 'Navidad Árbol' },
  { id: 'minnie-baston', nombre: 'Navidad Bastón' },
  { id: 'minnie-estrella', nombre: 'Navidad Estrella' },
]

function barajarMazo() {
  const duplicadas = [...CARTAS_BASE, ...CARTAS_BASE].map((item, idx) => ({
    uid: `${item.id}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    tipo: item.id,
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

function DibujoCartaMickey({ tipo }) {
  return (
    <svg
      className="memoria-svg"
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Orejas redondeadas con brillo */}
      <circle cx="20" cy="28" r="13.5" fill="#18181b" stroke="#27272a" strokeWidth="1.2" />
      <circle cx="70" cy="28" r="13.5" fill="#18181b" stroke="#27272a" strokeWidth="1.2" />
      <path d="M14 23C16 19 20 18 24 19" stroke="#52525b" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <path d="M66 23C68 19 72 18 76 19" stroke="#52525b" strokeWidth="2" strokeLinecap="round" opacity="0.65" />

      {/* Cabeza */}
      <circle cx="45" cy="48" r="18.5" fill="#18181b" />

      {/* Mejillas suaves */}
      <ellipse cx="30" cy="52" rx="6.5" ry="7.8" fill="#f7d5c3" />
      <ellipse cx="60" cy="52" rx="6.5" ry="7.8" fill="#f7d5c3" />
      <ellipse cx="29.5" cy="50.5" rx="3" ry="2" fill="#f29aa0" opacity="0.55" />
      <ellipse cx="60.5" cy="50.5" rx="3" ry="2" fill="#f29aa0" opacity="0.55" />

      {/* Hocico y boca sonriente */}
      <path
        d="M33 50C33 43 57 43 57 50C57 62 52 70 45 70C38 70 33 62 33 50Z"
        fill="#fff1e8"
      />
      <path
        d="M36.5 56.5C40 60 50 60 53.5 56.5"
        stroke="#27272a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M37.5 57.5C39.5 65.5 50.5 65.5 52.5 57.5C49 59.2 41 59.2 37.5 57.5Z"
        fill="#d95b66"
        stroke="#27272a"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <ellipse cx="45" cy="64.5" rx="4.5" ry="2.5" fill="#f28b96" />

      {/* Ojos altos con pestañas largas */}
      <ellipse cx="39.5" cy="43.5" rx="3.4" ry="6.8" fill="#ffffff" stroke="#27272a" strokeWidth="1.5" />
      <ellipse cx="50.5" cy="43.5" rx="3.4" ry="6.8" fill="#ffffff" stroke="#27272a" strokeWidth="1.5" />
      <ellipse cx="39.8" cy="45" rx="1.7" ry="3.5" fill="#18181b" />
      <ellipse cx="50.2" cy="45" rx="1.7" ry="3.5" fill="#18181b" />
      <circle cx="39.1" cy="42.5" r="1" fill="#ffffff" />
      <circle cx="49.5" cy="42.5" r="1" fill="#ffffff" />

      {/* Pestañas */}
      <path
        d="M37 37L34.5 33.5M39.5 36.5L39 32.5M42 37.2L43.5 33.8"
        stroke="#18181b"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M48 37.2L46.5 33.8M50.5 36.5L51 32.5M53 37L55.5 33.5"
        stroke="#18181b"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Nariz ovalada */}
      <ellipse cx="45" cy="50.5" rx="4.2" ry="2.8" fill="#18181b" />
      <ellipse cx="43.8" cy="49.5" rx="1.4" ry="0.8" fill="#71717a" />

      {/* Gorro rojo de Navidad */}
      <path
        d="M27 33C29 16 49 13 62 24C67 28 70 36 71 43L65 44C63 36 59 31 53 28L28 36L27 33Z"
        fill="#c82d35"
        stroke="#8f1d23"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Borde blanco mullido del gorro */}
      <path
        d="M25 32C33 27 49 27 61 34C63 35.2 63.5 38 61.5 39.5C51 34 35 34 26 39C23.8 37.5 23.5 33.5 25 32Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.3"
      />
      {/* Pompón del gorro */}
      <circle cx="68.5" cy="44.5" r="4.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />

      {/* Acebo verde con bayas rojas en el gorro */}
      <g transform="translate(26, 20)">
        <path
          d="M8 10C3 9 0 6 2 3C5 3 8 5 9 8C11 5 14 3 17 4C18 7 15 10 10 10Z"
          fill="#2f7a4b"
          stroke="#1d5231"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="8.5" cy="9.5" r="2.1" fill="#dc2626" />
        <circle cx="11.5" cy="9.5" r="2.1" fill="#dc2626" />
        <circle cx="10" cy="11.8" r="2.1" fill="#dc2626" />
      </g>

      {/* Emblema distintivo por pareja en la esquina inferior */}
      {tipo === 'minnie-regalo' && (
        <g transform="translate(63, 63)">
          <rect x="0" y="0" width="18" height="17" rx="3" fill="#c82d35" stroke="#8f1d23" strokeWidth="1.5" />
          <path d="M9 0V17M0 8.5H18" stroke="#fffdf9" strokeWidth="2.2" />
        </g>
      )}
      {tipo === 'minnie-campana' && (
        <g transform="translate(64, 63)">
          <path
            d="M9 2C5 2 2.5 5.5 2.5 10.5L1 14.5H17L15.5 10.5C15.5 5.5 13 2 9 2Z"
            fill="#eab308"
            stroke="#854d0e"
            strokeWidth="1.5"
          />
          <circle cx="9" cy="17" r="2.3" fill="#b3262d" />
        </g>
      )}
      {tipo === 'minnie-arbol' && (
        <g transform="translate(64, 62)">
          <polygon points="9,1 1.5,11 16.5,11" fill="#2f7a4b" />
          <polygon points="9,7 0.5,17 17.5,17" fill="#2f7a4b" />
          <rect x="7" y="17" width="4" height="4" fill="#7c581e" />
        </g>
      )}
      {tipo === 'minnie-baston' && (
        <g transform="translate(66, 63)">
          <path
            d="M4 18V6.5C4 3.5 6.5 1 9.5 1C12.5 1 15 3.5 15 6.5"
            stroke="#c82d35"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path d="M4 13H10.5M4 7.5H9.5" stroke="#fffdf9" strokeWidth="1.6" />
        </g>
      )}
      {tipo === 'minnie-estrella' && (
        <polygon
          points="73,63 75.7,68.6 81.8,69.4 77.4,73.7 78.5,79.8 73,76.9 67.5,79.8 68.6,73.7 64.2,69.4 70.3,68.6"
          fill="#facc15"
          stroke="#a16207"
          strokeWidth="1.3"
        />
      )}
    </svg>
  )
}

function MemoriaMickeyNavidad({ onCompletar }) {
  const [cartas, setCartas] = useState(() => barajarMazo())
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

  function reiniciarJuego() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setCartas(barajarMazo())
    setSeleccionadas([])
    setEncontradas([])
    setMovimientos(0)
    setBloqueado(false)
    setGanado(false)
  }

  return (
    <div className="memoria-box">
      <div className="memoria-cabecera">
        <span>
          Parejas: <strong>{encontradas.length}/{CARTAS_BASE.length}</strong>
        </span>
        <span>
          Intentos: <strong>{movimientos}</strong>
        </span>
        <button type="button" className="copiar" onClick={reiniciarJuego}>
          Reiniciar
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
                <DibujoCartaMickey tipo={carta.tipo} />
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
            ¡Ho, ho, ho! ¡Completaste el juego de memoria navideño en {movimientos}{' '}
            intentos!
          </p>
          <button type="button" className="boton" onClick={reiniciarJuego}>
            Jugar de nuevo
          </button>
        </div>
      )}
    </div>
  )
}

export default MemoriaMickeyNavidad