import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGE } from '@/lib/siteConfig'
import { getCollaborations } from '@/lib/getPlays'
import PlayGrid from '@/components/play/PlayGrid'

export const revalidate = 3600

const DESCRIPTION = 'Le collaborazioni, i progetti speciali e le iniziative della compagnia teatrale Le Nuove Espressioni.'

export const metadata: Metadata = {
  title: 'Collaborazioni',
  description: DESCRIPTION,
  alternates: { canonical: '/collaborazioni' },
  openGraph: {
    title: 'Collaborazioni — Le Nuove Espressioni',
    description: DESCRIPTION,
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
}

export default async function CollaborazioniPage() {
  const items = await getCollaborations()

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--accent)]">Progetti</p>
      <h1 className="mb-2 font-serif text-4xl text-[var(--text)]">Collaborazioni</h1>
      <div className="mb-10 h-px w-12 bg-[var(--accent)]" />
      {items && items.length > 0 ? (
        <PlayGrid plays={items} />
      ) : (
        <p className="text-[var(--text-muted)]">Nessuna collaborazione disponibile al momento.</p>
      )}
    </section>
  )
}
