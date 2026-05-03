import { useState } from 'react'
import { PayPalScriptProvider } from '@paypal/react-paypal-js'
import Header from './components/Header'
import Hero from './components/Hero'
import AlbumGrid from './components/AlbumGrid'
import MyAlbum from './components/MyAlbum'
import PurchaseModal from './components/PurchaseModal'
import Toast from './components/Toast'
import { usePokemonCards, usePurchasedCards } from './hooks/usePokemon'

const PAYPAL_CLIENT_ID = 'AYFzSaS3ghxCDY5hDMGut473eRjgLHCcP5kdq8kKKwFoErZP4zFJE_ve-PJ69qUFOgmVsiAm7zdSryFj'

function App() {
  const { cards, loading, error, reload } = usePokemonCards()
  const { purchased, addPurchase, isPurchased, clearAll } = usePurchasedCards()
  const [view, setView] = useState('market')
  const [selectedCard, setSelectedCard] = useState(null)
  const [toast, setToast] = useState(null)

  const handleSuccess = (card, details) => {
    addPurchase(card)
    setSelectedCard(null)
    setToast({ type: 'success', message: `¡${card.name.charAt(0).toUpperCase() + card.name.slice(1)} desbloqueado!` })
  }

  const handleError = () => {
    setToast({ type: 'error', message: 'El pago no se completó. Carta bloqueada.' })
  }

  return (
    <PayPalScriptProvider options={{
      'client-id': PAYPAL_CLIENT_ID,
      currency: 'USD',
      intent: 'capture',
      components: 'buttons'
    }}>
      <div className="relative z-10 min-h-screen">

        <Header
          view={view}
          onViewChange={setView}
          collectionCount={purchased.length}
          totalCards={cards.length}
        />

        <main className="max-w-6xl mx-auto px-6">
          {view === 'market' && (
            <>
              <Hero totalCards={cards.length} ownedCount={purchased.length} />
              <AlbumGrid
                cards={cards}
                loading={loading}
                error={error}
                isPurchased={isPurchased}
                onCardSelect={setSelectedCard}
                onReload={reload}
              />
            </>
          )}
          {view === 'collection' && (
            <div className="pt-10">
              <MyAlbum purchased={purchased} onClearAll={clearAll} />
            </div>
          )}
        </main>

        {selectedCard && (
          <PurchaseModal
            card={selectedCard}
            onClose={() => setSelectedCard(null)}
            onSuccess={handleSuccess}
            onError={handleError}
          />
        )}

        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </PayPalScriptProvider>
  )
}

export default App