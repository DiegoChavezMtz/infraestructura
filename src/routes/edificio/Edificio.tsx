import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { areas } from '../../data/areas'
import type { AreaId } from '../../types'
import { useSimuladorStore } from '../../store/useSimuladorStore'
import { edificioCenterY, pisosLayout } from './pisosConfig'
import { Escena3D } from './components/Escena3D'
import { CamaraRig, type FocoCamara } from './components/CamaraRig'
import { NavLateral } from './components/NavLateral'
import { MissionDeck } from './components/MissionDeck'
import { HUD } from './components/HUD'

// Deja margen alrededor de la azotea y el sótano en pantallas 16:9 y en proyector.
const FOCO_INICIAL: FocoCamara = { targetY: edificioCenterY, radio: 24 }

const THETA_INICIAL = 0.55
const PHI_INICIAL = 0.75
const RADIO_INICIAL = 24

function calcularPosicionInicial(): [number, number, number] {
  const x = RADIO_INICIAL * Math.sin(PHI_INICIAL) * Math.sin(THETA_INICIAL)
  const y = RADIO_INICIAL * Math.cos(PHI_INICIAL) + edificioCenterY
  const z = RADIO_INICIAL * Math.sin(PHI_INICIAL) * Math.cos(THETA_INICIAL)
  return [x, y, z]
}

export function Edificio() {
  const [seleccionado, setSeleccionado] = useState<AreaId | null>(null)
  const [hover, setHover] = useState<AreaId | null>(null)
  const pisosVisitados = useSimuladorStore((s) => s.pisosVisitados)
  const marcarPisoVisitado = useSimuladorStore((s) => s.marcarPisoVisitado)

  const posicionInicial = useMemo(calcularPosicionInicial, [])

  const areaSeleccionada = seleccionado ? areas.find((a) => a.id === seleccionado) ?? null : null

  const foco: FocoCamara = areaSeleccionada
    ? { targetY: pisosLayout[areaSeleccionada.id].center, radio: 16 }
    : FOCO_INICIAL

  function seleccionarPiso(id: AreaId) {
    setSeleccionado(id)
    marcarPisoVisitado(id)
  }

  function cerrarPanel() {
    setSeleccionado(null)
  }

  function resetVista() {
    setSeleccionado(null)
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[var(--bg-deep)]">
      <Canvas shadows dpr={[1, 1.75]} gl={{ alpha: true, antialias: true, toneMappingExposure: 1.25 }} camera={{ position: posicionInicial, fov: 42, near: 0.1, far: 100 }} className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
        <Escena3D
          areas={areas}
          pisosVisitados={pisosVisitados}
          pisoSeleccionado={seleccionado}
          onSeleccionarPiso={seleccionarPiso}
          onHoverPiso={setHover}
        />
        <CamaraRig foco={foco} />
      </Canvas>

      <HUD visitados={pisosVisitados.length} total={areas.length} panelAbierto={Boolean(areaSeleccionada)} onReset={resetVista} />

      <NavLateral areas={areas} activo={seleccionado ?? hover} visitados={pisosVisitados} onSeleccionar={seleccionarPiso} />

      {areaSeleccionada ? <MissionDeck area={areaSeleccionada} onClose={cerrarPanel} onFinish={cerrarPanel} /> : null}

      {!areaSeleccionada && <nav className="mobile-floor-nav">{areas.map((area) => <button key={area.id} onClick={() => seleccionarPiso(area.id)}><span>{area.nombre}</span><b>{pisosVisitados.includes(area.id) ? '✓' : '○'}</b></button>)}</nav>}

      {!seleccionado && (
        <p className="pointer-events-none absolute bottom-[70px] left-1/2 z-[3] -translate-x-1/2 text-center font-mono text-[11px] tracking-wide text-[var(--line)] opacity-75">
          Arrastra para ver el edificio · usa la rueda para acercarte · elige una pieza
        </p>
      )}
    </main>
  )
}
