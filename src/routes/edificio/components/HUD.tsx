interface HUDProps {
  visitados: number
  total: number
  panelAbierto: boolean
  onReset: () => void
}

export function HUD({ visitados, total, panelAbierto, onReset }: HUDProps) {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[4] flex items-start justify-between bg-gradient-to-b from-[rgba(8,30,51,0.75)] to-transparent px-8 py-7 max-md:px-5 max-md:py-5">
        <div className="pointer-events-auto">
          <h1 className="font-display text-[22px] font-bold tracking-wide text-[var(--white)]">
            STARTUP <span className="text-[var(--glow)]">HQ</span>
          </h1>
          <p className="mt-1 max-w-[250px] font-mono text-[11px] uppercase tracking-wide text-[var(--line)] opacity-85 max-md:text-[9px]">
            Guía de tu app — explora una pieza a la vez
          </p>
        </div>
        <div className={`pointer-events-auto text-right font-mono text-[11px] uppercase tracking-wide text-[var(--line)] transition-transform duration-200 ${panelAbierto ? 'mr-[420px] max-md:mr-12' : ''}`}>
          <span className="block font-display text-xl font-bold tracking-normal text-[var(--glow)]">
            {visitados}/{total}
          </span>
          piezas exploradas
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-5 right-6 z-[4] border border-[var(--line-dim)] bg-[rgba(8,30,51,0.55)] px-4 py-2.5 font-mono text-[10px] leading-[1.7] text-[var(--line)] backdrop-blur-sm max-md:hidden">
        PROYECTO: <b className="text-[var(--white)]">STARTUP HQ</b>
        <br />
        GUÍA: PIEZAS DE TU APP
        <br />
        EMPIEZA POR LO QUE NECESITAS HOY
      </div>

      <button
        onClick={onReset}
        className="absolute bottom-5 left-6 z-[4] border border-[var(--line-dim)] bg-[rgba(8,30,51,0.55)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wide text-[var(--line)] backdrop-blur-sm transition hover:bg-[rgba(125,211,232,0.1)] max-md:bottom-4 max-md:left-4 max-md:text-[9px]"
      >
        ↺ Vista general
      </button>
    </>
  )
}
