const Hero = ({ totalCards, ownedCount }) => {
  const pct = totalCards > 0 ? Math.round((ownedCount / totalCards) * 100) : 0

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden animate-fade-in">
      {/* Decoraciones de fondo */}
      <div className="absolute top-8 left-8 w-32 h-32 rounded-full bg-rose-200/30 blur-2xl" />
      <div className="absolute bottom-4 right-12 w-48 h-48 rounded-full bg-blush-200/25 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-nude-200/15 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Texto */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            <span className="text-xs font-body font-medium text-rose-600 tracking-wide">
              {totalCards} cartas disponibles
            </span>
          </div>

          <h1 className="font-display font-light text-5xl lg:text-7xl text-rose-950 leading-[1.05] mb-6">
            Tu álbum<br />
            <em className="font-semibold not-italic text-rose-500">Pokémon</em><br />
            <span className="text-3xl lg:text-4xl text-blush-400 font-light">favorito</span>
          </h1>

          <p className="font-body text-blush-600 text-lg leading-relaxed mb-8 max-w-md">
            Colecciona cartas únicas inspiradas en tus Pokémon favoritos.
            Cada carta es un tesoro digital que desbloqueas con tu compra.
          </p>

          <div className="flex items-center gap-4">
            <a href="#album" className="px-6 py-3 bg-rose-500 text-white rounded-full font-body font-medium text-sm hover:bg-rose-600 transition shadow-card">
              Ver álbum →
            </a>
            <span className="text-sm font-body text-blush-500">
              {ownedCount} de {totalCards} coleccionadas
            </span>
          </div>
        </div>

        {/* Tarjetas decorativas apiladas */}
        <div className="relative h-80 hidden lg:block">
          {/* Carta de fondo */}
          <div className="absolute top-8 right-12 w-48 h-64 rounded-2xl bg-gradient-to-br from-rose-100 to-blush-200 rotate-6 shadow-card border border-rose-200/60" />
          {/* Carta media */}
          <div className="absolute top-4 right-8 w-48 h-64 rounded-2xl bg-gradient-to-br from-nude-100 to-rose-100 rotate-2 shadow-card border border-rose-100/60">
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <svg viewBox="0 0 40 40" className="w-24 h-24" fill="none">
                <circle cx="20" cy="20" r="18" stroke="#f43f72" strokeWidth="2"/>
                <path d="M2 20h36" stroke="#f43f72" strokeWidth="2"/>
                <circle cx="20" cy="20" r="6" fill="#f43f72"/>
              </svg>
            </div>
          </div>
          {/* Carta frontal */}
          <div className="absolute top-0 right-4 w-48 h-64 rounded-2xl bg-white -rotate-1 shadow-card-hover border border-rose-100 overflow-hidden animate-float">
            <div className="h-2 bg-gradient-to-r from-rose-300 to-blush-400" />
            <div className="p-4 flex flex-col h-full">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[9px] font-body font-bold uppercase tracking-widest text-rose-400">Legendaria</span>
                <span className="font-mono text-xs text-nude-400">#150</span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-50 to-blush-100 flex items-center justify-center">
                  <span className="text-4xl">✦</span>
                </div>
              </div>
              <div className="text-center">
                <p className="font-display font-semibold text-lg text-rose-900 capitalize">Mewtwo</p>
                <p className="text-[10px] text-blush-400 font-body">$29.99 USD</p>
              </div>
            </div>
          </div>

          {/* Stats de progreso */}
          <div className="absolute bottom-0 left-0 bg-white/80 backdrop-blur-sm rounded-2xl px-5 py-4 border border-rose-100 shadow-card">
            <p className="text-xs font-body text-blush-400 mb-2 uppercase tracking-wider">Progreso</p>
            <div className="flex items-end gap-2 mb-2">
              <span className="font-display font-semibold text-3xl text-rose-900">{ownedCount}</span>
              <span className="font-display text-lg text-blush-300 mb-1">/ {totalCards}</span>
            </div>
            <div className="w-40 h-1.5 bg-rose-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-400 to-blush-500 rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-[10px] text-rose-400 font-body mt-1">{pct}% completado</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero