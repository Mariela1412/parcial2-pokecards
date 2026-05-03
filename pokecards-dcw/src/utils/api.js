import axios from 'axios'

const POKEAPI_BASE = 'https://pokeapi.co/api/v2'

export const RARITY_TIERS = [
  { key: 'common',    label: 'Común',      min: 0,    max: 320,  badge: 'bg-nude-100 text-nude-700',   ring: '#d9b5a3' },
  { key: 'uncommon',  label: 'Poco común', min: 321,  max: 410,  badge: 'bg-rose-100 text-rose-700',   ring: '#ff9ab5' },
  { key: 'rare',      label: 'Raro',       min: 411,  max: 490,  badge: 'bg-blush-100 text-blush-700', ring: '#e0a3ae' },
  { key: 'epic',      label: 'Épico',      min: 491,  max: 570,  badge: 'bg-rose-200 text-rose-800',   ring: '#f43f72' },
  { key: 'legendary', label: 'Legendaria', min: 571,  max: 9999, badge: 'bg-rose-500 text-white',      ring: '#d9265a' },
]

export const getRarity = (total) =>
  RARITY_TIERS.find(t => total >= t.min && total <= t.max) || RARITY_TIERS[0]

/**
 * Precios por rareza — escala más variada y realista
 * Común:      $0.99
 * Poco común: $2.49
 * Raro:       $6.99
 * Épico:      $14.99
 * Legendaria: $34.99
 */
export const calculatePrice = (total) => {
  if (total >= 571) return 34.99
  if (total >= 491) return 14.99
  if (total >= 411) return 6.99
  if (total >= 321) return 2.49
  return 0.99
}

export const TYPE_META = {
  normal:   { es: 'Normal',    cls: 'bg-nude-100 text-nude-700' },
  fire:     { es: 'Fuego',     cls: 'bg-orange-100 text-orange-700' },
  water:    { es: 'Agua',      cls: 'bg-sky-100 text-sky-700' },
  grass:    { es: 'Planta',    cls: 'bg-emerald-100 text-emerald-700' },
  electric: { es: 'Eléctrico', cls: 'bg-amber-100 text-amber-700' },
  ice:      { es: 'Hielo',     cls: 'bg-cyan-100 text-cyan-700' },
  fighting: { es: 'Lucha',     cls: 'bg-red-100 text-red-700' },
  poison:   { es: 'Veneno',    cls: 'bg-purple-100 text-purple-700' },
  ground:   { es: 'Tierra',    cls: 'bg-yellow-100 text-yellow-700' },
  flying:   { es: 'Volador',   cls: 'bg-indigo-100 text-indigo-700' },
  psychic:  { es: 'Psíquico',  cls: 'bg-pink-100 text-pink-700' },
  bug:      { es: 'Bicho',     cls: 'bg-lime-100 text-lime-700' },
  rock:     { es: 'Roca',      cls: 'bg-stone-100 text-stone-700' },
  ghost:    { es: 'Fantasma',  cls: 'bg-violet-100 text-violet-700' },
  dragon:   { es: 'Dragón',    cls: 'bg-blue-100 text-blue-700' },
  dark:     { es: 'Siniestro', cls: 'bg-zinc-200 text-zinc-700' },
  steel:    { es: 'Acero',     cls: 'bg-slate-100 text-slate-700' },
  fairy:    { es: 'Hada',      cls: 'bg-rose-100 text-rose-700' },
}

export const fetchPokemonCards = async () => {
  const ids = [
    // ── Comunes ─────────────────────────────
    16,  // Pidgey
    19,  // Rattata
    21,  // Spearow
    41,  // Zubat
    43,  // Oddish
    60,  // Poliwag
    69,  // Bellsprout
    98,  // Krabby
    // ── Poco comunes ────────────────────────
    1,   // Bulbasaur
    4,   // Charmander
    7,   // Squirtle
    25,  // Pikachu
    50,  // Diglett
    92,  // Gastly
    104, // Cubone
    // ── Raros ───────────────────────────────
    6,   // Charizard
    9,   // Blastoise
    3,   // Venusaur
    65,  // Alakazam
    68,  // Machamp
    76,  // Golem
    94,  // Gengar
    // ── Épicos ──────────────────────────────
    130, // Gyarados
    131, // Lapras
    142, // Aerodactyl
    143, // Snorlax
    149, // Dragonite
    248, // Tyranitar
    373, // Salamence
    376, // Metagross
    // ── Legendarias ─────────────────────────
    144, // Articuno
    145, // Zapdos
    146, // Moltres
    150, // Mewtwo
    151, // Mew
    249, // Lugia
    250, // Ho-Oh
    384, // Rayquaza
    646, // Kyurem
    717, // Yveltal
  ]

  const responses = await Promise.all(
    ids.map(id => axios.get(`${POKEAPI_BASE}/pokemon/${id}`))
  )

  return responses.map(({ data }) => {
    const statsTotal = data.stats.reduce((sum, s) => sum + s.base_stat, 0)
    return {
      id: data.id,
      name: data.name,
      image:
        data.sprites.other?.['official-artwork']?.front_default ||
        data.sprites.front_default,
      types: data.types.map(t => t.type.name),
      stats: data.stats.map(s => ({ name: s.stat.name, value: s.base_stat })),
      statsTotal,
      rarity: getRarity(statsTotal),
      price: calculatePrice(statsTotal),
      height: data.height / 10,
      weight: data.weight / 10,
    }
  })
}