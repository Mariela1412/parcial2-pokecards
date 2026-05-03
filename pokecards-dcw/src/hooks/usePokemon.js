import { useState, useEffect } from 'react'
import { fetchPokemonCards } from '../utils/api'

export const usePokemonCards = () => {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      setError(null)
      setCards(await fetchPokemonCards())
    } catch (err) {
      setError('No se pudieron cargar las cartas.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])
  return { cards, loading, error, reload: load }
}

export const usePurchasedCards = () => {
  const KEY = 'pokealbum:purchased'
  const [purchased, setPurchased] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || [] }
    catch { return [] }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(purchased)) }, [purchased])

  const addPurchase = (card) => setPurchased(prev =>
    prev.some(p => p.id === card.id) ? prev : [...prev, {
      id: card.id, name: card.name, image: card.image,
      price: card.price, rarity: card.rarity,
      purchasedAt: new Date().toISOString()
    }]
  )
  const isPurchased = (id) => purchased.some(p => p.id === id)
  const clearAll = () => setPurchased([])

  return { purchased, addPurchase, isPurchased, clearAll }
}