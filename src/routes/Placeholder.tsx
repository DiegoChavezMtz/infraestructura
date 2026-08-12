import { Link } from 'react-router-dom'

interface PlaceholderProps { titulo: string; paso?: string }

export function Placeholder({ titulo, paso }: PlaceholderProps) {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--bg-deep)] p-6 text-center">
      <section className="max-w-xl border border-[var(--line-dim)] bg-[var(--bg)] p-10">
        {paso ? <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--line)]">{paso}</p> : null}
        <h1 className="mt-4 text-3xl font-bold text-[var(--white)]">{titulo}</h1>
        <p className="mt-4 leading-7 text-[var(--line)]">Esta vista se construirá en el siguiente sprint.</p>
        <Link className="mt-8 inline-block text-sm text-[var(--glow)] underline underline-offset-4" to="/">Volver al inicio</Link>
      </section>
    </main>
  )
}
