const Header = ({ view, onViewChange, collectionCount, totalCards }) => (
  <header className="sticky top-0 z-30 glass-rose border-b border-rose-100/60">
    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-300 to-blush-500 flex items-center justify-center shadow-stamp">
          <svg viewBox="0 0 40 40" className="w-5 h-5" fill="none">
            <circle cx="20" cy="20" r="18" fill="white" fillOpacity="0.3"/>
            <path d="M2 20h36" stroke="white" strokeWidth="3"/>
            <circle cx="20" cy="20" r="6" fill="white" stroke="white" strokeWidth="1"/>
          </svg>
        </div>
        <div>
          <span className="font-display font-semibold text-xl text-rose-900 tracking-wide">PokéAlbum</span>
          <span className="hidden sm:inline text-xs text-blush-400 ml-2 font-body">colección digital</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex items-center gap-1 bg-rose-50/80 p-1 rounded-full border border-rose-100">
        {[
          { key: 'market', label: 'Mercado', icon: '◈' },
          { key: 'collection', label: 'Mi Álbum', icon: '◉', count: collectionCount }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => onViewChange(tab.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all flex items-center gap-1.5
              ${view === tab.key
                ? 'bg-white text-rose-700 shadow-card'
                : 'text-blush-500 hover:text-rose-600'
              }`}
          >
            <span className="text-xs">{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
            {tab.count > 0 && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full
                ${view === tab.key ? 'bg-rose-100 text-rose-600' : 'bg-blush-100 text-blush-600'}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </nav>
    </div>
  </header>
)

export default Header