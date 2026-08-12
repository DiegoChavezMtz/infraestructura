import type { AreaId } from '../../types'

export interface PisoDimensiones {
  width: number
  depth: number
  height: number
  color: string
}

export const ORDEN_PISOS: AreaId[] = ['seguridad', 'dominio', 'frontend', 'backend', 'ia']

export const pisosDimensiones: Record<AreaId, PisoDimensiones> = {
  seguridad: { width: 4.6, depth: 4.6, height: 1.6, color: '#0A2038' },
  dominio: { width: 4.2, depth: 4.2, height: 1.8, color: '#0F3555' },
  frontend: { width: 4.6, depth: 4.6, height: 2.4, color: '#134066' },
  backend: { width: 4.0, depth: 4.0, height: 2.4, color: '#184A78' },
  ia: { width: 3.0, depth: 3.0, height: 2.0, color: '#1D5488' },
}

export interface PisoLayout {
  bottom: number
  top: number
  center: number
}

const SLAB_HEIGHT = 0.15

function calcularLayout(): Record<AreaId, PisoLayout> {
  const layout = {} as Record<AreaId, PisoLayout>
  let cursorY = -pisosDimensiones.seguridad.height
  ORDEN_PISOS.forEach((id, i) => {
    const { height } = pisosDimensiones[id]
    const bottom = cursorY
    const top = bottom + height
    layout[id] = { bottom, top, center: (bottom + top) / 2 }
    cursorY = top + (i < ORDEN_PISOS.length - 1 ? SLAB_HEIGHT : 0)
  })
  return layout
}

export const SLAB_H = SLAB_HEIGHT
export const pisosLayout = calcularLayout()
export const edificioTopY = pisosLayout.ia.top
export const edificioCenterY = (pisosLayout.seguridad.bottom + edificioTopY) / 2
