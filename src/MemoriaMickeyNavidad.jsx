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
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Orejas redondeadas con sombra suave */}
      <circle cx="21" cy="30" r="14.5" fill="#18181b" />
      <circle cx="75" cy="30" r="14.5" fill="#18181b" />
      <path
        d="M13 24C15.5 19.5 20.5 18 25.5 19.5"
        stroke="#6366f1"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.22"
      />
      <path
        d="M70.5 19.5C75.5 18 80.5 19.5 83 24"
        stroke="#6366f1"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.22"
      />

      {/* Cabeza */}
      <circle cx="48" cy="51" r="20" fill="#18181b" />

      {/* Mejillas y rostro claro */}
      <ellipse cx="32" cy="55" rx="7.2" ry="8.5" fill="#f9dcc9" />
      <ellipse cx="64" cy="55" rx="7.2" ry="8.5" fill="#f9dcc9" />
      <ellipse cx="31" cy="53.5" rx="3.4" ry="2.2" fill="#f48fb1" opacity="0.45" />
      <ellipse cx="65" cy="53.5" rx="3.4" ry="2.2" fill="#f48fb1" opacity="0.45" />

      {/* Hocico y sonrisa amable */}
      <path
        d="M35 53C35 45.5 61 45.5 61 53C61 66.5 55.5 75 48 75C40.5 75 35 66.5 35 53Z"
        fill="#fff3eb"
      />
      <path
        d="M38.5 60.5C42.5 64.5 53.5 64.5 57.5 60.5"
        stroke="#27272a"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M40 61.5C42 69.5 54 69.5 56 61.5C52 63.5 44 63.5 40 61.5Z"
        fill="#dc5868"
        stroke="#27272a"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <ellipse cx="48" cy="68.5" rx="4.8" ry="2.6" fill="#f38d9a" />

      {/* Ojos con brillo */}
      <ellipse cx="42" cy="46.5" rx="3.6" ry="7.2" fill="#ffffff" stroke="#27272a" strokeWidth="1.5" />
      <ellipse cx="54" cy="46.5" rx="3.6" ry="7.2" fill="#ffffff" stroke="#27272a" strokeWidth="1.5" />
      <ellipse cx="42.4" cy="48" rx="1.8" ry="3.7" fill="#18181b" />
      <ellipse cx="53.6" cy="48" rx="1.8" ry="3.7" fill="#18181b" />
      <circle cx="41.5" cy="45.2" r="1.15" fill="#ffffff" />
      <circle cx="52.7" cy="45.2" r="1.15" fill="#ffffff" />

      {/* Pestañas */}
      <path
        d="M39 39.5L36.2 35.8M42 38.8L41.4 34.6M44.8 39.6L46.4 36"
        stroke="#18181b"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M51.2 39.6L49.6 36M54 38.8L54.6 34.6M57 39.5L59.8 35.8"
        stroke="#18181b"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Nariz ovalada */}
      <ellipse cx="48" cy="54" rx="4.6" ry="3" fill="#18181b" />
      <ellipse cx="46.6" cy="52.9" rx="1.5" ry="0.9" fill="#71717a" />

      {/* Gorro rojo de Navidad */}
      <path
        d="M28 35C30.5 17 52 14 66 26C71.5 30.8 75 39 76 47L69.5 48C67.5 39.5 63 34 56.5 30.5L29 38.5L28 35Z"
        fill="#c82d35"
        stroke="#8f1d23"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Borde blanco mullido */}
      <path
        d="M26 34C35 28.5 52 28.5 65 36.5C67.2 37.8 67.6 40.8 65.5 42.3C54 36.5 36.5 36.5 27 41.8C24.5 40.2 24.2 35.8 26 34Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.3"
      />
      {/* Pompón */}
      <circle cx="73" cy="48.5" r="5.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />

      {/* Acebo verde y bayas rojas */}
      <g transform="translate(27, 21)">
        <path
          d="M8.5 10.5C3.2 9.5 0 6.2 2.2 3C5.2 3 8.5 5.2 9.5 8.5C11.5 5.2 14.8 3 18 4.2C19 7.5 15.8 10.5 10.5 10.5Z"
          fill="#2f7a4b"
          stroke="#1d5231"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="10" r="2.2" fill="#dc2626" />
        <circle cx="12.2" cy="10" r="2.2" fill="#dc2626" />
        <circle cx="10.6" cy="12.5" r="2.2" fill="#dc2626" />
      </g>

      {/* Detalle navideño por carta */}
      {tipo === 'minnie-regalo' && (
        <g transform="translate(69, 69)">
          <rect
            x="0"
            y="0"
            width="19"
            height="18"
            rx="3.2"
            fill="#c82d35"
            stroke="#8f1d23"
            strokeWidth="1.5"
          />
          <path d="M9.5 0V18M0 9H19" stroke="#fffdf9" strokeWidth="2.3" />
        </g>
      )}
      {tipo === 'minnie-campana' && (
        <g transform="translate(70, 69)">
          <path
            d="M9.5 2C5.2 2 2.5 5.8 2.5 11L1 15.5H18L16.5 11C16.5 5.8 13.8 2 9.5 2Z"
            fill="#eab308"
            stroke="#854d0e"
            strokeWidth="1.5"
          />
          <circle cx="9.5" cy="18" r="2.4" fill="#b3262d" />
        </g>
      )}
      {tipo === 'minnie-arbol' && (
        <g transform="translate(70, 68)">
          <polygon points="9.5,1 1.5,11.5 17.5,11.5" fill="#2f7a4b" />
          <polygon points="9.5,7.5 0.5,18 18.5,18" fill="#2f7a4b" />
          <rect x="7.5" y="18" width="4" height="4" fill="#7c581e" />
        </g>
      )}
      {tipo === 'minnie-baston' && (
        <g transform="translate(72, 69)">
          <path
            d="M4 19V7C4 3.7 6.7 1 10 1C13.3 1 16 3.7 16 7"
            stroke="#c82d35"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path d="M4 13.5H11M4 8H10" stroke="#fffdf9" strokeWidth="1.7" />
        </g>
      )}
      {tipo === 'minnie-estrella' && (
        <polygon
          points="79,69 81.8,74.8 88.2,75.7 83.6,80.2 84.7,86.6 79,83.6 73.3,86.6 74.4,80.2 69.8,75.7 76.2,74.8"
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