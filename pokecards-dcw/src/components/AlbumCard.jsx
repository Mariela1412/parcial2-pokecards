import { TYPE_META } from '../utils/api'

const STAT_LABELS = {
  hp: 'HP', attack: 'ATK', defense: 'DEF',
  'special-attack': 'SpA', 'special-defense': 'SpD', speed: 'VEL'
}

const AlbumCard = ({ card, purchased, onSelect, index = 0 }) => {
  const isLegendary = card.rarity.key === 'legendary'
  const isEpic = card.rarity.key === 'epic'

  return (
    <div
      onClick={() => !purchased && onSelect(card)}
      className="animate-slide-up"
      style={{ animationDelay: `${(index % 10) * 50}ms` }}
    >
      {/* Bolsillo de álbum */}
      <div className={`
        card-pocket rounded-2xl p-3 transition-all duration-300
        ${purchased
          ? 'ring-1 ring-rose-300 bg-gradient-to-br from-rose-50 to-white'
          : 'hover:shadow-card-hover hover:-translate-y-1 cursor-pointer'
        }
      `}>

        {/* Carta dentro del bolsillo */}
        <div className={`
          relative rounded-xl overflow-hidden bg-white
          border transition-all duration-300
          ${purchased ? 'border-rose-200' : 'border-nude-200'}
          ${isLegendary ? 'shadow-[0_0_20px_-4px_rgb(244_63_114_/_0.3)]' : 'shadow-card'}
        `}>

          {/* Franja superior de rareza */}
          <div className={`h-1.5 w-full ${
            isLegendary ? 'bg-gradient-to-r from-rose-400 via-blush-300 to-rose-500' :
            isEpic      ? 'bg-gradient-to-r from-rose-300 to-blush-400' :
                          'bg-gradient-to-r from-nude-200 to-blush-200'
          }`} />

          {/* Header de la carta */}
          <div className="px-3 pt-2 pb-1 flex items-center justify-between">
            <span className={`text-[9px] font-body font-bold uppercase tracking-widest ${
              isLegendary ? 'text-rose-500' : 'text-blush-400'
            }`}>
              {card.rarity.label}
            </span>
            <span className="font-mono text-[10px] text-nude-400">
              #{String(card.id).padStart(3, '0')}
            </span>
          </div>

          {/* Imagen del Pokémon */}
          <div className={`
            relative mx-2 rounded-lg overflow-hidden flex items-center justify-center
            ${purchased
              ? 'bg-gradient-to-br from-rose-50 via-white to-blush-50'
              : 'bg-gradient-to-br from-nude-50 via-white to-rose-50/30'
            }
          `} style={{ height: '110px' }}>

            {/* Círculo decorativo detrás */}
            <div className={`
              absolute w-20 h-20 rounded-full opacity-20
              ${isLegendary ? 'bg-rose-300' : 'bg-blush-200'}
            `} style={{
              boxShadow: `0 0 0 8px ${card.rarity.ring}22, 0 0 0 16px ${card.rarity.ring}11`
            }} />

            {/* Destellos decorativos para legendarias */}
            {isLegendary && (
              <>
                <div className="absolute top-2 right-3 w-1 h-1 rounded-full bg-rose-400 animate-pulse" />
                <div className="absolute bottom-3 left-4 w-0.5 h-0.5 rounded-full bg-blush-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
                <div className="absolute top-4 left-5 text-rose-300/60 text-xs animate-spin-slow">✦</div>
              </>
            )}

            <img
              src={card.image}
              alt={card.name}
              loading="lazy"
              className={`
                relative z-10 w-20 h-20 object-contain drop-shadow-md
                transition-all duration-500
                ${purchased ? 'saturate-100' : 'saturate-[0.7] group-hover:saturate-100'}
                ${!purchased ? 'hover:scale-110' : ''}
              `}
            />

            {/* Badge adquirida */}
            {purchased && (
              <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center shadow-stamp">
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}

            {/* Candado si no está adquirida */}
            {!purchased && (
              <div className="absolute inset-0 flex items-end justify-center pb-1 opacity-0 hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-body font-medium text-rose-400 bg-white/80 px-2 py-0.5 rounded-full">
                  Comprar →
                </span>
              </div>
            )}
          </div>

          {/* Info de la carta */}
          <div className="px-3 py-2">
            <h3 className="font-display font-semibold text-base capitalize text-rose-950 leading-tight">
              {card.name}
            </h3>

            {/* Tipos */}
            <div className="flex gap-1 mt-1 mb-2 flex-wrap">
              {card.types.map(type => {
                const meta = TYPE_META[type] || TYPE_META.normal
                return (
                  <span key={type} className={`text-[9px] font-body font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded-full ${meta.cls}`}>
                    {meta.es}
                  </span>
                )
              })}
            </div>

            {/* Mini stats bar — solo HP */}
            <div className="mb-2">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-[9px] font-mono text-nude-400">HP</span>
                <span className="text-[9px] font-mono text-rose-500 font-medium">{card.stats[0]?.value}</span>
              </div>
              <div className="h-1 bg-nude-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-400 to-blush-400 rounded-full"
                  style={{ width: `${Math.min((card.stats[0]?.value / 255) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Precio */}
            <div className="flex items-center justify-between pt-2 border-t border-rose-50">
              <span className="font-display font-semibold text-rose-900 text-sm">
                ${card.price.toFixed(2)}
              </span>
              {purchased ? (
                <span className="text-[10px] text-rose-400 font-body">✓ Tuya</span>
              ) : (
                <span className="text-[10px] text-blush-400 font-body">USD</span>
              )}
            </div>
          </div>
        </div>

        {/* Número de página de álbum */}
        <div className="text-center mt-1.5">
          <span className="text-[9px] font-mono text-nude-300">{String(index + 1).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  )
}

export default AlbumCard