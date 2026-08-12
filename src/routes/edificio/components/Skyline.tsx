const EDIFICIOS_CONTEXTO: Array<[number, number, number]> = [
  [-8, 1.4, -6],
  [-7, 2.2, 4],
  [8, 1.8, -5],
  [9.5, 3.0, 3],
  [-10, 1.1, -1],
  [7, 1.4, 7],
]

interface SkylineProps {
  baseY: number
}

export function Skyline({ baseY }: SkylineProps) {
  return (
    <>
      {EDIFICIOS_CONTEXTO.map(([x, h, z], i) => (
        <mesh key={i} position={[x, baseY + h * 1.1, z]}>
          <boxGeometry args={[2.2, h * 2.2, 2.2]} />
          <meshStandardMaterial color="#123048" transparent opacity={0.5} roughness={1} />
        </mesh>
      ))}
    </>
  )
}
