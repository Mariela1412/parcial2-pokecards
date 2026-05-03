import { useState, useEffect, useRef } from 'react'
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js'
import { TYPE_META } from '../utils/api'
import { captureOrder, getOrderDetails } from '../utils/paypal'

const PurchaseModal = ({ card, onClose, onSuccess, onError }) => {
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState(null)
  const [{ isPending, isResolved, isRejected }] = usePayPalScriptReducer()
  const isCapturing = useRef(false)

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape' && !isCapturing.current && status !== 'processing') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, status])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleBackdropClick = () => {
    if (!isCapturing.current && status !== 'processing' && status !== 'success') onClose()
  }

  const processPayment = async (orderID) => {
    isCapturing.current = true
    setStatus('processing')
    setErrorMsg(null)
    try {
      const details = await captureOrder(orderID)
      if (details.status === 'COMPLETED') {
        isCapturing.current = false
        setStatus('success')
        setTimeout(() => onSuccess(card, details), 1000)
        return
      }
      throw new Error(`Estado: ${details.status}`)
    } catch (captureErr) {
      try {
        const order = await getOrderDetails(orderID)
        if (order.status === 'COMPLETED') {
          isCapturing.current = false
          setStatus('success')
          setTimeout(() => onSuccess(card, order), 1000)
          return
        }
        isCapturing.current = false
        setStatus('error')
        setErrorMsg(`Pago no completado (${order.status}). Intenta de nuevo.`)
      } catch {
        isCapturing.current = false
        setStatus('error')
        setErrorMsg('No se pudo verificar el pago. Intenta de nuevo.')
        onError?.()
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="absolute inset-0 bg-rose-950/40 backdrop-blur-md" />

      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-hidden shadow-2xl animate-slide-up border border-rose-100"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-50 to-blush-50 px-6 py-4 border-b border-rose-100 flex items-center justify-between">
          <div>
            <h2 className="font-display font-semibold text-xl text-rose-950">Confirmar compra</h2>
            <p className="text-xs font-body text-blush-400 mt-0.5">Pago seguro con PayPal Sandbox</p>
          </div>
          {status !== 'processing' && status !== 'success' && (
            <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-rose-100 flex items-center justify-center text-blush-400 transition">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="overflow-y-auto max-h-[calc(92vh-72px)]">
          <div className="grid md:grid-cols-2">

            {/* ── Carta grande ── */}
            <div className="bg-gradient-to-br from-rose-50 via-white to-blush-50/40 p-6 flex items-center justify-center">
              <div className="w-full max-w-[220px]">
                <div className="rounded-2xl overflow-hidden bg-white border-2 border-rose-200 shadow-card-hover">
                  {/* Franja superior */}
                  <div className="h-2 bg-gradient-to-r from-rose-300 via-blush-300 to-rose-400" />

                  <div className="p-4">
                    {/* Header carta */}
                    <div className="flex justify-between items-center mb-3">
                      <span className={`text-[10px] font-body font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${card.rarity.badge}`}>
                        {card.rarity.label}
                      </span>
                      <span className="font-mono text-xs text-nude-400">#{String(card.id).padStart(3, '0')}</span>
                    </div>

                    {/* Imagen grande */}
                    <div className="flex items-center justify-center bg-gradient-to-br from-rose-50 to-blush-50 rounded-xl mb-3" style={{ height: '160px' }}>
                      <img
                        src={card.image}
                        alt={card.name}
                        className="w-36 h-36 object-contain drop-shadow-xl animate-float"
                      />
                    </div>

                    {/* Nombre y tipos */}
                    <div className="text-center mb-3">
                      <h3 className="font-display font-semibold text-xl capitalize text-rose-950">{card.name}</h3>
                      <div className="flex justify-center gap-1 mt-1.5 flex-wrap">
                        {card.types.map(type => {
                          const meta = TYPE_META[type] || TYPE_META.normal
                          return (
                            <span key={type} className={`text-[10px] font-body font-semibold uppercase px-2 py-0.5 rounded-full ${meta.cls}`}>
                              {meta.es}
                            </span>
                          )
                        })}
                      </div>
                    </div>

                    {/* Mini stats */}
                    <div className="space-y-1.5 border-t border-rose-100 pt-3">
                      {card.stats.slice(0, 3).map(stat => (
                        <div key={stat.name}>
                          <div className="flex justify-between mb-0.5">
                            <span className="text-[9px] font-mono text-nude-400 uppercase">{stat.name.replace('special-', 'sp.')}</span>
                            <span className="text-[9px] font-mono text-rose-500 font-medium">{stat.value}</span>
                          </div>
                          <div className="h-1 bg-rose-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-rose-400 to-blush-400 rounded-full"
                              style={{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Panel de pago ── */}
            <div className="p-6 flex flex-col">
              <h4 className="font-display font-semibold text-rose-950 mb-3">Resumen de la orden</h4>
              <div className="bg-rose-50 rounded-2xl p-4 space-y-2.5 text-sm font-body mb-4">
                {[
                  ['Carta digital', card.name],
                  ['Rareza', card.rarity.label],
                  ['Stats totales', card.statsTotal],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-blush-400">{label}</span>
                    <span className="text-rose-900 capitalize font-medium">{value}</span>
                  </div>
                ))}
                <div className="border-t border-rose-200 pt-2.5 flex justify-between items-center">
                  <span className="text-rose-800 font-semibold">Total a pagar</span>
                  <span className="font-display font-semibold text-2xl text-rose-600">
                    ${card.price.toFixed(2)}{' '}
                    <span className="text-sm text-blush-300">USD</span>
                  </span>
                </div>
              </div>

              {isPending && (
                <div className="flex items-center gap-2 text-blush-400 text-sm mb-3 px-3 py-2 bg-rose-50 rounded-xl">
                  <svg className="w-4 h-4 animate-spin flex-shrink-0" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  <span>Cargando métodos de pago...</span>
                </div>
              )}

              {isRejected && (
                <div className="mb-3 px-4 py-3 rounded-xl border bg-red-50 border-red-100 text-red-700">
                  <p className="font-semibold text-sm">No se pudo cargar PayPal</p>
                  <p className="text-xs mt-0.5 opacity-90">Verifica tu conexión o el Client ID.</p>
                </div>
              )}

              {status === 'processing' && (
                <div className="flex items-center gap-3 px-4 py-3 bg-rose-50 border border-rose-200 rounded-xl mb-3">
                  <svg className="w-4 h-4 animate-spin text-rose-400 flex-shrink-0" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  <div>
                    <p className="text-sm font-body font-medium text-rose-800">Procesando cobro en PayPal...</p>
                    <p className="text-xs text-blush-400">No cierres esta ventana.</p>
                  </div>
                </div>
              )}

              {status === 'success' && (
                <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl mb-3">
                  <span className="text-emerald-500 text-xl">✓</span>
                  <div>
                    <p className="text-sm font-body font-medium text-emerald-800">¡Cobro realizado con éxito!</p>
                    <p className="text-xs text-emerald-500">Desbloqueando tu carta...</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="px-4 py-3 bg-red-50 border border-red-100 rounded-xl mb-3">
                  <p className="text-sm font-body font-medium text-red-700">Error en el pago</p>
                  <p className="text-xs text-red-400 mt-0.5">{errorMsg}</p>
                  <button
                    onClick={() => { setStatus('idle'); setErrorMsg(null) }}
                    className="text-xs font-body font-medium text-red-500 underline mt-1"
                  >
                    Intentar de nuevo
                  </button>
                </div>
              )}

              <div className={`mt-auto space-y-2 ${isResolved && status !== 'success' ? 'block' : 'hidden'}`}>
                <PayPalButtons
                  style={{ layout: 'vertical', shape: 'pill', color: 'gold', label: 'pay', height: 44 }}
                  forceReRender={[card.id, card.price]}
                  createOrder={(data, actions) =>
                    actions.order.create({
                      purchase_units: [{
                        description: `PokéCard: ${card.name} (${card.rarity.label})`,
                        amount: { value: card.price.toFixed(2), currency_code: 'USD' }
                      }],
                      application_context: {
                        shipping_preference: 'NO_SHIPPING',
                        user_action: 'PAY_NOW',
                        brand_name: 'PokéAlbum'
                      }
                    })
                  }
                  onApprove={(data) => { processPayment(data.orderID) }}
                  onError={(err) => {
                    setStatus('error')
                    setErrorMsg('Error de PayPal. Intenta de nuevo.')
                    onError?.(err)
                  }}
                  onCancel={() => {
                    setStatus('error')
                    setErrorMsg('Cancelaste la compra. La carta sigue bloqueada.')
                  }}
                />
                <p className="text-[10px] text-center font-body text-nude-300">
                  🔒 PayPal Sandbox · Sin cobros reales
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PurchaseModal