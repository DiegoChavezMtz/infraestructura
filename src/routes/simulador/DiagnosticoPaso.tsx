import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSimuladorStore } from '../../store/useSimuladorStore'
import type { PerfilDiagnostico } from '../../types'

type Respuestas = Partial<Omit<PerfilDiagnostico, 'necesitaBackend'>>

const preguntas = [
  { id: 'tipoProyecto', titulo: '¿Qué quieres construir?', ayuda: 'Elige la opción que más se parece a la primera versión que quieres lanzar.', opciones: [
    ['landing-informativa', 'Una página para presentar mi negocio o idea'], ['web-app-con-cuentas', 'Una app web donde cada persona tiene cuenta'], ['app-con-ia', 'Una app cuya función principal usa IA'], ['app-movil', 'Una app para instalar en el celular'],
  ] },
  { id: 'necesitaLoginODatos', titulo: '¿Necesitas guardar información o que cada persona inicie sesión?', ayuda: 'Por ejemplo: perfiles, citas, pedidos, mensajes o avances de cada cliente.', opciones: [[true, 'Sí'], [false, 'No']] },
  { id: 'procesaPagos', titulo: '¿Tu app cobrará o procesará pagos?', ayuda: 'Incluye pagos con tarjeta, suscripciones o compras dentro de la app.', opciones: [[true, 'Sí'], [false, 'No']] },
  { id: 'necesitaIA', titulo: '¿La IA resolverá una tarea para tu cliente?', ayuda: 'Por ejemplo: resumir documentos, responder preguntas o generar una primera propuesta.', opciones: [[true, 'Sí'], [false, 'No']] },
  { id: 'escalaUsuarios', titulo: '¿Cuántas personas esperas que la usen el primer mes?', ayuda: 'Es una estimación; elige el rango que hoy te parezca más realista.', opciones: [
    ['menos-de-100', 'Menos de 100'], ['100-a-1000', 'Entre 100 y 1,000'], ['mas-de-1000', 'Más de 1,000'],
  ] },
] as const

export function DiagnosticoPaso() {
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState<Respuestas>({})
  const [terminado, setTerminado] = useState(false)
  const setPerfil = useSimuladorStore((estado) => estado.setPerfil)
  const pregunta = preguntas[paso]
  const respuestaActual = respuestas[pregunta.id as keyof Respuestas]

  function avanzar() {
    if (respuestaActual === undefined) return
    if (paso < preguntas.length - 1) { setPaso((actual) => actual + 1); return }
    const perfilBase = respuestas as Omit<PerfilDiagnostico, 'necesitaBackend'>
    const necesitaIA = perfilBase.necesitaIA || perfilBase.tipoProyecto === 'app-con-ia'
    const necesitaBackend = perfilBase.necesitaLoginODatos || perfilBase.procesaPagos || necesitaIA || perfilBase.tipoProyecto === 'web-app-con-cuentas'
    setPerfil({ ...perfilBase, necesitaIA, necesitaBackend })
    setTerminado(true)
  }

  if (terminado) {
    return <main className="simulator-shell"><section className="simulator-card transition-card">
      <p className="eyebrow">Tu guía está lista</p><h1>Ahora conectarás las piezas que tu app realmente necesita.</h1>
      <p>Solo verás las piezas relevantes para tus respuestas. No tienes que añadir tecnología “por si acaso”.</p>
      <Link className="primary-button" to="/simulador/servidores">Ver las piezas de mi app <span aria-hidden="true">→</span></Link>
    </section></main>
  }

  return <main className="simulator-shell"><section className="simulator-card">
    <nav className="simulator-nav simulator-nav--card" aria-label="Navegación del simulador"><Link to="/">← Inicio</Link></nav>
    <div className="step-header"><p className="eyebrow">Simulador · Paso 1</p><span>{paso + 1} / {preguntas.length}</span></div>
    <div className="step-bar"><i style={{ width: `${((paso + 1) / preguntas.length) * 100}%` }} /></div>
    <h1>{pregunta.titulo}</h1>
    {'ayuda' in pregunta ? <p className="question-help">{pregunta.ayuda}</p> : null}
    <div className="answer-list">
      {pregunta.opciones.map(([valor, etiqueta]) => {
        const clave = pregunta.id as keyof Respuestas
        const seleccionado = respuestas[clave] === valor
        return <button className={`answer ${seleccionado ? 'selected' : ''}`} key={String(valor)} onClick={() => setRespuestas((actual) => ({ ...actual, [clave]: valor } as Respuestas))}>
          <span>{etiqueta}</span><b aria-hidden="true">{seleccionado ? '✓' : ''}</b>
        </button>
      })}
    </div>
    <div className="step-actions">{paso > 0 ? <button className="secondary-button" onClick={() => setPaso((actual) => actual - 1)}>Anterior</button> : <span />}
      <button className="primary-button" disabled={respuestaActual === undefined} onClick={avanzar}>{paso === preguntas.length - 1 ? 'Ver lo que necesito' : 'Siguiente'} <span aria-hidden="true">→</span></button>
    </div>
  </section></main>
}
