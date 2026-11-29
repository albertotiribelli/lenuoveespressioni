import Link from 'next/link'
import { requireAdminPage } from '@/lib/admin/guard'

const ROW = 'flex min-h-11 flex-col gap-1 rounded-sm border border-[var(--border)] bg-[var(--card-bg)] p-3 hover:border-[var(--accent)]'

export default async function NewDatePickProduction() {
  const { supabase } = await requireAdminPage()

  const { data, error } = await supabase
    .from('productions')
    .select('id, season_year, plays(title)')
    .order('season_year', { ascending: false })
  if (error) throw error

  const productions = data ?? []

  return (
    <section className="flex flex-col gap-4">
      <Link href="/admin/dates" className="min-h-11 content-center text-sm underline">
        ← Date
      </Link>
      <h1 className="font-serif text-2xl">Nuova data · scegli la produzione</h1>
      <ul className="flex flex-col gap-2">
        {productions.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/productions/${p.id}/dates/new`} className={ROW}>
              <span className="font-bold">{p.plays?.title ?? 'Produzione senza titolo'}</span>
              <span className="text-sm opacity-70">{p.season_year}</span>
            </Link>
          </li>
        ))}
        {productions.length === 0 && <li className="text-sm opacity-70">Nessuna produzione disponibile.</li>}
      </ul>
    </section>
  )
}
