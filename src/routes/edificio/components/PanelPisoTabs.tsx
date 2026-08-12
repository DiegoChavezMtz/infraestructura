import { useState } from 'react'
import type { Area } from '../../../types'

interface PanelPisoTabsProps {
  area: Area
  onCerrar: () => void
}

type TabId = 'resumen' | 'necesitas' | 'herramientas' | 'cuando' | 'cuidado'

const TABS: { id: TabId; label: string }[] = [
  { id: 'resumen', label: 'Para qué sirve' },
  { id: 'necesitas', label: 'Primeros pasos' },
  { id: 'herramientas', label: 'Opciones' },
  { id: 'cuando', label: '¿Lo necesitas?' },
  { id: 'cuidado', label: 'Evita esto' },
]

export function PanelPisoTabs({ area, onCerrar }: PanelPisoTabsProps) {
  const [tab, setTab] = useState<TabId>('resumen')

  return (
    <aside className="absolute right-0 top-0 z-10 h-full w-full max-w-[420px] overflow-y-auto border-l border-[var(--line-dim)] bg-[var(--panel-bg)] p-7 backdrop-blur-md">
      <button
        onClick={onCerrar}
        aria-label="Cerrar panel"
        className="absolute right-6 top-6 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line-dim)] text-[var(--line)] transition hover:bg-[rgba(125,211,232,0.12)]"
      >
        ✕
      </button>

      <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--line)] opacity-85">{area.ubicacion}</p>
      <h2 className="font-display mt-2.5 text-2xl font-bold leading-tight text-[var(--white)]">{area.nombre}</h2>
      <p className="mt-3 border-l-2 border-[var(--glow)] pl-3 font-mono text-[12.5px] leading-relaxed text-[var(--glow)]">
        {area.analogia}
      </p>

      <nav className="mt-6 flex flex-wrap gap-1.5 border-b border-[var(--line-dim)] pb-4 font-mono text-[10.5px] uppercase tracking-wide">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-2.5 py-1.5 transition ${
              tab === t.id
                ? 'border border-[var(--glow)] text-[var(--glow)]'
                : 'border border-transparent text-[var(--line)] hover:border-[var(--line-dim)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {tab === 'resumen' && (
          <p className="text-[14.5px] leading-relaxed text-[rgba(242,246,249,0.9)]">{area.resumen}</p>
        )}

        {tab === 'necesitas' && (
          <ul className="space-y-2.5">
            {area.necesitas.map((item, i) => (
              <li key={i} className="relative pl-4 text-[13.5px] leading-relaxed text-[rgba(242,246,249,0.88)]">
                <span className="absolute left-0 text-[var(--line)]">—</span>
                {item}
              </li>
            ))}
          </ul>
        )}

        {tab === 'herramientas' && (
          <ul className="space-y-4">
            {area.herramientas.map((h, i) => (
              <li key={i} className="border border-[var(--line-dim)] p-3.5">
                <p className="font-mono text-[12.5px] font-medium text-[var(--white)]">{h.nombre}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--glow)]">Úsala si: {h.cuandoConviene}</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--amber)]">Ten en cuenta: {h.limitante}</p>
              </li>
            ))}
          </ul>
        )}

        {tab === 'cuando' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-wide text-[var(--glow)]">Sí la necesitas cuando…</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--white)]">{area.cuandoSi}</p>
            </div>
            <div>
              <h3 className="font-mono text-[10.5px] uppercase tracking-wide text-[var(--amber)]">Puedes esperar cuando…</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--white)]">{area.cuandoNo}</p>
            </div>
          </div>
        )}

        {tab === 'cuidado' && (
          <div className="border border-[rgba(255,155,77,0.3)] bg-[rgba(255,155,77,0.08)] p-3.5 text-[12.5px] leading-relaxed text-[var(--amber)]">
            {area.cuidado}
          </div>
        )}
      </div>
    </aside>
  )
}
