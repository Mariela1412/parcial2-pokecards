import { useState, useMemo } from 'react'
import AlbumCard from './AlbumCard'
import { RARITY_TIERS } from '../utils/api'

const AlbumGrid = ({ cards, loading, error, isPurchased, onCardSelect, onReload }) => {
  const [search, setSearch] = useState('')
  const [rarity, setRarity] = useState('all')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let r = [...cards]
    if (search.trim()) r = r.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    if (rarity !== 'all') r = r.filter(c => c.rarity.key === rarity)
    if (sort === 'price-asc') r.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') r.sort((a, b) => b.price - a.price)
    if (sort === 'name') r.sort((a, b) => a.name.localeCompare(b.name))
    return r
  }, [cards, search, rarity, sort])

  if (error) return (
    <div className="text-center py-16">
      <p className="text-blush-500 mb-3">{error}</p>
      <button onClick={onReload} className="px-4 py-2 bg-rose-500 text-white rounded-full text-sm">Reintentar</button>
    </div>
  )

  return (
    <section id="album" className="scroll-mt-20 pb-20">

      {/* Título de sección */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display font-light text-4xl text-rose-950">
            Álbum de <em className="font-semibold not-italic text-rose-500">cartas</em>
          </h2>
          <p className="font-body text-sm text-blush-400 mt-1">
            {loading ? 'Cargando...' : `${filtered.length} cartas disponibles`}
          </p>
        </div>
      </div>

      {/* Controles */}
      <div className="album-page rounded-2xl p-4 mb-8 flex flex-col lg:flex-row gap-3">
        {/* Búsqueda */}
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blush-300 text-sm">◎</span>
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2.5 bg-white/70 rounded-xl text-sm font-body
                       border border-rose-100 placeholder:text-nude-300
                       focus:outline-none focus:ring-2 focus:ring-rose-200 focus:bg-white transition"
          />
        </div>

        {/* Rareza */}
        <div className="flex flex-wrap gap-1.5">
          <FilterPill active={rarity === 'all'} onClick={() => setRarity('all')}>Todas</FilterPill>
          {RARITY_TIERS.map(t => (
            <FilterPill key={t.key} active={rarity === t.key} onClick={() => setRarity(t.key)}>
              {t.label}
            </FilterPill>
          ))}
        </div>

        {/* Orden */}
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="px-3 py-2.5 bg-white/70 rounded-xl text-sm font-body border border-rose-100
                     focus:outline-none focus:ring-2 focus:ring-rose-200 cursor-pointer"
        >
          <option value="default">Por defecto</option>
          <option value="price-asc">Precio ↑</option>
          <option value="price-desc">Precio ↓</option>
          <option value="name">Nombre A–Z</option>
        </select>
      </div>

      {/* Grid estilo álbum */}
      {loading ? (
        <SkeletonAlbum />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-blush-400 font-body">Sin resultados para tu búsqueda</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filtered.map((card, i) => (
            <AlbumCard
              key={card.id}
              card={card}
              purchased={isPurchased(card.id)}
              onSelect={onCardSelect}
              index={i}
            />
          ))}
        </div>
      )}
    </section>
  )
}

const FilterPill = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition whitespace-nowrap
      ${active ? 'bg-rose-500 text-white' : 'bg-white/70 text-blush-500 border border-rose-100 hover:border-rose-200'}`}
  >
    {children}
  </button>
)

const SkeletonAlbum = () => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
    {Array.from({ length: 12 }).map((_, i) => (
      <div key={i} className="card-pocket rounded-2xl p-3">
        <div className="rounded-xl overflow-hidden border border-nude-100">
          <div className="h-1.5 skeleton" />
          <div className="p-2 space-y-2">
            <div className="h-3 w-1/2 skeleton" />
            <div className="h-24 skeleton" />
            <div className="h-3 w-3/4 skeleton" />
            <div className="h-6 skeleton" />
          </div>
        </div>
      </div>
    ))}
  </div>
)

export default AlbumGrid