import type { Area, AreaId } from '../../../types'

interface NavLateralProps {
  areas: Area[]
  activo: AreaId | null
  visitados: AreaId[]
  onSeleccionar: (id: AreaId) => void
}

export function NavLateral({ areas, activo, visitados, onSeleccionar }: NavLateralProps) {
  return (
    <nav className="absolute left-6 top-1/2 z-[5] -translate-y-1/2 overflow-hidden rounded-sm border border-[var(--line-dim)] bg-[rgba(8,30,51,0.55)] backdrop-blur-md max-md:hidden">
      {areas.map((area) => {
        const esActivo = area.id === activo
        const visitado = visitados.includes(area.id)
        return (
          <button
            key={area.id}
            onClick={() => onSeleccionar(area.id)}
            className={`flex min-w-[196px] items-center gap-2.5 border-b border-[rgba(125,211,232,0.12)] py-3 pl-3.5 pr-4.5 text-left transition last:border-b-0 ${
              esActivo ? 'border-l-2 border-l-[var(--glow)] bg-[rgba(125,211,232,0.14)]' : 'border-l-2 border-l-transparent hover:bg-[rgba(125,211,232,0.08)]'
            }`}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{
                background: visitado ? 'var(--glow)' : 'rgba(125,211,232,0.25)',
                boxShadow: visitado ? '0 0 6px var(--glow)' : 'none',
              }}
            />
            <span>
              <span className="font-display block text-[13px] font-medium leading-tight text-[var(--white)]">{area.nombre}</span>
              <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-wide text-[var(--line)] opacity-70">
                {area.ubicacion}
              </span>
            </span>
          </button>
        )
      })}
    </nav>
  )
}
