import { useEffect, useState, type CSSProperties } from 'react'
import type { Area, AreaId } from '../../../types'

interface MissionDeckProps {
  area: Area
  onClose: () => void
  onFinish: () => void
}

type Step = 'decision' | 'idea' | 'kit'

const META: Record<AreaId, { icon: string; risk: string; accent: string }> = {
  seguridad: { icon: '◈', risk: 'Una sola clave pública puede abrir toda la operación.', accent: '#5EEAD4' },
  dominio: { icon: '◎', risk: 'Sin renovación, tu dirección deja de funcionar.', accent: '#7DD3E8' },
  frontend: { icon: '▣', risk: 'Una página lenta puede hacer que las personas se vayan antes de entender tu propuesta.', accent: '#8DD7FF' },
  backend: { icon: '▤', risk: 'Datos sin límites ni alertas pueden convertirse en una factura sorpresa.', accent: '#B7A7FF' },
  ia: { icon: '✦', risk: 'Sin límites de uso, una función repetida puede gastar tu presupuesto.', accent: '#FFC38A' },
}

const STEPS: { id: Step; label: string }[] = [
  { id: 'decision', label: '¿La necesitas?' },
  { id: 'idea', label: 'Qué resuelve' },
  { id: 'kit', label: 'Qué hacer primero' },
]

export function MissionDeck({ area, onClose, onFinish }: MissionDeckProps) {
  const [step, setStep] = useState<Step>('decision')
  const meta = META[area.id]

  useEffect(() => { setStep('decision') }, [area.id])

  return (
    <section className="mission-deck" style={{ '--mission-accent': meta.accent } as CSSProperties}>
      <header className="mission-head">
        <button aria-label="Cerrar detalle" onClick={onClose} className="mission-close">×</button>
        <div className="mission-icon">{meta.icon}</div>
        <div><p className="mission-kicker">{area.ubicacion}</p><h2>{area.nombre}</h2></div>
      </header>
      <div className="mission-steps">{STEPS.map((item) => <button key={item.id} onClick={() => setStep(item.id)} className={step === item.id ? 'active' : ''}>{item.label}</button>)}</div>
      <div className="mission-content">
        {step === 'decision' && <><p className="mission-label">TOMA ESTA DECISIÓN</p><div className="decision-card yes"><b>SÍ, LA NECESITAS CUANDO…</b><span>{area.cuandoSi}</span></div><div className="decision-card no"><b>PUEDES ESPERAR CUANDO…</b><span>{area.cuandoNo}</span></div><div className="risk-card"><b>EVITA ESTO</b>{meta.risk}</div></>}
        {step === 'idea' && <><p className="mission-label">EL PROBLEMA QUE RESUELVE</p><p className="mission-analogy">{area.analogia}</p><p className="mission-body">{area.resumen}</p></>}
        {step === 'kit' && <><p className="mission-label">TRES ACCIONES PARA EMPEZAR</p><ul className="mission-kit">{area.necesitas.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, '0')}</b><span>{item}</span></li>)}</ul><p className="mission-label">HERRAMIENTAS QUE EXISTEN</p><ul className="tool-list">{area.herramientas.map((herramienta) => <li key={herramienta.nombre}><strong>{herramienta.nombre}</strong><span>Úsala si: {herramienta.cuandoConviene}</span><small>Considera: {herramienta.limitante}</small></li>)}</ul><button onClick={onFinish} className="mission-primary">Ver otra pieza <span>→</span></button></>}
      </div>
    </section>
  )
}
