import { zh } from './locale.js'
import { pilots, districts } from './pilots.js'
import { describe } from './descriptions.js'

// The first 30 pilots predate the atlas and have separate outfit names.
const legacyWardrobe = {
  jackpot: {
    sola: 'Scarlet Ace',
    vesk: 'Golden Lion',
    kiri: 'Velvet Curtain',
    orro: 'Midnight Regent',
    vela: 'Rosé Revue',
    pip: 'Pocket Aces',
    rook: 'The Illusionist',
    ossa: 'Gilded Guard',
    luma: 'Starlight Suite',
    nix: 'House Edge',
    tor: 'Red Velvet',
    brin: 'Deep Fortune',
    senn: 'Fan Dance',
    eira: 'Diamond Club',
    tarn: 'Stage Door',
    ibis: 'High Stakes',
    fen: 'Cherry Soda',
    quin: 'Aurora Lounge',
    muir: 'Pit Boss',
    rue: 'Maraschino',
    arlo: 'Brass Band',
    nera: 'Polar Lights',
    lyra: 'Violet Hour',
    elio: 'Sun King',
    kest: 'Hat Trick',
    zuri: 'Orchid Nights',
    coda: 'Syncopation',
    wynn: 'Blue Note',
    paz: 'Jade Room',
    tess: 'Firefly Cabaret',
  },
  palma: {
    arlo: 'Cabana Crew',
    nera: 'Seabreeze',
    lyra: 'Ocean Terrace',
    elio: 'Daybreak',
    kest: 'Tennis Pro',
    zuri: 'Moonlight Dive',
    coda: 'Poolside DJ',
    wynn: 'Yacht Club',
    paz: 'Mint Cooler',
    tess: 'Melon Sorbet',
    sola: 'Pool Patrol',
    vesk: 'Garden Club',
    kiri: 'Paddle Club',
    orro: 'Marina Captain',
    vela: 'Citrus Terrace',
    pip: 'Snorkel Club',
    rook: 'Concierge',
    ossa: 'Longboard',
    luma: 'Hibiscus',
    nix: 'Night Swim',
    tor: 'Bell Captain',
    brin: 'Reef Dive',
    senn: 'Sunset Lounge',
    eira: 'Day Spa',
    tarn: 'Racquet Club',
    ibis: 'Room Service',
    fen: 'Ice Pop Cart',
    quin: 'Flying Disc',
    muir: 'Beach Patrol',
    rue: 'Watermelon',
  },
}

const outfits = new Map()
const searchIndex = new Map()
const skillKeys = ['Q', 'W', 'E', 'R']
const fold = value => (value || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Called once after formation has built all definitions, before the draft,
// preview or match takes a copy. IDs, stats and rendering keys stay intact.
export function localizeRoster(roster) {
  for (const [id, pilot] of Object.entries(roster)) {
    const { name, title, atlas } = pilot
    const pool = atlas?.pool ?? legacyWardrobe.palma[id]
    const city = atlas?.city ?? legacyWardrobe.jackpot[id]
    const district = atlas?.district
    const [cnName, cnTitle, cnPool, cnCity, ...skills] = pilots[id] ?? []
    const names = [name, cnName].filter(Boolean).map(fold)
    const tags = [id, title, pool, city, district, cnTitle, cnPool, cnCity, districts[district]]
    searchIndex.set(id, { names, tags: tags.filter(Boolean).map(fold) })
    outfits.set(id, {
      palma: zh && cnPool ? cnPool : pool,
      jackpot: zh && cnCity ? cnCity : city,
    })
    if (!zh || !cnName) continue

    pilot.name = cnName
    pilot.title = cnTitle
    pilot.desc = describe(pilot.desc)
    pilot.short = describe(pilot.short)
    skillKeys.forEach((key, index) => {
      const skill = pilot.skills[key]
      skill.name = skills[index]
      skill.desc = describe(skill.desc)
      skill.short = describe(skill.short)
    })
  }
}

export function wardrobe(level, id) {
  return outfits.get(id)?.[level]
}

// Both search boxes accept names and outfits in either language. Give an
// exact name priority over an outfit, even when searching in English.
export function pilotLookup(phrase) {
  const needle = fold(phrase)
  return id => {
    if (!needle) return 0
    const { names, tags } = searchIndex.get(id)
    if (names.includes(needle)) return 0
    if (tags.includes(needle)) return 1
    if (names.some(name => name.startsWith(needle))) return 2
    if (names.some(name => name.includes(needle))) return 3
    return tags.some(tag => tag.includes(needle)) ? 4 : -1
  }
}

