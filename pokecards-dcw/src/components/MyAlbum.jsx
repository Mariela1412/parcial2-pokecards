const MyAlbum = ({ purchased, onClearAll }) => {
  if (purchased.length === 0) return (
    <div className="text-center py-24 animate-fade-in">
      <div className="relative inline-block mb-6">
        <div className="w-20 h-28 rounded-xl bg-gradient-to-br from-rose-100 to-blush-200 rotate-6 mx-auto" />
        <div className="absolute inset-0 w-20 h-28 rounded-xl bg-white -rotate-2 mx-auto flex items-center justify-center shadow-card border border-rose-100">
          <span className="text-3xl">✦</span>
        </div>
      </div>
      <h2 className="font-display font-light text-3xl text-rose-950 mb-2">Tu álbum está vacío</h2>
      <p className="font-body text-blush-400 max-w-xs mx-auto">Visita el mercado y adquiere tu primera carta para comenzar tu colección.</p>
    </div>
  )

  const total = purchased.reduce((s, c) => s + c.price, 0)

  return (
    <section className="pb-20 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display font-light text-4xl text-rose-950">
            Mi <em className="font-semibold not-italic text-rose-500">álbum</em>
          </h2>
          <p className="font-body text-sm text-blush-400 mt-1">
            {purchased.length} carta{purchased.length !== 1 ? 's' : ''} · invertido: <strong className="text-rose-700">${total.toFixed(2)} USD</strong>
          </p>
        </div>
        <button onClick={() => confirm('¿Limpiar álbum?') && onClearAll()} className="text-xs font-body text-nude-400 hover:text-red-400 transition">
          Limpiar álbum
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {purchased.map((card, i) => (
          <div key={card.id} className="card-pocket rounded-2xl p-3 animate-slide-up ring-1 ring-rose-200"
            style={{ animationDelay: `${(i % 8) * 60}ms` }}>
            <div className="rounded-xl overflow-hidden bg-white border border-rose-200 shadow-card">
              <div className="h-1.5 bg-gradient-to-r from-rose-300 to-blush-400" />
              <div className="p-2">
                <div className="flex justify-between mb-1">
                  <span className={`text-[9px] font-body font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full ${card.rarity.badge}`}>
                    {card.rarity.label}
                  </span>
                  <span className="w-4 h-4 rounded-full bg-rose-500 flex items-center justify-center">
                    <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                </div>
                <div className="flex items-center justify-center bg-rose-50 rounded-lg" style={{ height: '80px' }}>
                  <img src={card.image} alt={card.name} className="w-16 h-16 object-contain drop-shadow" />
                </div>
                <div className="mt-2 text-center">
                  <p className="font-display font-semibold text-sm capitalize text-rose-950">{card.name}</p>
                  <p className="text-[9px] font-body text-blush-400 mt-0.5">
                    {new Date(card.purchasedAt).toLocaleDateString('es-SV', { day: '2-digit', month: 'short' })}
                  </p>
                  <p className="font-display text-rose-500 font-semibold text-sm mt-1">${card.price.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="text-center mt-1">
              <span className="text-[9px] font-mono text-nude-300">{String(i + 1).padStart(2, '0')}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MyAlbum