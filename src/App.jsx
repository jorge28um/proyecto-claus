import { useEffect, useState } from 'react'
import Santa from './Santa'
import FondoPoloNorte from './FondoPoloNorte'
import TetrisNavideno from './TetrisNavideno'
import './App.css'

const INFO_SANTA = {
  nombre: 'Santa Claus',
  descripcion: 'Directo desde el Polo Norte para saludarte y contarte algunas cosas de la Navidad.',
  lema: '¡Ho, ho, ho! Feliz Navidad.',
}

const FRASES = {
  saludo: [
    '¡Ho, ho, ho! ¡Feliz Navidad! Soy Santa Claus y vengo desde el Polo Norte para saludarte.',
    '¡Ho, ho, ho! ¡Hola, hola! Qué alegría verte por aquí. ¡Feliz Navidad!',
  ],
  mateo: [
    '¡Ho, ho, ho, Mateo! Recuerda portarte muy bien con tus papás, porque ellos te quieren muchísimo y aquí en el Polo Norte estamos viendo lo buen niño que eres.',
    'Mateo, mis duendes me contaron que debes hacer caso siempre a mamá y a papá. ¡Cuando obedeces con alegría, la magia de la Navidad brilla todavía más!',
    '¡Ho, ho, ho! Mateo, eres un niño hermoso y estás creciendo muchísimo. ¡Sigue así de valiente, curioso y alegre!',
    'Mateo, ¡qué hermana tan linda tienes! Cuídala mucho, juega con ella y enséñale cosas bonitas, porque ser un buen hermano es de los mejores regalos de Navidad.',
    '¡Ho, ho, ho, Mateo! Estás en mi lista de niños especiales. Sigue ayudando en casa, compartiendo tus juguetes y regalando esas sonrisas tan grandes.',
    'Mateo, desde el Polo Norte te mando un abrazo enorme. Recuerda escuchar a tus papás, cuidar a tu hermanita y nunca dejar de soñar en grande.',
  ],
  mensaje: [
    'Los renos y yo estamos listos para el gran viaje. ¡Faltan pocos días!',
    'La mejor magia de la Navidad es pasar tiempo con las personas que quieres.',
    'Recuerda: un abrazo sincero es el regalo que nunca pasa de moda.',
    'Hoy los duendes han trabajado sin parar. ¡Están orgullosos de ti!',
  ],
  chiste: [
    '¿Qué es verde, tiene luces y no es un semáforo? ¡Un árbol de Navidad! Ho, ho, ho.',
    '¿Por qué el muñeco de nieve no quiere ir a la playa? ¡Porque se le derrite el plan! Ho, ho, ho.',
    '¿Qué le dijo un muñeco de nieve a otro? ¡Huele a zanahoria por aquí! Ho, ho, ho.',
  ],
  navidad: [
    '¿Yo? Quiero galletas con leche tibia, una sonrisa tuya y que todos pasen una Navidad llena de paz.',
    'Lo que más deseo es que todos se sientan queridos. ¡Ah, y unas galletas, ho, ho, ho!',
    'Mi mejor regalo es verte feliz. Aunque si hay chocolate caliente, no digo que no.',
  ],
}

const JUEGOS = [
  {
    id: 'tetris',
    tipo: 'tetris',
    texto: '¡Ho, ho, ho! ¡Juguemos Tetris navideño! Acomoda las piezas de colores y llena filas para sumar puntos.',
  },
  {
    id: 'simon',
    tipo: 'simon',
    texto: '¡Ho, ho, ho! Simón dice navideño: da tres saltos como un reno y grita ¡Ho, ho, ho!',
  },
  {
    id: 'adivina',
    tipo: 'adivina',
    texto: '¡Vamos a jugar Adivina el número! Estoy pensando en un número secreto del 1 al 5. ¿Cuál crees que es?',
  },
  {
    id: 'ppt',
    tipo: 'ppt',
    texto: '¡Ho, ho, ho! Juguemos Piedra, Papel o Tijera contra Santa. ¡Elige tu jugada aquí abajo!',
  },
]

const BOTONES = [
  { tipo: 'mateo', etiqueta: 'Un mensaje para Mateo' },
  { tipo: 'mensaje', etiqueta: 'Un mensaje de Santa' },
  { tipo: 'chiste', etiqueta: 'Cuéntame un chiste' },
  { tipo: 'navidad', etiqueta: '¿Qué quieres para Navidad?' },
  { tipo: 'juego', etiqueta: 'Juegos' },
]

function elegir(lista, actual) {
  if (!lista || lista.length === 0) return null
  if (lista.length === 1) return lista[0]
  let opcion
  do {
    opcion = lista[Math.floor(Math.random() * lista.length)]
  } while (opcion === actual)
  return opcion
}

let turno = 0
function leerEnVoz(texto, alIniciar, alTerminar) {
  if (!('speechSynthesis' in window)) return false
  const miTurno = ++turno
  window.speechSynthesis.cancel()

  const voz = new SpeechSynthesisUtterance(texto)
  const espanol = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('es'))

  voz.voice =
    espanol.find((v) => /es[-_](mx|419|us)/i.test(v.lang)) || espanol[0] || null
  voz.lang = voz.voice ? voz.voice.lang : 'es-ES'
  voz.pitch = 0.6
  voz.rate = 0.92

  voz.onstart = () => miTurno === turno && alIniciar()
  voz.onend = () => miTurno === turno && alTerminar()
  voz.onerror = () => miTurno === turno && alTerminar()

  window.speechSynthesis.speak(voz)
  return true
}

function Copiar({ texto }) {
  const [copiado, setCopiado] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <button type="button" className="copiar" onClick={copiar}>
      {copiado ? 'Copiado ✓' : 'Copiar mensaje'}
    </button>
  )
}

function App() {
  const [frase, setFrase] = useState('')
  const [hablando, setHablando] = useState(false)
  const [saludado, setSaludado] = useState(false)
  const [juegoActivo, setJuegoActivo] = useState(null)
  const [numeroSecreto, setNumeroSecreto] = useState(3)
  const [resultadoJuego, setResultadoJuego] = useState('')

  useEffect(() => {
    window.speechSynthesis?.getVoices()
    return () => window.speechSynthesis?.cancel()
  }, [])

  function hablarTexto(texto) {
    setFrase(texto)
    const hayVoz = leerEnVoz(
      texto,
      () => setHablando(true),
      () => setHablando(false)
    )

    if (!hayVoz) {
      setHablando(true)
      setTimeout(() => setHablando(false), 3000)
    }
  }

  function decir(tipo) {
    if (tipo === 'juego') {
      const elegido = elegir(
        JUEGOS,
        JUEGOS.find((j) => j.texto === frase) || null
      )
      if (!elegido) return
      setJuegoActivo(elegido.tipo)
      setResultadoJuego('')
      if (elegido.tipo === 'adivina') {
        setNumeroSecreto(Math.floor(Math.random() * 5) + 1)
      }
      hablarTexto(elegido.texto)
      return
    }

    setJuegoActivo(null)
    setResultadoJuego('')
    const opcion = elegir(FRASES[tipo], frase)
    if (!opcion) return
    hablarTexto(opcion)
  }

  function saludar() {
    setSaludado(true)
    decir('saludo')
  }

  function jugarAdivina(num) {
    const respuesta =
      num === numeroSecreto
        ? `¡Ho, ho, ho! ¡Adivinaste! Era el ${numeroSecreto}. ¡Qué gran campeón!`
        : `¡Casi! Yo estaba pensando en el ${numeroSecreto}. ¡Inténtalo otra vez!`
    setResultadoJuego(respuesta)
    hablarTexto(respuesta)
  }

  function jugarPPT(eleccionJugador) {
    const opciones = ['Piedra', 'Papel', 'Tijera']
    const santa = opciones[Math.floor(Math.random() * opciones.length)]
    let desenlace = ''

    if (eleccionJugador === santa) {
      desenlace = `¡Empate! Ambos sacamos ${eleccionJugador}. ¡Ho, ho, ho!`
    } else if (
      (eleccionJugador === 'Piedra' && santa === 'Tijera') ||
      (eleccionJugador === 'Papel' && santa === 'Piedra') ||
      (eleccionJugador === 'Tijera' && santa === 'Papel')
    ) {
      desenlace = `¡Ganaste tú! Tú elegiste ${eleccionJugador} y Santa eligió ${santa}. ¡Bien jugado!`
    } else {
      desenlace = `¡Ganó Santa! Yo elegí ${santa} y tú ${eleccionJugador}. ¡Ho, ho, ho, qué divertida partida!`
    }

    setResultadoJuego(desenlace)
    hablarTexto(desenlace)
  }

  return (
    <div className="pagina">
      <FondoPoloNorte />

      <header className="encabezado">
        <Santa hablando={hablando} />
        <div className="linea-dorada" />
        <h1>{INFO_SANTA.nombre}</h1>
        <p className="descripcion">{INFO_SANTA.descripcion}</p>
        <p className="mensaje">{INFO_SANTA.lema}</p>
      </header>

      <main className="conversacion">
        <div className="titulo-conversacion">
          <span>DESDE EL POLO NORTE</span>
          <h2>Habla con Santa</h2>
          <p>Toca un botón y Santa te dirá algo especial.</p>
        </div>

        <div className="burbuja" aria-live="polite">
          {frase ? (
            <>
              <p>{frase}</p>
              <Copiar texto={frase} />
            </>
          ) : (
            <p className="burbuja-vacia">
              Presiona el botón para que Santa te salude.
            </p>
          )}
        </div>

        {juegoActivo === 'tetris' && (
          <div className="zona-juego">
            <TetrisNavideno
              onTerminar={(pts) =>
                hablarTexto(`¡Ho, ho, ho! Muy bien jugado, conseguiste ${pts} puntos en el Tetris de Santa.`)
              }
            />
          </div>
        )}

        {juegoActivo === 'adivina' && (
          <div className="zona-juego">
            <div className="botones">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  className="boton"
                  onClick={() => jugarAdivina(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            {resultadoJuego && <p className="resultado-juego">{resultadoJuego}</p>}
          </div>
        )}

        {juegoActivo === 'ppt' && (
          <div className="zona-juego">
            <div className="botones">
              {['Piedra', 'Papel', 'Tijera'].map((jugada) => (
                <button
                  key={jugada}
                  type="button"
                  className="boton"
                  onClick={() => jugarPPT(jugada)}
                >
                  {jugada}
                </button>
              ))}
            </div>
            {resultadoJuego && <p className="resultado-juego">{resultadoJuego}</p>}
          </div>
        )}

        {!saludado ? (
          <button type="button" className="boton-principal" onClick={saludar}>
            Saluda a Santa
          </button>
        ) : (
          <div className="botones">
            {BOTONES.map((b) => (
              <button
                key={b.tipo}
                type="button"
                className="boton"
                onClick={() => decir(b.tipo)}
              >
                {b.etiqueta}
              </button>
            ))}
          </div>
        )}
      </main>

      <footer>
        <div className="linea-dorada" />
        <p>SANTA CLAUS · DESDE EL POLO NORTE</p>
        <span>Paz · Alegría · Navidad</span>
      </footer>
    </div>
  )
}

export default App