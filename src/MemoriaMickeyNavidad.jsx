import { useEffect, useRef, useState } from 'react'

const CARTAS_BASE = [
  { id: 'mickey-gorro', nombre: 'Mickey Gorro' },
  { id: 'mickey-regalo', nombre: 'Mickey Regalo' },
  { id: 'mickey-campana', nombre: 'Mickey Campana' },
  { id: 'mickey-arbol', nombre: 'Mickey Árbol' },
  { id: 'mickey-baston', nombre: 'Mickey Bastón' },
  { id: 'mickey-estrella', nombre: 'Mickey Estrella' },
]

function obtenerPersonajePorPartida(numeroPartida) {
  // Próximos 6 juegos: 1-2 Mickey, 3-4 Pluto, 5-6 Goofy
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
        nombre: item.nombre.replace('Mickey', 'Pluto'),
      }
    }
    if (personaje === 'goofy') {
      return {
        ...item,
        personaje: 'goofy',
        nombre: item.nombre.replace('Mickey', 'Goofy'),
      }
    }
    if (personaje === 'aleatorio') {
      const pool = ['mickey', 'pluto', 'goofy']
      const elegido = pool[Math.floor(Math.random() * pool.length)]
      const prefijo =
        elegido === 'pluto' ? 'Pluto' : elegido === 'goofy' ? 'Goofy' : 'Mickey'
      return {
        ...item,
        personaje: elegido,
        nombre: item.nombre.replace('Mickey', prefijo),
      }
    }
    return {
      ...item,
      personaje: 'mickey',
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

function RostroPersonaje({ personaje }) {
  if (personaje === 'pluto') {
    return (
      <g>
        {/* Orejas caídas de Pluto */}
        <path
          d="M24 38C14 40 11 54 17 62C21 66 26 60 27 50Z"
          fill="#e59a3c"
          stroke="#7c4a12"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M66 38C76 40 79 54 73 62C69 66 64 60 63 50Z"
          fill="#e59a3c"
          stroke="#7c4a12"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Cabeza y hocico */}
        <circle cx="45" cy="46" r="18" fill="#f3ad4b" stroke="#7c4a12" strokeWidth="1.5" />
        <ellipse cx="45" cy="54" rx="13" ry="10.5" fill="#fbd288" stroke="#7c4a12" strokeWidth="1.4" />
        {/* Ojos */}
        <ellipse cx="39" cy="41" rx="3.4" ry="5.5" fill="#ffffff" stroke="#27272a" strokeWidth="1.4" />
        <ellipse cx="51" cy="41" rx="3.4" ry="5.5" fill="#ffffff" stroke="#27272a" strokeWidth="1.4" />
        <circle cx="39.5" cy="42.2" r="1.7" fill="#18181b" />
        <circle cx="50.5" cy="42.2" r="1.7" fill="#18181b" />
        <circle cx="38.8" cy="40.5" r="0.9" fill="#ffffff" />
        <circle cx="49.8" cy="40.5" r="0.9" fill="#ffffff" />
        {/* Nariz y sonrisa */}
        <ellipse cx="45" cy="49.5" rx="4.6" ry="3.2" fill="#18181b" />
        <path d="M36 58C40.5 62 49.5 62 54 58" stroke="#7c4a12" strokeWidth="1.8" strokeLinecap="round" />
        {/* Collar navideño verde */}
        <path d="M29 65C36 69 54 69 61 65" stroke="#2f7a4b" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="45" cy="68" r="3" fill="#c82d35" />
        {/* Gorro navideño */}
        <path
          d="M28 31C30 16 49 13 61 23L55 31H28Z"
          fill="#c82d35"
          stroke="#8f1d23"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <rect x="26" y="29" width="31" height="5.5" rx="2.7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <circle cx="62" cy="23" r="4.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      </g>
    )
  }

  if (personaje === 'goofy') {
    return (
      <g>
        {/* Orejas largas de Goofy */}
        <path
          d="M23 39C12 42 10 58 17 65C21 68 26 61 27 50Z"
          fill="#18181b"
          stroke="#27272a"
          strokeWidth="1.4"
        />
        <path
          d="M67 39C78 42 80 58 73 65C69 68 64 61 63 50Z"
          fill="#18181b"
          stroke="#27272a"
          strokeWidth="1.4"
        />
        {/* Cabeza */}
        <circle cx="45" cy="46" r="18" fill="#18181b" />
        {/* Hocico alargado y simpático */}
        <path
          d="M34 46C34 41 56 41 56 46C58 55 55 67 45 68C35 67 32 55 34 46Z"
          fill="#f7d5c3"
          stroke="#27272a"
          strokeWidth="1.4"
        />
        {/* Ojos */}
        <ellipse cx="39.5" cy="41.5" rx="3.5" ry="5.5" fill="#ffffff" stroke="#27272a" strokeWidth="1.4" />
        <ellipse cx="50.5" cy="41.5" rx="3.5" ry="5.5" fill="#ffffff" stroke="#27272a" strokeWidth="1.4" />
        <circle cx="40" cy="42.5" r="1.7" fill="#18181b" />
        <circle cx="50" cy="42.5" r="1.7" fill="#18181b" />
        {/* Nariz oscura */}
        <ellipse cx="45" cy="51.5" rx="4.8" ry="3.2" fill="#18181b" />
        {/* Sonrisa amplia de Goofy */}
        <path
          d="M35 58.5C40 64.5 50 64.5 55 58.5"
          stroke="#27272a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="42.5" y="61" width="5" height="4" rx="1" fill="#ffffff" stroke="#27272a" strokeWidth="1.1" />
        {/* Gorro navideño */}
        <path
          d="M28 31C30 16 49 13 61 23L55 31H28Z"
          fill="#c82d35"
          stroke="#8f1d23"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <rect x="26" y="29" width="31" height="5.5" rx="2.7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <circle cx="62" cy="23" r="4.2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
      </g>
    )
  }

  return (
    <g>
      {/* Orejas redondas de Mickey */}
      <circle cx="21" cy="30" r="14" fill="#18181b" />
      <circle cx="69" cy="30" r="14" fill="#18181b" />
      {/* Cabeza */}
      <circle cx="45" cy="49" r="18.5" fill="#18181b" />
      {/* Carita y hocico alegre */}
      <ellipse cx="31" cy="53" rx="6.8" ry="8" fill="#f9dcc9" />
      <ellipse cx="59" cy="53" rx="6.8" ry="8" fill="#f9dcc9" />
      <path
        d="M33 51C33 44 57 44 57 51C57 63.5 52 71.5 45 71.5C38 71.5 33 63.5 33 51Z"
        fill="#fff3eb"
      />
      {/* Ojos con brillo */}
      <ellipse cx="40" cy="44.5" rx="3.4" ry="6.6" fill="#ffffff" stroke="#27272a" strokeWidth="1.5" />
      <ellipse cx="50" cy="44.5" rx="3.4" ry="6.6" fill="#ffffff" stroke="#27272a" strokeWidth="1.5" />
      <circle cx="40.3" cy="46" r="1.7" fill="#18181b" />
      <circle cx="49.7" cy="46" r="1.7" fill="#18181b" />
      <circle cx="39.5" cy="43.5" r="1" fill="#ffffff" />
      <circle cx="48.9" cy="43.5" r="1" fill="#ffffff" />
      {/* Nariz y sonrisa */}
      <ellipse cx="45" cy="52" rx="4.4" ry="2.9" fill="#18181b" />
      <path
        d="M37.5 58.5C41 62.5 49 62.5 52.5 58.5"
        stroke="#27272a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Gorro navideño con borde blanco y pompón */}
      <path
        d="M27 33C29.5 16 49 13 62 24C67 28.5 70 36 71 43L65 44C63 36.5 59 31.5 53 28.5L28 36L27 33Z"
        fill="#c82d35"
        stroke="#8f1d23"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M25 32C33.5 27 49 27 61 34.5C63 35.8 63.5 38.5 61.5 40C51 34.5 35 34.5 26 39.5C23.8 38 23.5 33.8 25 32Z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.3"
      />
      <circle cx="68.5" cy="44.5" r="4.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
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
      <RostroPersonaje personaje={personaje} />

      {/* Motivo navideño en la esquina inferior derecha */}
      {tipo === 'mickey-regalo' && (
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
      {tipo === 'mickey-campana' && (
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
      {tipo === 'mickey-arbol' && (
        <g transform="translate(70, 68)">
          <polygon points="9.5,1 1.5,11.5 17.5,11.5" fill="#2f7a4b" />
          <polygon points="9.5,7.5 0.5,18 18.5,18" fill="#2f7a4b" />
          <rect x="7.5" y="18" width="4" height="4" fill="#7c581e" />
        </g>
      )}
      {tipo === 'mickey-baston' && (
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
      {tipo === 'mickey-estrella' && (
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