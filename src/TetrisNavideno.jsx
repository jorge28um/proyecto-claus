import { useCallback, useEffect, useState } from 'react'

const FILAS = 12
const COLUMNAS = 8

const PIEZAS = [
  {
    color: '#b3262d',
    forma: [
      [1, 1],
      [1, 1],
    ],
  },
  {
    color: '#2f5d46',
    forma: [[1, 1, 1, 1]],
  },
  {
    color: '#bd954b',
    forma: [
      [0, 1, 0],
      [1, 1, 1],
    ],
  },
  {
    color: '#5b8fb9',
    forma: [
      [1, 1, 0],
      [0, 1, 1],
    ],
  },
  {
    color: '#d97742',
    forma: [
      [0, 1, 1],
      [1, 1, 0],
    ],
  },
]

function crearTableroVacio() {
  return Array.from({ length: FILAS }, () => Array(COLUMNAS).fill(null))
}

function rotarMatriz(matriz) {
  const filas = matriz.length
  const cols = matriz[0].length
  return Array.from({ length: cols }, (_, c) =>
    Array.from({ length: filas }, (__, f) => matriz[filas - 1 - f][c])
  )
}

function piezaAleatoria() {
  const base = PIEZAS[Math.floor(Math.random() * PIEZAS.length)]
  const forma = base.forma.map((fila) => [...fila])
  const x = Math.floor((COLUMNAS - forma[0].length) / 2)
  return { forma, color: base.color, x, y: 0 }
}

function hayColision(tablero, pieza, nextX, nextY, nextForma = pieza.forma) {
  for (let f = 0; f < nextForma.length; f++) {
    for (let c = 0; c < nextForma[f].length; c++) {
      if (!nextForma[f][c]) continue
      const nuevaX = nextX + c
      const nuevaY = nextY + f
      if (nuevaX < 0 || nuevaX >= COLUMNAS || nuevaY >= FILAS) return true
      if (nuevaY >= 0 && tablero[nuevaY][nuevaX]) return true
    }
  }
  return false
}

export default function TetrisNavideno({ onTerminar }) {
  const [tablero, setTablero] = useState(crearTableroVacio)
  const [pieza, setPieza] = useState(piezaAleatoria)
  const [puntos, setPuntos] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  const reiniciar = useCallback(() => {
    setTablero(crearTableroVacio())
    setPieza(piezaAleatoria())
    setPuntos(0)
    setGameOver(false)
  }, [])

  const fijarYContinuar = useCallback(
    (tableroActual, piezaActual) => {
      const copia = tableroActual.map((fila) => [...fila])
      for (let f = 0; f < piezaActual.forma.length; f++) {
        for (let c = 0; c < piezaActual.forma[f].length; c++) {
          if (piezaActual.forma[f][c]) {
            const y = piezaActual.y + f
            const x = piezaActual.x + c
            if (y >= 0 && y < FILAS && x >= 0 && x < COLUMNAS) {
              copia[y][x] = piezaActual.color
            }
          }
        }
      }

      let lineasLimpiadas = 0
      const sinCompletas = copia.filter((fila) => {
        const llena = fila.every((celda) => celda !== null)
        if (llena) lineasLimpiadas++
        return !llena
      })

      while (sinCompletas.length < FILAS) {
        sinCompletas.unshift(Array(COLUMNAS).fill(null))
      }

      const nuevosPuntos = puntos + (lineasLimpiadas > 0 ? lineasLimpiadas * 100 : 10)
      setPuntos(nuevosPuntos)
      setTablero(sinCompletas)

      const siguiente = piezaAleatoria()
      if (hayColision(sinCompletas, siguiente, siguiente.x, siguiente.y)) {
        setGameOver(true)
        onTerminar?.(nuevosPuntos)
      } else {
        setPieza(siguiente)
      }
    },
    [puntos, onTerminar]
  )

  const mover = useCallback(
    (dx, dy) => {
      if (gameOver) return
      const nextX = pieza.x + dx
      const nextY = pieza.y + dy
      if (!hayColision(tablero, pieza, nextX, nextY)) {
        setPieza((prev) => ({ ...prev, x: nextX, y: nextY }))
      } else if (dy > 0) {
        fijarYContinuar(tablero, pieza)
      }
    },
    [gameOver, pieza, tablero, fijarYContinuar]
  )

  const rotar = useCallback(() => {
    if (gameOver) return
    const rotada = rotarMatriz(pieza.forma)
    if (!hayColision(tablero, pieza, pieza.x, pieza.y, rotada)) {
      setPieza((prev) => ({ ...prev, forma: rotada }))
    }
  }, [gameOver, pieza, tablero])

  useEffect(() => {
    const intervalo = setInterval(() => {
      mover(0, 1)
    }, 650)
    return () => clearInterval(intervalo)
  }, [mover])

  useEffect(() => {
    function alPresionarTecla(e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        mover(-1, 0)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        mover(1, 0)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        mover(0, 1)
      } else if (e.key === 'ArrowUp' || e.key === ' ') {
        e.preventDefault()
        rotar()
      }
    }
    window.addEventListener('keydown', alPresionarTecla)
    return () => window.removeEventListener('keydown', alPresionarTecla)
  }, [mover, rotar])

  const grillaVisible = tablero.map((fila) => [...fila])
  if (!gameOver) {
    for (let f = 0; f < pieza.forma.length; f++) {
      for (let c = 0; c < pieza.forma[f].length; c++) {
        if (pieza.forma[f][c]) {
          const y = pieza.y + f
          const x = pieza.x + c
          if (y >= 0 && y < FILAS && x >= 0 && x < COLUMNAS) {
            grillaVisible[y][x] = pieza.color
          }
        }
      }
    }
  }

  return (
    <div className="tetris-box">
      <div className="tetris-cabecera">
        <span>TETRIS DE SANTA</span>
        <strong>Puntos: {puntos}</strong>
      </div>

      <div
        className="tetris-tablero"
        style={{ gridTemplateColumns: `repeat(${COLUMNAS}, 1fr)` }}
      >
        {grillaVisible.map((fila, f) =>
          fila.map((color, c) => (
            <div
              key={`${f}-${c}`}
              className="tetris-celda"
              style={{
                backgroundColor: color || 'rgba(255, 255, 255, 0.65)',
                borderColor: color ? 'rgba(0,0,0,0.12)' : 'rgba(221, 194, 138, 0.35)',
              }}
            />
          ))
        )}
      </div>

      {gameOver ? (
        <div className="tetris-fin">
          <p>¡Terminó la ronda! Lograste {puntos} puntos.</p>
          <button type="button" className="boton" onClick={reiniciar}>
            Jugar de nuevo
          </button>
        </div>
      ) : (
        <div className="tetris-controles">
          <button type="button" className="boton" onClick={() => mover(-1, 0)}>
            ←
          </button>
          <button type="button" className="boton" onClick={rotar}>
            ↻ Girar
          </button>
          <button type="button" className="boton" onClick={() => mover(0, 1)}>
            ↓
          </button>
          <button type="button" className="boton" onClick={() => mover(1, 0)}>
            →
          </button>
        </div>
      )}
    </div>
  )
}