import { Link, Navigate } from 'react-router-dom'
import { useSimuladorStore } from '../../store/useSimuladorStore'
import { descargarReporteCostosPdf } from '../../lib/reporteCostosPdf'
import type { AreaId, EscalaUsuarios } from '../../types'

interface RangoCosto { minimo: number; maximo: number; nota: string }

const costosPorEscala: Record<Exclude<AreaId, 'seguridad'>, Record<EscalaUsuarios, RangoCosto>> = {
  dominio: {
    'menos-de-100': { minimo: 13, maximo: 30, nota: 'Prorrateo mensual de $150–350 MXN al año.' },
    '100-a-1000': { minimo: 13, maximo: 30, nota: 'Prorrateo mensual de $150–350 MXN al año.' },
    'mas-de-1000': { minimo: 13, maximo: 30, nota: 'Prorrateo mensual de $150–350 MXN al año.' },
  },
  frontend: {
    'menos-de-100': { minimo: 0, maximo: 0, nota: 'Una página sencilla puede empezar sin costo de publicación.' },
    '100-a-1000': { minimo: 0, maximo: 360, nota: 'Podrías mantenerte en un plan inicial; considera un plan de pago al crecer.' },
    'mas-de-1000': { minimo: 360, maximo: 720, nota: 'Rango de referencia para publicar tu app con margen de uso.' },
  },
  backend: {
    'menos-de-100': { minimo: 0, maximo: 90, nota: 'Puedes empezar en un plan inicial o con un uso básico.' },
    '100-a-1000': { minimo: 90, maximo: 450, nota: 'Incluye el posible salto de la parte privada o los datos a un plan de pago.' },
    'mas-de-1000': { minimo: 450, maximo: 900, nota: 'Considera capacidad, backups y uso real de datos.' },
  },
  ia: {
    'menos-de-100': { minimo: 50, maximo: 150, nota: 'Bolsa inicial de llamadas, con límites de gasto configurados.' },
    '100-a-1000': { minimo: 150, maximo: 600, nota: 'Depende de cuántas llamadas haga cada usuario y del modelo.' },
    'mas-de-1000': { minimo: 600, maximo: 1800, nota: 'Rango de referencia: mide uso real antes de comprometer un plan.' },
  },
}

const nombrePieza: Record<AreaId, string> = { seguridad: 'Seguridad', dominio: 'Dominio y DNS', frontend: 'Frontend / hosting', backend: 'Backend y base de datos', ia: 'IA / LLM' }
const moneda = (cantidad: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(cantidad)

function primerLimite(activos: AreaId[]): { titulo: string; detalle: string } {
  if (activos.includes('ia')) return { titulo: 'IA / LLM', detalle: 'Cada uso de IA puede sumar costo. Configura un presupuesto máximo y revisa cuántas veces la usa cada persona.' }
  if (activos.includes('backend')) return { titulo: 'Backend y base de datos', detalle: 'Revisa qué límite puede afectarte primero: espacio, uso, pausas o costo. Activa avisos antes de lanzar.' }
  return { titulo: 'Dominio y hosting', detalle: 'Con una página pequeña, tu dirección y el lugar donde publicas la app pueden mantenerse en su rango inicial durante el primer mes.' }
}

export function CostosPaso() {
  const perfil = useSimuladorStore((estado) => estado.perfil)
  const conexionesVerificadas = useSimuladorStore((estado) => estado.conexionesVerificadas)
  if (!perfil || !conexionesVerificadas) return <Navigate replace to="/simulador/servidores" />

  const activos: AreaId[] = ['seguridad', 'dominio', 'frontend', ...(perfil.necesitaBackend ? ['backend' as const] : []), ...(perfil.necesitaIA ? ['ia' as const] : [])]
  const piezasConCosto = activos.filter((id): id is Exclude<AreaId, 'seguridad'> => id !== 'seguridad')
  const desglose = piezasConCosto.map((id) => ({ id, ...costosPorEscala[id][perfil.escalaUsuarios] }))
  const total = desglose.reduce((acumulado, pieza) => ({ minimo: acumulado.minimo + pieza.minimo, maximo: acumulado.maximo + pieza.maximo }), { minimo: 0, maximo: 0 })
  const limite = primerLimite(activos)
  const escala: Record<EscalaUsuarios, string> = { 'menos-de-100': 'Menos de 100 personas', '100-a-1000': '100 a 1,000 personas', 'mas-de-1000': 'Más de 1,000 personas' }

  return <main className="cost-page"><section className="cost-hero"><p className="eyebrow">Costos operativos · Paso 3</p><h1>Costo operativo estimado</h1>
    <p className="cost-total">{moneda(total.minimo)}–{moneda(total.maximo)} <span>MXN/mes aprox.</span></p>
    <p className="cost-disclaimer">Estimación didáctica para tu primer mes, sin IVA. Se basa en tus respuestas, no en un precio garantizado. Revisa los precios del proveedor antes de contratar.</p>
    <p className="cost-updated">Supuestos de referencia: agosto de 2026.</p>
  </section>
  <section className="cost-grid"><div className="cost-panel"><h2>Desglose por servicio</h2>
    {desglose.length > 0 ? <ul className="cost-list">{desglose.map((pieza) => <li key={pieza.id}><div><strong>{nombrePieza[pieza.id]}</strong><p>{pieza.nota}</p></div><b>{moneda(pieza.minimo)}–{moneda(pieza.maximo)}</b></li>)}</ul> : <p className="empty-cost">Aún no hay suficientes datos para calcular una estimación.</p>}
  </div><aside className="limit-card"><p className="eyebrow">Primer límite que debes vigilar</p><h2>{limite.titulo}</h2><p>{limite.detalle}</p></aside></section>
  <section className="next-steps"><p className="eyebrow">Siguiente acción técnica</p><h2>Haz solo esto primero</h2><ol><li>Publica una versión que alguien pueda abrir con un enlace.</li><li>{perfil.necesitaBackend ? 'Define qué datos guardarás y dónde se almacenarán.' : 'Valida con personas reales si entienden y necesitan tu propuesta.'}</li><li>{perfil.necesitaIA ? 'Configura un límite de gasto para la función de IA.' : 'Anota qué señal te dirá cuándo necesitas añadir una parte privada.'}</li></ol></section>
  <footer className="cost-footer"><Link className="secondary-button" to="/simulador/servidores">← Ajustar conexiones</Link><div className="cost-footer-actions"><button className="secondary-button" onClick={() => descargarReporteCostosPdf({ totalMinimo: total.minimo, totalMaximo: total.maximo, partidas: desglose.map((pieza) => ({ nombre: nombrePieza[pieza.id], minimo: pieza.minimo, maximo: pieza.maximo, nota: pieza.nota })), limite, escala: escala[perfil.escalaUsuarios] })}>↓ Descargar reporte PDF</button><Link className="primary-button" to="/">Volver a Startup HQ</Link></div></footer>
  </main>
}
