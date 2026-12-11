import { useEffect, useState } from 'react'
import Santa from './Santa'
import FondoPoloNorte from './FondoPoloNorte'
import TetrisNavideno from './TetrisNavideno'
import mateo1 from './fotos/Mateo1.jpeg'
import mateo2 from './fotos/Mateo2.jpeg'
import mateo3 from './fotos/Mateo3.jpeg'
import jime1 from './fotos/Jime1.jpeg'
import jime2 from './fotos/Jime2.jpeg'
import familia from './fotos/Familia.jpeg'
import MemoriaMickeyNavidad from './MemoriaMickeyNavidad'
import mickeyTravesura1 from './travesuras/mickeyTravesura1.jpeg'
import mickeyTravesura2 from './travesuras/mickeyTravesura2.jpeg'
import mickeyTravesura3 from './travesuras/mickeyTravesura3.jpeg'
import mickeyTravesura4 from './travesuras/mickeyTravesura4.jpeg'
import mickeyTravesura5 from './travesuras/mickeyTravesura5.jpeg'
import mickeyTravesura6 from './travesuras/mickeyTravesura6.jpeg'
import mickeyTravesura7 from './travesuras/mickeyTravesura7.jpeg'
import mickeyTravesura8 from './travesuras/mickeyTravesura8.jpeg'
import mickeyTravesura9 from './travesuras/mickeyTravesura9.jpeg'
import mickeyTravesura10 from './travesuras/mickeyTravesura10.jpeg'
import mickeyTravesura11 from './travesuras/mickeyTravesura11.jpeg'
import mickeyTravesura12 from './travesuras/mickeyTravesura12.jpeg'
import mickeyTravesura13 from './travesuras/mickeyTravesura13.jpeg'
import mickeyTravesura14 from './travesuras/mickeyTravesura14.jpeg'
import mickeyTravesura15 from './travesuras/mickeyTravesura15.jpeg'
import './App.css'

const CLAVE_FOTOS_MICKEY = 'proyecto_claus_travesuras_mickey_v1'

const FOTOS_TRAVESURAS_MICKEY = [
  {
    id: 'mickey-trav-1',
    src: mickeyTravesura1,
    titulo: 'Travesura 1',
    pie: '¡Ho, ho, ho! Qué ocurrencia de Mickey en Navidad.',
  },
  {
    id: 'mickey-trav-2',
    src: mickeyTravesura2,
    titulo: 'Travesura 2',
    pie: '¡Hasta a Santa le dio risa esta travesura!',
  },
  {
    id: 'mickey-trav-3',
    src: mickeyTravesura3,
    titulo: 'Travesura 3',
    pie: '¡Ho, ho, ho! Mickey anda repartiendo risas navideñas.',
  },
  {
    id: 'mickey-trav-4',
    src: mickeyTravesura4,
    titulo: 'Travesura 4',
    pie: '¡Qué divertido anda Mickey por el Polo Norte!',
  },
  {
    id: 'mickey-trav-5',
    src: mickeyTravesura5,
    titulo: 'Travesura 5',
    pie: '¡Ho, ho, ho! Otra ocurrencia festiva de Mickey.',
  },
  {
    id: 'mickey-trav-6',
    src: mickeyTravesura6,
    titulo: 'Travesura 6',
    pie: '¡Mickey nunca deja de sorprender en Navidad!',
  },
  {
    id: 'mickey-trav-7',
    src: mickeyTravesura7,
    titulo: 'Travesura 7',
    pie: '¡Ho, ho, ho! Qué travesura tan alegre.',
  },
  {
    id: 'mickey-trav-8',
    src: mickeyTravesura8,
    titulo: 'Travesura 8',
    pie: '¡Hasta los duendes se ríen con esta foto!',
  },
  {
    id: 'mickey-trav-9',
    src: mickeyTravesura9,
    titulo: 'Travesura 9',
    pie: '¡Ho, ho, ho! Pura magia y diversión navideña.',
  },
  {
    id: 'mickey-trav-10',
    src: mickeyTravesura10,
    titulo: 'Travesura 10',
    pie: '¡Mickey ya está listo para la fiesta!',
  },
  {
    id: 'mickey-trav-11',
    src: mickeyTravesura11,
    titulo: 'Travesura 11',
    pie: '¡Ho, ho, ho! Qué buena ocurrencia de Mickey.',
  },
  {
    id: 'mickey-trav-12',
    src: mickeyTravesura12,
    titulo: 'Travesura 12',
    pie: '¡La Navidad siempre es más alegre con Mickey!',
  },
  {
    id: 'mickey-trav-13',
    src: mickeyTravesura13,
    titulo: 'Travesura 13',
    pie: '¡Ho, ho, ho! Otra foto traviesa para la colección.',
  },
  {
    id: 'mickey-trav-14',
    src: mickeyTravesura14,
    titulo: 'Travesura 14',
    pie: '¡Qué simpatía tiene Mickey en estas fiestas!',
  },
  {
    id: 'mickey-trav-15',
    src: mickeyTravesura15,
    titulo: 'Travesura 15',
    pie: '¡Ho, ho, ho! Cerrando con broche de oro navideño.',
  },
]

const INFO_SANTA = {
  nombre: 'Santa Claus',
  descripcion: 'Directo desde el Polo Norte para saludarte y contarte algunas cosas de la Navidad.',
  lema: '¡Ho, ho, ho! Feliz Navidad.',
}

const FOTOS_NAVIDAD = [
  {
    id: 'mateo-1',
    src: mateo1,
    titulo: 'Mateo 1',
    pie: '¡Ho, ho, ho! Qué alegría ver a Mateo celebrando la Navidad.',
  },
  {
    id: 'mateo-2',
    src: mateo2,
    titulo: 'Mateo 2',
    pie: '¡Listo para la Navidad con esa gran sonrisa!',
  },
  {
    id: 'mateo-3',
    src: mateo3,
    titulo: 'Mateo 3',
    pie: '¡Ho, ho, ho! Casi listo para repartir sonrisas.',
  },
  {
    id: 'jime-1',
    src: jime1,
    titulo: 'Jime 1',
    pie: '¡Qué ternura de hermanita tiene Mateo!',
  },
  {
    id: 'jime-2',
    src: jime2,
    titulo: 'Jime 2',
    pie: '¡Una bebé preciosa llenando de alegría la casa!',
  },
  {
    id: 'familia',
    src: familia,
    titulo: 'Familia',
    pie: '¡Ho, ho, ho! La familia unida es el mejor regalo.',
  },
]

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
  {
    id: 'memoria-mickey',
    tipo: 'memoria',
    texto: '¡Ho, ho, ho! ¡Juguemos Memoria navideña con estilo de Mickey! Encuentra todas las parejas festivas.',
  },
]

const BOTONES = [
  { tipo: 'mateo', etiqueta: 'Un mensaje para Mateo', forma: 'reno' },
  { tipo: 'fotos', etiqueta: 'Fotos', forma: 'trineo' },
  { tipo: 'travesuras-mickey', etiqueta: 'Travesuras de Mickey', forma: 'reno' },
  { tipo: 'mensaje', etiqueta: 'Un mensaje de Santa', forma: 'reno' },
  { tipo: 'chiste', etiqueta: 'Cuéntame un chiste', forma: 'trineo' },
  { tipo: 'navidad', etiqueta: '¿Qué quieres para Navidad?', forma: 'reno' },
  { tipo: 'juego', etiqueta: 'Juegos', forma: 'trineo' },
]

function FormaBotonNavidad({ forma }) {
  if (forma === 'trineo') {
    return (
      <svg
        className="silueta-svg"
        viewBox="0 0 96 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 55H76C81 55 85 51 85 46"
          stroke="#b3262d"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M28 43V55M68 43V55"
          stroke="#9e7632"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect
          x="48"
          y="13"
          width="15"
          height="14"
          rx="2"
          fill="#e86b6b"
          stroke="#8f1d23"
          strokeWidth="1.6"
        />
        <path
          d="M55.5 13V27M48 20H63"
          stroke="#fff9ee"
          strokeWidth="1.6"
        />
        <path
          d="M14 18H25L32 43H75C80 43 83 39 82 34L80 26H35L28 12H14V18Z"
          fill="#fffaf0"
          stroke="#b3262d"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M33 35H79"
          stroke="#bd954b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg
      className="silueta-svg"
      viewBox="0 0 96 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M35 19C29 13 28 7 31 4M31 12L24 10M32 8L37 5"
        stroke="#855e20"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M61 19C67 13 68 7 65 4M65 12L72 10M64 8L59 5"
        stroke="#855e20"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="29"
        cy="24"
        rx="6.5"
        ry="3.5"
        transform="rotate(-16 29 24)"
        fill="#f3e2c3"
        stroke="#bd954b"
        strokeWidth="1.8"
      />
      <ellipse
        cx="67"
        cy="24"
        rx="6.5"
        ry="3.5"
        transform="rotate(16 67 24)"
        fill="#f3e2c3"
        stroke="#bd954b"
        strokeWidth="1.8"
      />
      <path
        d="M34 25C34 15 41 12 48 12C55 12 62 15 62 25C63 37 57 49 48 53C39 49 33 37 34 25Z"
        fill="#d9a46b"
        stroke="#855e20"
        strokeWidth="2.2"
      />
      <ellipse cx="48" cy="40" rx="10" ry="7.5" fill="#fffaf0" />
      <path
        d="M36 51C42 56 54 56 60 51"
        stroke="#b3262d"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="42.5" cy="28" r="2" fill="#3c281a" />
      <circle cx="53.5" cy="28" r="2" fill="#3c281a" />
      <circle cx="48" cy="35" r="3.6" fill="#c82d35" />
    </svg>
  )
}

function elegir(lista, actual) {
  if (!lista || lista.length === 0) return null
  if (lista.length === 1) return lista[0]
  let opcion
  do {
    opcion = lista[Math.floor(Math.random() * lista.length)]
  } while (opcion === actual)
  return opcion
}

function sonarCascabel() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return Promise.resolve(false)

  return new Promise((resolve) => {
    try {
      const ctx = new AudioCtx()

      const reproducir = () => {
        const ahora = ctx.currentTime
        const golpes = [
          { inicio: 0, duracion: 0.16, freqs: [2349.32, 3135.96, 4186.01] },
          { inicio: 0.085, duracion: 0.2, freqs: [2637.02, 3520.0, 4698.63] },
        ]

        golpes.forEach(({ inicio, duracion, freqs }) => {
          freqs.forEach((frecuencia, idx) => {
            const osc = ctx.createOscillator()
            const ganancia = ctx.createGain()

            osc.type = idx === 0 ? 'triangle' : 'sine'
            osc.frequency.setValueAtTime(frecuencia, ahora + inicio)
            osc.frequency.exponentialRampToValueAtTime(
              frecuencia * 0.96,
              ahora + inicio + duracion
            )

            const pico = idx === 0 ? 0.11 : 0.055
            ganancia.gain.setValueAtTime(0.0001, ahora + inicio)
            ganancia.gain.exponentialRampToValueAtTime(pico, ahora + inicio + 0.012)
            ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + inicio + duracion)

            osc.connect(ganancia)
            ganancia.connect(ctx.destination)

            osc.start(ahora + inicio)
            osc.stop(ahora + inicio + duracion + 0.02)
          })
        })

        setTimeout(() => {
          ctx.close().catch(() => {})
        }, 500)
        resolve(true)
      }

      if (ctx.state === 'suspended') {
        ctx
          .resume()
          .then(() => {
            if (ctx.state === 'running') {
              reproducir()
            } else {
              ctx.close().catch(() => {})
              resolve(false)
            }
          })
          .catch(() => {
            ctx.close().catch(() => {})
            resolve(false)
          })
      } else {
        reproducir()
      }
    } catch {
      resolve(false)
    }
  })
}

let turno = 0
function leerEnVoz(texto, alIniciar, alTerminar) {
  if (!('speechSynthesis' in window)) return false
  const miTurno = ++turno
  window.speechSynthesis.cancel()

  const pistasVozMasculina = [
    /male/i,
    /hombre/i,
    /raul|raúl|pablo|jorge|carlos|diego|alonso|mateo|sebastian|sebastián|enrique|antonio/i,
  ]

  const hablarAhora = () => {
    if (miTurno !== turno) return
    const voz = new SpeechSynthesisUtterance(texto)
    const voces = window.speechSynthesis.getVoices() || []
    const espanol = voces.filter((v) => v.lang.toLowerCase().startsWith('es'))

    const vozMasculinaEs = espanol.find((v) =>
      pistasVozMasculina.some((patron) => patron.test(v.name))
    )

    voz.voice =
      vozMasculinaEs ||
      espanol.find((v) => /es[-_](mx|419|cr|us)/i.test(v.lang)) ||
      espanol[0] ||
      null
    voz.lang = voz.voice ? voz.voice.lang : 'es-MX'
    voz.pitch = 0.72
    voz.rate = 0.9

    voz.onstart = () => miTurno === turno && alIniciar()
    voz.onend = () => miTurno === turno && alTerminar()
    voz.onerror = () => miTurno === turno && alTerminar()

    window.speechSynthesis.speak(voz)
  }

  const vocesActuales = window.speechSynthesis.getVoices()
  if (vocesActuales && vocesActuales.length > 0) {
    hablarAhora()
  } else {
    let yaHablo = false
    const dispararUnaVez = () => {
      if (yaHablo) return
      yaHablo = true
      window.speechSynthesis.onvoiceschanged = null
      hablarAhora()
    }
    window.speechSynthesis.onvoiceschanged = dispararUnaVez
    setTimeout(dispararUnaVez, 250)
  }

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
  const [mostrarFotos, setMostrarFotos] = useState(false)
  const [mostrarTravesurasMickey, setMostrarTravesurasMickey] = useState(false)
  const [fotosSubidas, setFotosSubidas] = useState(() => {
    try {
      const guardadas = localStorage.getItem(CLAVE_FOTOS_MICKEY)
      const parsed = guardadas ? JSON.parse(guardadas) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })
  const [juegoActivo, setJuegoActivo] = useState(null)
  const [numeroSecreto, setNumeroSecreto] = useState(3)
  const [resultadoJuego, setResultadoJuego] = useState('')

  useEffect(() => {
    window.speechSynthesis?.getVoices()
    let yaSono = false

    const limpiarEventos = () => {
      window.removeEventListener('pointerdown', alPrimerToque)
      window.removeEventListener('touchstart', alPrimerToque)
    }

    const alPrimerToque = () => {
      if (yaSono) return
      yaSono = true
      limpiarEventos()
      sonarCascabel()
    }

    sonarCascabel().then((sono) => {
      if (sono) {
        yaSono = true
        limpiarEventos()
      }
    })

    window.addEventListener('pointerdown', alPrimerToque, { passive: true })
    window.addEventListener('touchstart', alPrimerToque, { passive: true })

    return () => {
      limpiarEventos()
      window.speechSynthesis?.cancel()
    }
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

  function manejarSubirFotos(e) {
    const archivos = Array.from(e.target.files || [])
    if (archivos.length === 0) return

    const promesas = archivos.map(
      (archivo, idx) =>
        new Promise((resolve) => {
          const lector = new FileReader()
          lector.onload = () => {
            resolve({
              id: `subida-${Date.now()}-${idx}`,
              src: typeof lector.result === 'string' ? lector.result : '',
              titulo: archivo.name.replace(/\.[^/.]+$/, '') || `Foto ${idx + 1}`,
              pie: '¡Ho, ho, ho! Qué bonita travesura navideña agregaste.',
            })
          }
          lector.onerror = () => resolve(null)
          lector.readAsDataURL(archivo)
        })
    )

    Promise.all(promesas).then((resultados) => {
      const validas = resultados.filter((f) => f && f.src)
      if (validas.length === 0) return

      setFotosSubidas((prev) => {
        const actualizadas = [...validas, ...prev]
        try {
          localStorage.setItem(CLAVE_FOTOS_MICKEY, JSON.stringify(actualizadas))
        } catch {
          hablarTexto(
            '¡Ho, ho, ho! La foto se mostró aquí, pero pesa mucho para guardarse al recargar.'
          )
        }
        return actualizadas
      })

      hablarTexto('¡Ho, ho, ho! Qué linda foto nueva apareció en Travesuras de Mickey.')
    })

    e.target.value = ''
  }

  function decir(tipo) {
    if (tipo === 'fotos') {
      setJuegoActivo(null)
      setResultadoJuego('')
      setMostrarTravesurasMickey(false)
      setMostrarFotos(true)
      hablarTexto(
        '¡Ho, ho, ho! Estas son algunas fotos que tengo tuyas, Mateo, y de tu hermanita.'
      )
      return
    }

    if (tipo === 'travesuras-mickey') {
      setJuegoActivo(null)
      setResultadoJuego('')
      setMostrarFotos(false)
      setMostrarTravesurasMickey(true)
      hablarTexto(
        '¡Ho, ho, ho! Bienvenido a Travesuras de Mickey. Aquí puedes subir tus fotos traviesas.'
      )
      return
    }

    setMostrarFotos(false)
    setMostrarTravesurasMickey(false)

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

        {mostrarFotos && (
          <section className="zona-fotos" aria-label="Fotos de Mateo y su hermanita">
            <div className="galeria-fotos">
              {FOTOS_NAVIDAD.map((foto) => (
                <figure key={foto.id} className="tarjeta-foto">
                  <img src={foto.src} alt={foto.titulo} loading="lazy" />
                  <figcaption>
                    <strong>{foto.titulo}</strong>
                    <span>{foto.pie}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {mostrarTravesurasMickey && (
          <section className="zona-fotos" aria-label="Travesuras de Mickey">
            <div className="titulo-seccion-extra">
              <h3>Travesuras de Mickey</h3>
            </div>

            <div className="barra-subir-foto">
              <label className="boton-pildora subir-label">
                subir foto traviesa
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={manejarSubirFotos}
                  hidden
                />
              </label>
            </div>

            <div className="galeria-fotos">
              {[...fotosSubidas, ...FOTOS_TRAVESURAS_MICKEY].map((foto) => (
                <figure key={foto.id} className="tarjeta-foto">
                  <img src={foto.src} alt={foto.titulo} loading="lazy" />
                  <figcaption>
                    <strong>{foto.titulo}</strong>
                    <span>{foto.pie}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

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

        {juegoActivo === 'memoria' && (
          <div className="zona-juego">
            <MemoriaMickeyNavidad
              onCompletar={(intentos) =>
                hablarTexto(`¡Ho, ho, ho! ¡Excelente memoria! Encontraste todas las parejas en ${intentos} intentos.`)
              }
            />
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
          <div className="botones-navidad">
            {BOTONES.map((b) => (
              <button
                key={b.tipo}
                type="button"
                className={`boton-navidad es-${b.forma}`}
                onClick={() => decir(b.tipo)}
              >
                <FormaBotonNavidad forma={b.forma} />
                <span className="texto-boton">{b.etiqueta}</span>
              </button>
            ))}
          </div>
        )}
      </main>

      <footer>

        <div className="linea-dorada" />
        <p>SANTA CLAUS · DESDE EL POLO NORTE</p>
        <span>Paz · Alegría · Navidad</span>
        <p className="firma-autor">Contruida por Jorge UM</p>
      </footer>
    </div>
  )
}

export default App