import { useEffect, useRef, type ElementRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

export interface FocoCamara {
  targetY: number
  radio: number
}

interface CamaraRigProps {
  foco: FocoCamara
}

export function CamaraRig({ foco }: CamaraRigProps) {
  const controlsRef = useRef<ElementRef<typeof OrbitControls>>(null)
  const { camera } = useThree()
  const direccion = useRef(new THREE.Vector3())
  const animando = useRef(true)
  const encuadreInicialListo = useRef(false)

  useEffect(() => {
    animando.current = true
  }, [foco.targetY, foco.radio])

  useFrame(() => {
    const controls = controlsRef.current
    if (!controls) return

    // El Canvas monta los controles mirando al origen; corrígelo antes del
    // primer cuadro para que la cámara inicial ya encuadre el edificio entero.
    if (!encuadreInicialListo.current) {
      controls.target.set(0, foco.targetY, 0)
      controls.update()
      encuadreInicialListo.current = true
      animando.current = false
      return
    }

    if (!animando.current) return

    controls.target.y += (foco.targetY - controls.target.y) * 0.08

    direccion.current.copy(camera.position).sub(controls.target)
    const radioActual = direccion.current.length()
    const nuevoRadio = radioActual + (foco.radio - radioActual) * 0.08
    direccion.current.normalize().multiplyScalar(Math.max(0.001, nuevoRadio))
    camera.position.copy(controls.target).add(direccion.current)

    controls.update()

    const cercaDeY = Math.abs(foco.targetY - controls.target.y) < 0.02
    const cercaDeRadio = Math.abs(foco.radio - radioActual) < 0.05
    if (cercaDeY && cercaDeRadio) animando.current = false
  })

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={8}
      maxDistance={36}
      minPolarAngle={0.35}
      maxPolarAngle={1.45}
      enableDamping
      dampingFactor={0.08}
    />
  )
}
