import { useEffect, useRef, useState } from 'react'

const CARTAS_BASE = [
  { id: 'mickey-gorro', nombre: 'Mickey Gorro' },
  { id: 'mickey-regalo', nombre: 'Mickey Regalo' },
  { id: 'mickey-campana', nombre: 'Mickey Campana' },
  { id: 'mickey-arbol', nombre: 'Mickey Árbol' },
  { id: 'mickey-bastón', nombre: 'Mickey Bastón' },
  { id: 'mickey-estrella', nombre: 'Mickey Estrella' },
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
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Destellos navideños sutiles al fondo */}
      <circle cx="12" cy="14" r="1.5" fill="#d8a349" opacity="0.75" />
      <circle cx="69" cy="15" r="1.5" fill="#c82d35" opacity="0.75" />

      {/* Orejas redondeadas y suaves */}
      <circle cx="22" cy="23" r="11.5" fill="#262122" />
      <circle cx="58" cy="23" r="11.5" fill="#262122" />
      <circle cx="22" cy="23" r="7.5" fill="#3a3133" opacity="0.45" />
      <circle cx="58" cy="23" r="7.5" fill="#3a3133" opacity="0.45" />

      {/* Cabeza */}
      <circle cx="40" cy="43" r="15.5" fill="#262122" />

      {/* Carita y hocico tierno */}
      <ellipse cx="34.5" cy="45.5" rx="6.2" ry="7.2" fill="#ffe9dc" />
      <ellipse cx="45.5" cy="45.5" rx="6.2" ry="7.2" fill="#ffe9dc" />
      <ellipse cx="40" cy="47.5" rx="8.8" ry="6.4" fill="#ffe9dc" />

      {/* Mejillas navideñas rosadas */}
      <ellipse cx="29.5" cy="44" rx="2.8" ry="1.8" fill="#f29aa0" opacity="0.7" />
      <ellipse cx="50.5" cy="44" rx="2.8" ry="1.8" fill="#f29aa0" opacity="0.7" />

      {/* Ojos expresivos con brillo */}
      <ellipse cx="36.2" cy="38.5" rx="2.2" ry="3.7" fill="#ffffff" />
      <ellipse cx="43.8" cy="38.5" rx="2.2" ry="3.7" fill="#ffffff" />
      <circle cx="36.5" cy="39.4" r="1.35" fill="#262122" />
      <circle cx="43.5" cy="39.4" r="1.35" fill="#262122" />
      <circle cx="35.8" cy="37.5" r="0.75" fill="#ffffff" />
      <circle cx="42.8" cy="37.5" r="0.75" fill="#ffffff" />

      {/* Naricita y sonrisa dulce */}
      <ellipse cx="40" cy="43.8" rx="3" ry="2" fill="#262122" />
      <path
        d="M33.5 49.5C36.5 53.5 43.5 53.5 46.5 49.5"
        stroke="#262122"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M33.5 49.5L31.8 48.2M46.5 49.5L48.2 48.2"
        stroke="#262122"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Bufanda navideña al cuello */}
      <path
        d="M27 56.5C34 60.5 46 60.5 53 56.5L51.5 62.5C45 65.5 35 65.5 28.5 62.5L27 56.5Z"
        fill="#c82d35"
        stroke="#8f1d23"
        strokeWidth="1.2"
      />
      <path d="M34 58.2V63.8M46 58.2V63.8" stroke="#f5d482" strokeWidth="1.4" />

      {/* Gorro de Santa bien centrado */}
      <path
        d="M26 30C27.5 16.5 44.5 14 55.5 22.5L49.5 31H26Z"
        fill="#c82d35"
        stroke="#8f1d23"
        strokeWidth="1.1"
      />
      <path d="M36 18.5L41 30.5" stroke="#e0464e" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <rect
        x="24.5"
        y="28.5"
        width="27.5"
        height="5.6"
        rx="2.8"
        fill="#fffdf9"
        stroke="#c9a255"
        strokeWidth="1.2"
      />
      <circle
        cx="56.5"
        cy="22.5"
        r="4.5"
        fill="#fffdf9"
        stroke="#c9a255"
        strokeWidth="1.2"
      />

      {/* Motivo navideño en la esquina inferior derecha */}
      {tipo === 'mickey-regalo' && (
        <g transform="translate(53, 52)">
          <rect
            x="0"
            y="0"
            width="16"
            height="15"
            rx="2.5"
            fill="#c82d35"
            stroke="#bd954b"
            strokeWidth="1.5"
          />
          <path d="M8 0V15M0 7.5H16" stroke="#fffdf9" strokeWidth="2" />
        </g>
      )}
      {tipo === 'mickey-campana' && (
        <g transform="translate(54, 52)">
          <path
            d="M8 2C4.5 2 2 5 2 9.5L0.5 13H15.5L14 9.5C14 5 11.5 2 8 2Z"
            fill="#e5b85c"
            stroke="#8c682b"
            strokeWidth="1.4"
          />
          <circle cx="8" cy="15" r="2.2" fill="#b3262d" />
        </g>
      )}
      {tipo === 'mickey-arbol' && (
        <g transform="translate(54, 51)">
          <polygon points="8,1 1,10 15,10" fill="#2f5d46" />
          <polygon points="8,6 0,15 16,15" fill="#2f5d46" />
          <rect x="6.2" y="15" width="3.6" height="3.5" fill="#7c581e" />
        </g>
      )}
      {tipo === 'mickey-bastón' && (
        <g transform="translate(56, 52)">
          <path
            d="M4 16V6C4 3.2 6.2 1 9 1C11.8 1 14 3.2 14 6"
            stroke="#c82d35"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M4 12H10M4 7H9" stroke="#fffdf9" strokeWidth="1.5" />
        </g>
      )}
      {tipo === 'mickey-estrella' && (
        <polygon
          points="62,52 64.4,57 69.8,57.7 65.8,61.5 66.8,66.9 62,64.3 57.2,66.9 58.2,61.5 54.2,57.7 59.6,57"
          fill="#f2c45a"
          stroke="#9e7632"
          strokeWidth="1.2"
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
        aria-label="Juego de memoria navideño de Mickey"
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