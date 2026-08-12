import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { validarConexiones } from '../../lib/grafo'
import { useSimuladorStore } from '../../store/useSimuladorStore'
import type { AreaId, Conexion, ResultadoValidacionConexiones } from '../../types'

const nodoInfo: Record<AreaId, { nombre: string; subtitulo: string; x: number; y: number }> = {
  seguridad: { nombre: 'Seguridad', subtitulo: 'protege todas las piezas y sus accesos', x: 13, y: 50 },
  dominio: { nombre: 'Dominio y DNS', subtitulo: 'hacen que tu dirección lleve a la app', x: 37, y: 24 },
  frontend: { nombre: 'Frontend', subtitulo: 'la parte que ven y usan las personas', x: 62, y: 45 },
  backend: { nombre: 'Backend y base de datos', subtitulo: 'guarda datos y ejecuta acciones privadas', x: 80, y: 25 },
  ia: { nombre: 'IA / LLM', subtitulo: 'procesa texto o contenido para tu producto', x: 83, y: 72 },
}

const clave = (conexion: Conexion) => [conexion.origen, conexion.destino].sort().join(':')
const nombreNodo = (id: AreaId) => nodoInfo[id].nombre

export function ServidoresPaso() {
  const perfil = useSimuladorStore((estado) => estado.perfil)
  const conexiones = useSimuladorStore((estado) => estado.conexiones)
  const agregarConexion = useSimuladorStore((estado) => estado.agregarConexion)
  const eliminarConexion = useSimuladorStore((estado) => estado.eliminarConexion)
  const marcarConexionesVerificadas = useSimuladorStore((estado) => estado.marcarConexionesVerificadas)
  const [origen, setOrigen] = useState<AreaId | null>(null)
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null)
  const [destinoEnfocado, setDestinoEnfocado] = useState<AreaId | null>(null)
  const [resultado, setResultado] = useState<ResultadoValidacionConexiones | null>(null)
  const [modoEliminar, setModoEliminar] = useState(false)
  const sala = useRef<HTMLDivElement>(null)
  const activos = useMemo<AreaId[]>(() => ['seguridad', 'dominio', 'frontend', ...(perfil?.necesitaBackend ? ['backend' as const] : []), ...(perfil?.necesitaIA ? ['ia' as const] : [])], [perfil])

  useEffect(() => {
    function mover(evento: PointerEvent) {
      if (!origen || !sala.current) return
      const marco = sala.current.getBoundingClientRect()
      const x = ((evento.clientX - marco.left) / marco.width) * 100
      const y = ((evento.clientY - marco.top) / marco.height) * 100
      setCursor({ x, y })
      const cercano = activos.find((id) => id !== origen && Math.hypot(nodoInfo[id].x - x, nodoInfo[id].y - y) < 13)
      setDestinoEnfocado(cercano ?? null)
    }
    function soltar() {
      if (origen && destinoEnfocado) agregarConexion({ origen, destino: destinoEnfocado })
      setOrigen(null); setCursor(null); setDestinoEnfocado(null)
    }
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', soltar)
    return () => { window.removeEventListener('pointermove', mover); window.removeEventListener('pointerup', soltar) }
  }, [activos, agregarConexion, destinoEnfocado, origen])

  if (!perfil) return <Navigate replace to="/simulador/diagnostico" />
  const resultadoPorConexion = new Map<string, 'correcta' | 'sobrante'>([
    ...(resultado?.correctas ?? []).map((item): [string, 'correcta'] => [clave(item), 'correcta']),
    ...(resultado?.sobrantes ?? []).map((item): [string, 'sobrante'] => [clave(item), 'sobrante']),
  ])

  const configuracionCorrecta = resultado !== null && resultado.faltantes.length === 0 && resultado.sobrantes.length === 0

  function verificarConexiones() {
    const nuevoResultado = validarConexiones(conexiones, perfil!)
    setResultado(nuevoResultado)
    marcarConexionesVerificadas(nuevoResultado.faltantes.length === 0 && nuevoResultado.sobrantes.length === 0)
  }

  function borrarConexion(conexion: Conexion) {
    eliminarConexion(conexion)
    setResultado(null)
  }

  return <main className="server-page"><nav className="simulator-nav" aria-label="Navegación del simulador"><Link to="/">← Inicio</Link><Link to="/simulador/diagnostico">Paso 1: Diagnóstico de requisitos</Link></nav><header className="server-header"><div><p className="eyebrow">Arquitectura técnica · Paso 2</p><h1>Conexiones entre servicios</h1></div><p>{modoEliminar ? 'Modo eliminar activo: selecciona un cable o una conexión de la lista para quitarla.' : 'Conecta los servicios que necesita tu app. Arrastra desde una tarjeta hasta otra; el cable se conectará al acercarte.'}</p></header>
    <section className={`server-room ${modoEliminar ? 'delete-mode' : ''}`} ref={sala} aria-label="Sala de servidores: conecta los nodos arrastrando desde sus puertos">
      <div className="room-grid" />
      <svg className="cables" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
        {conexiones.map((conexion) => { const inicio = nodoInfo[conexion.origen]; const final = nodoInfo[conexion.destino]; const estado = resultadoPorConexion.get(clave(conexion)); return <line className={`cable ${estado ?? ''} ${modoEliminar ? 'deletable' : ''}`} key={clave(conexion)} x1={inicio.x} y1={inicio.y} x2={final.x} y2={final.y} onClick={() => modoEliminar && borrarConexion(conexion)} /> })}
        {origen && cursor ? <line className="cable pending" x1={nodoInfo[origen].x} y1={nodoInfo[origen].y} x2={cursor.x} y2={cursor.y} /> : null}
      </svg>
      {activos.map((id) => <article className={`server-node ${origen === id ? 'connecting' : ''} ${destinoEnfocado === id ? 'snap-target' : ''}`} key={id} style={{ left: `${nodoInfo[id].x}%`, top: `${nodoInfo[id].y}%` }}>
        <button className="node-port" aria-label={`Conectar desde ${nodoInfo[id].nombre}`} disabled={modoEliminar} onPointerDown={(evento) => { evento.preventDefault(); setResultado(null); setOrigen(id); setCursor({ x: nodoInfo[id].x, y: nodoInfo[id].y }) }} />
        <strong>{nodoInfo[id].nombre}</strong><span>{nodoInfo[id].subtitulo}</span>
      </article>)}
    </section>
    <section className="server-actions"><div><button className="primary-button" onClick={verificarConexiones}>Revisar mi configuración</button><button className={`secondary-button ${modoEliminar ? 'selected' : ''}`} disabled={conexiones.length === 0} onClick={() => { setModoEliminar((activo) => !activo); setOrigen(null); setCursor(null); setDestinoEnfocado(null) }}>{modoEliminar ? 'Terminar de borrar' : '⌫ Borrar conexión'}</button>{configuracionCorrecta ? <Link className="secondary-button" to="/simulador/costos">Ver mi costo estimado →</Link> : null}</div>
      <p>{conexiones.length === 0 ? 'Conecta los servicios que aparecen para continuar.' : `${conexiones.length} conexión${conexiones.length === 1 ? '' : 'es'} lista${conexiones.length === 1 ? '' : 's'}.`}</p>
    </section>
    {conexiones.length > 0 ? <section className="connection-list" aria-label="Conexiones creadas"><p>Conexiones creadas</p>{conexiones.map((conexion) => <button key={clave(conexion)} onClick={() => borrarConexion(conexion)}><span>{nombreNodo(conexion.origen)} <b>↔</b> {nombreNodo(conexion.destino)}</span><i aria-hidden="true">×</i><span className="sr-only">Eliminar conexión</span></button>)}</section> : null}
    {resultado ? <section className="validation" aria-live="polite">
      {resultado.correctas.length > 0 ? <div className="validation-group correct"><h2>Correctas</h2>{resultado.correctas.map((item) => <p key={clave(item)}>✓ {item.explicacion}</p>)}</div> : null}
      {resultado.faltantes.length > 0 ? <div className="validation-group missing"><h2>Faltan conexiones</h2>{resultado.faltantes.map((item) => <p key={clave(item)}>• {nombreNodo(item.origen)} ↔ {nombreNodo(item.destino)}: {item.explicacion}</p>)}</div> : null}
      {resultado.sobrantes.length > 0 ? <div className="validation-group wrong"><h2>Revisa estas conexiones</h2>{resultado.sobrantes.map((item) => <p key={clave(item)}>• {nombreNodo(item.origen)} ↔ {nombreNodo(item.destino)}: {item.explicacion}</p>)}</div> : null}
      {configuracionCorrecta ? <p className="all-clear">¡Listo! Tu configuración coincide con lo que necesitas. Ya puedes ver tu costo estimado.</p> : null}
    </section> : null}
  </main>
}
