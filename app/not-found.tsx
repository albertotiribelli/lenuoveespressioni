import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--accent)]">Pagina non trovata</p>
      <h1 className="mb-2 font-serif text-4xl text-[var(--text)]">404</h1>
      <div className="mb-10 h-px w-12 bg-[var(--accent)]" />
      <p className="mb-8 text-[var(--text-muted)]">
        La pagina che cerchi non esiste o è stata spostata.
      </p>
      <Link
        href="/"
        className="text-sm uppercase tracking-widest text-[var(--accent)] hover:underline"
      >
        ← Torna alla home
      </Link>
    </section>
  )
}
