import { Billboard, Html, Line, Text } from '@react-three/drei'
import { useNavigate } from 'react-router-dom'
import type { Area, AreaId } from '../../../types'
import { ORDEN_PISOS, SLAB_H, edificioTopY, pisosDimensiones, pisosLayout } from '../pisosConfig'
import { Piso3D } from './Piso3D'
import { Skyline } from './Skyline'

interface Escena3DProps {
  areas: Area[]
  pisosVisitados: AreaId[]
  pisoSeleccionado: AreaId | null
  onSeleccionarPiso: (id: AreaId) => void
  onHoverPiso: (id: AreaId | null) => void
}

function RedHolografica({ baseY }: { baseY: number }) {
  const conexiones = [
    [[-7, baseY + 2.2, -4], [-5.7, baseY + 3.1, -3.2], [-3.9, baseY + 2.5, -4.1], [-2.4, baseY + 3.4, -3]],
    [[2.2, baseY + 3.4, -2.6], [3.8, baseY + 2.1, -3.8], [5.1, baseY + 3.1, -2.4], [7.1, baseY + 2.7, -3.6]],
    [[-6.6, baseY + 1.2, 3.6], [-4.7, baseY + 2, 4.7], [-2.8, baseY + 1.5, 3.7]],
  ] as [number, number, number][][]
  const nodos = conexiones.flatMap((line) => line)
  return <group>
    {conexiones.map((puntos, i) => <Line key={i} points={puntos} color="#159AD6" transparent opacity={.48} lineWidth={.65} />)}
    {nodos.map(([x, y, z], i) => <group key={`${x}-${y}-${z}`} position={[x, y, z]}><mesh><sphereGeometry args={[.055, 10, 10]} /><meshBasicMaterial color="#5EEAD4" /></mesh>{i % 3 === 0 && <pointLight color="#22D3EE" intensity={.55} distance={1.5} />}</group>)}
  </group>
}

function Escalinata({ baseY }: { baseY: number }) {
  return <group position={[0, baseY - .28, 3.8]}>{[0, 1, 2, 3].map((step) => <mesh key={step} position={[0, step * .08, step * .28]}><boxGeometry args={[1.4 - step * .12, .09, .32]} /><meshStandardMaterial color="#0A4265" emissive="#138FC7" emissiveIntensity={.35} metalness={.65} roughness={.25} /></mesh>)}</group>
}

function AccesosYAlertas({ baseY }: { baseY: number }) {
  const alertas: [number, number, number][] = [[-2.45, baseY + .28, 2.35], [2.45, baseY + .3, 2.35], [2.28, baseY + 2.25, 2.15]]
  return <group>
    <group position={[0, baseY + .55, 2.34]}>
      <mesh><boxGeometry args={[.92, .88, .05]} /><meshStandardMaterial color="#073a5b" emissive="#22D3EE" emissiveIntensity={.72} metalness={.75} roughness={.17} /></mesh>
      <mesh position={[0, .02, .035]}><boxGeometry args={[.04, .78, .018]} /><meshBasicMaterial color="#9BF5FF" /></mesh>
      <pointLight color="#22D3EE" intensity={.7} distance={2.5} />
    </group>
    {alertas.map(([x, y, z], index) => <group key={index} position={[x, y, z]} rotation={[0, Math.PI, 0]}><mesh rotation={[0, 0, Math.PI]}><coneGeometry args={[.15, .28, 3]} /><meshBasicMaterial color="#FFC38A" wireframe /></mesh><pointLight color="#FF9B4D" intensity={.35} distance={1.4} /></group>)}
  </group>
}

export function Escena3D({ areas, pisosVisitados, pisoSeleccionado, onSeleccionarPiso, onHoverPiso }: Escena3DProps) {
  const navigate = useNavigate()
  const frontendDim = pisosDimensiones.frontend
  const frontendLayout = pisosLayout.frontend

  return (
    <group onPointerMissed={() => onHoverPiso(null)}>
      <hemisphereLight color="#9ed8ef" groundColor="#04111f" intensity={1.05} />
      <ambientLight color="#6E9EC2" intensity={0.5} />
      <directionalLight castShadow color="#F2F6F9" intensity={1.55} position={[8, 14, 10]} shadow-mapSize={[1024, 1024]} />
      <directionalLight color="#5EEAD4" intensity={0.55} position={[-10, 4, -8]} />
      <fog attach="fog" args={['#0B2942', 18, 42]} />

      <gridHelper
        args={[60, 40, '#7DD3E8', '#1A4A6B']}
        position={[0, pisosLayout.seguridad.bottom - 0.02, 0]}
      />
      <group position={[0, pisosLayout.seguridad.bottom - 0.42, 0]}>
        <mesh receiveShadow><boxGeometry args={[6.7, 0.22, 6.7]} /><meshStandardMaterial color="#062139" metalness={.55} roughness={.28} /></mesh>
        <mesh position={[0, .14, 0]}><boxGeometry args={[6.3, 0.05, 6.3]} /><meshStandardMaterial color="#0D78AD" emissive="#22D3EE" emissiveIntensity={.7} transparent opacity={.72} /></mesh>
        {[[3.1, 3.1], [-3.1, 3.1], [3.1, -3.1], [-3.1, -3.1]].map(([x, z]) => <group key={`${x}-${z}`} position={[x, .22, z]}><mesh><sphereGeometry args={[.07, 12, 12]} /><meshBasicMaterial color="#5EEAD4" /></mesh><pointLight color="#22D3EE" intensity={.8} distance={2} /></group>)}
      </group>
      <Escalinata baseY={pisosLayout.seguridad.bottom} />
      <AccesosYAlertas baseY={pisosLayout.seguridad.bottom} />
      <mesh receiveShadow position={[0, pisosLayout.seguridad.bottom + 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial color="#0B2942" transparent opacity={0.55} />
      </mesh>

      {areas.map((area) => (
        <Piso3D
          key={area.id}
          areaId={area.id}
          dimensiones={pisosDimensiones[area.id]}
          layout={pisosLayout[area.id]}
          visitado={pisosVisitados.includes(area.id)}
          seleccionado={pisoSeleccionado === area.id}
          delaySegundos={ORDEN_PISOS.indexOf(area.id) * 0.18}
          onSeleccionar={onSeleccionarPiso}
          onHover={onHoverPiso}
        />
      ))}

      {ORDEN_PISOS.slice(0, -1).map((id, i) => {
        const siguiente = ORDEN_PISOS[i + 1]
        const w = Math.max(pisosDimensiones[id].width, pisosDimensiones[siguiente].width) + 0.3
        return (
          <mesh key={id} position={[0, pisosLayout[id].top + SLAB_H / 2, 0]}>
            <boxGeometry args={[w, SLAB_H, w]} />
            <meshStandardMaterial color="#083959" emissive="#158FC7" emissiveIntensity={.42} metalness={.7} roughness={.24} />
          </mesh>
        )
      })}

      <Billboard position={[0, edificioTopY + 1.0, 0]}>
        <Text position={[0, 0.3, 0]} fontSize={0.5} color="#F2F6F9" anchorX="center" anchorY="bottom" letterSpacing={0.02}>
          STARTUP
        </Text>
        <Text position={[0, -0.25, 0]} fontSize={0.5} color="#5EEAD4" anchorX="center" anchorY="top" letterSpacing={0.02}>
          HQ
        </Text>
      </Billboard>

      <mesh position={[1.1, edificioTopY + 0.55, -1.1]}>
        <cylinderGeometry args={[0.02, 0.02, 1.1, 6]} />
        <meshStandardMaterial color="#7DD3E8" emissive="#5EEAD4" emissiveIntensity={0.4} />
      </mesh>

      <Skyline baseY={pisosLayout.seguridad.bottom} />
      <RedHolografica baseY={pisosLayout.seguridad.bottom} />

      {!pisoSeleccionado && (
        <Html position={[frontendDim.width / 2 + 0.35, frontendLayout.center, 0.6]} transform occlude="blending" distanceFactor={6}>
          <button onClick={() => navigate('/simulador/diagnostico')} className="w-[220px] cursor-pointer border border-[var(--line)] bg-[rgba(9,36,58,0.92)] px-4 py-3 text-left font-mono text-[11px] uppercase tracking-wide text-[var(--line)] backdrop-blur transition hover:bg-[rgba(125,211,232,0.14)] max-md:hidden">
            <span className="block text-[13px] normal-case text-[var(--white)]">¿Qué necesita tu app?</span>
            <span className="mt-1 block text-[var(--amber)]">Responde 5 preguntas →</span>
          </button>
        </Html>
      )}
    </group>
  )
}
