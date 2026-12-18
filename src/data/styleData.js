import { Umbrella, Shirt, Footprints, Sun, Droplets, Wind, Glasses, CloudRain } from 'lucide-react'

export const occasions = ['Casual', 'Work', 'Native', 'Active']

export const audienceLabels = { women: 'Women', men: 'Men', all: 'For everyone' }

const tipPool = {
  umbrella: { label: 'Umbrella', Icon: Umbrella },
  jacket: { label: 'Rain jacket', Icon: CloudRain },
  shoes: { label: 'Closed shoes', Icon: Footprints },
  layers: { label: 'Light layers', Icon: Shirt },
  sun: { label: 'Sun cover', Icon: Sun },
  water: { label: 'Water bottle', Icon: Droplets },
  dust: { label: 'Face cover', Icon: Wind },
  glasses: { label: 'Sunglasses', Icon: Glasses },
}

// Turns a city's numbers into simple weather keys
export function getConditions(liveTemp, liveRainToday, airQuality) {
  const temp = liveTemp
  const rain = liveRainToday >= 15 ? 60 : liveRainToday >= 3 ? 25 : 5

  const keys = []
  if (temp >= 34) keys.push('hot')
  else if (temp >= 28) keys.push('warm')
  else keys.push('mild')

  if (rain >= 50) keys.push('heavyrain', 'rain')
  else if (rain >= 20) keys.push('rain')
  else keys.push('dry')

  if (airQuality === 'Poor') keys.push('dusty')
  return keys
}

export function describe(keys) {
  const parts = [keys.includes('hot') ? 'Hot' : keys.includes('warm') ? 'Warm' : 'Mild']
  if (keys.includes('heavyrain')) parts.push('heavy rain')
  else if (keys.includes('rain')) parts.push('rain likely')
  else parts.push('mostly dry')
  if (keys.includes('dusty')) parts.push('dusty air')
  return parts.join(', ')
}
  export function describeParts(keys) {
    const parts = [keys.includes('hot') ? 'weather.hot' : keys.includes('warm') ? 'weather.warm' : 'weather.mild']
    if (keys.includes('heavyrain')) parts.push('weather.heavyRain')
    else if (keys.includes('rain')) parts.push('weather.rainLikely')
    else parts.push('weather.mostlyDry')
    if (keys.includes('dusty')) parts.push('weather.dusty')
    return parts
  }

export function quickTips(keys) {
  const order = []
  if (keys.includes('heavyrain')) order.push('umbrella', 'jacket', 'shoes')
  else if (keys.includes('rain')) order.push('umbrella', 'shoes')
  if (keys.includes('dusty')) order.push('dust', 'glasses')
  if (keys.includes('hot')) order.push('sun', 'water', 'layers')
  if (keys.includes('warm')) order.push('layers', 'water')
  if (keys.includes('mild')) order.push('layers')
  order.push('layers', 'water', 'shoes', 'umbrella')
  return [...new Set(order)].slice(0, 4).map((id) => ({ id, ...tipPool[id] }))
}

export function matchScore(look, keys) {
  return look.fits.filter((k) => keys.includes(k)).length
}

export const looks = [
  {
    id: 'rainy-casual',
    name: 'Rainy day casual',
    occasion: 'Casual',
    audience: 'all',
    fits: ['rain', 'warm', 'mild'],
    items: [
      'Light rain jacket with a hood',
      'Quick dry trousers or jeans you can roll up',
      'Sneakers with good grip',
      'Small bag with a waterproof cover',
    ],
    tip: 'Keep your phone and documents in a plastic bag inside your bag.',
    colors: ['#1D8FA3', '#0B3C5D', '#F7F4EE'],
  },
  {
    id: 'flood-ready',
    name: 'Flood ready',
    occasion: 'Casual',
    audience: 'all',
    fits: ['heavyrain', 'rain'],
    items: [
      'Rain jacket or poncho',
      'Closed shoes with thick soles, or rain boots',
      'Trousers or a skirt that will not drag in water',
      'Spare socks in your bag',
    ],
    tip: 'Skip white and pale colors that show mud, and stay off flooded roads.',
    colors: ['#0B3C5D', '#475569', '#F28C38'],
  },
  {
    id: 'office-rain-women',
    name: 'Office in the rain',
    occasion: 'Work',
    audience: 'women',
    fits: ['rain', 'heavyrain', 'warm'],
    items: [
      'Light blazer or cardigan',
      'Trousers or a midi skirt that stays off the ground',
      'Flat closed shoes for the walk',
      'Compact umbrella',
    ],
    tip: 'Carry your office shoes in a bag and change when you arrive.',
    colors: ['#0B3C5D', '#F28C38', '#F7F4EE'],
  },
  {
    id: 'office-rain-men',
    name: 'Office in the rain',
    occasion: 'Work',
    audience: 'men',
    fits: ['rain', 'heavyrain', 'warm'],
    items: [
      'Light shirt with sleeves you can roll up',
      'Chinos or dress trousers',
      'Water resistant shoes',
      'Compact umbrella',
    ],
    tip: 'Keep a spare shirt at work in case you get soaked.',
    colors: ['#475569', '#0B3C5D', '#F7F4EE'],
  },
  {
    id: 'hot-casual-women',
    name: 'Cool in the heat',
    occasion: 'Casual',
    audience: 'women',
    fits: ['hot', 'warm', 'dry'],
    items: [
      'Loose cotton or linen top',
      'Light skirt or wide leg trousers',
      'Comfortable sandals or sneakers',
      'Sunglasses and a light scarf or cap',
    ],
    tip: 'Light colors reflect heat, and loose fits let air move.',
    colors: ['#F28C38', '#1D8FA3', '#F7F4EE'],
  },
  {
    id: 'hot-casual-men',
    name: 'Cool in the heat',
    occasion: 'Casual',
    audience: 'men',
    fits: ['hot', 'warm', 'dry'],
    items: [
      'Breathable cotton polo or tee',
      'Light shorts or loose trousers',
      'Canvas shoes or comfortable sandals',
      'Cap and sunglasses',
    ],
    tip: 'Drink water often, even when you do not feel thirsty.',
    colors: ['#1D8FA3', '#475569', '#F7F4EE'],
  },
  {
    id: 'ankara-day',
    name: 'Light Ankara day',
    occasion: 'Native',
    audience: 'women',
    fits: ['warm', 'hot', 'dry'],
    items: [
      'Light cotton Ankara top with a wrapper or skirt',
      'Head tie for sun cover',
      'Flat sandals',
      'Small crossbody bag',
    ],
    tip: 'Choose lighter cotton prints on hot days. Heavy fabrics trap heat.',
    colors: ['#F28C38', '#1D8FA3', '#0B3C5D'],
  },
  {
    id: 'cotton-kaftan',
    name: 'Cotton kaftan',
    occasion: 'Native',
    audience: 'men',
    fits: ['hot', 'warm', 'dry'],
    items: [
      'Light cotton kaftan',
      'Matching loose trousers',
      'Leather sandals or slip ons',
      'Cap or fila for the sun',
    ],
    tip: 'Pick breathable cotton over thick fabrics when the day is hot.',
    colors: ['#0B3C5D', '#F28C38', '#F7F4EE'],
  },
  {
    id: 'senator-set',
    name: 'Senator set',
    occasion: 'Native',
    audience: 'men',
    fits: ['mild', 'warm', 'dry'],
    items: [
      'Senator top in a light fabric',
      'Matching trousers',
      'Leather loafers or slip ons',
      'Cap or fila',
    ],
    tip: 'Best on dry days. Check the sky before you leave if you plan to walk.',
    colors: ['#475569', '#1D8FA3', '#F7F4EE'],
  },
  {
    id: 'buba-wrapper',
    name: 'Buba and wrapper',
    occasion: 'Native',
    audience: 'women',
    fits: ['warm', 'mild', 'dry'],
    items: [
      'Cotton buba top',
      'Wrapper or iro',
      'Light gele or head tie',
      'Flat sandals',
    ],
    tip: 'Tie the wrapper firmly and wear flat shoes if the ground may be wet.',
    colors: ['#1D8FA3', '#F28C38', '#0B3C5D'],
  },
  {
    id: 'native-rain-plan',
    name: 'Native wear, rain plan',
    occasion: 'Native',
    audience: 'all',
    fits: ['rain', 'mild'],
    items: [
      'Shorter native tops and trousers that keep hems off the ground',
      'Closed shoes you can wipe clean',
      'Umbrella',
      'Spare shawl or wrapper for the chill',
    ],
    tip: 'Hems that drag in water get heavy and cold, so choose shorter lengths.',
    colors: ['#0B3C5D', '#F28C38', '#1D8FA3'],
  },
  {
    id: 'dust-cover',
    name: 'Dust and dry air cover',
    occasion: 'Casual',
    audience: 'all',
    fits: ['dusty', 'hot', 'dry'],
    items: [
      'Long sleeves in light cotton',
      'Face mask or scarf over your nose and mouth',
      'Sunglasses or clear glasses to protect your eyes',
      'Lip balm and body lotion',
    ],
    tip: 'Dust and dry air irritate eyes and skin, so wash your face when you get home.',
    colors: ['#F28C38', '#475569', '#F7F4EE'],
  },
  {
    id: 'active-morning',
    name: 'Early run or walk',
    occasion: 'Active',
    audience: 'all',
    fits: ['mild', 'warm', 'dry'],
    items: [
      'Light moisture wicking top',
      'Shorts or leggings',
      'Running shoes with good grip',
      'Water bottle',
    ],
    tip: 'Go early, before the heat builds, and skip paths that may be flooded.',
    colors: ['#1D8FA3', '#F28C38', '#0B3C5D'],
  },
  {
    id: 'cool-evening',
    name: 'Cool evening layers',
    occasion: 'Casual',
    audience: 'all',
    fits: ['mild', 'rain'],
    items: [
      'Light cardigan or hoodie',
      'Long trousers',
      'Closed shoes',
      'Small umbrella',
    ],
    tip: 'Rainy evenings get cooler than you expect, so carry a layer.',
    colors: ['#475569', '#1D8FA3', '#F7F4EE'],
  },
  {
    id: 'office-hot-women',
    name: 'Office on a hot day',
    occasion: 'Work',
    audience: 'women',
    fits: ['hot', 'warm', 'dry'],
    items: [
      'Short sleeve blouse in a cotton blend',
      'Light dress or trousers',
      'Closed flat shoes',
      'Light scarf for cold air conditioning',
    ],
    tip: 'Cotton blends breathe better than polyester.',
    colors: ['#0B3C5D', '#F28C38', '#F7F4EE'],
  },
  {
    id: 'office-hot-men',
    name: 'Office on a hot day',
    occasion: 'Work',
    audience: 'men',
    fits: ['hot', 'warm', 'dry'],
    items: [
      'Short sleeve shirt in cotton',
      'Light trousers',
      'Breathable shoes or loafers',
      'Handkerchief and a bottle of water',
    ],
    tip: 'Keep a spare shirt at work if your commute is long and sweaty.',
    colors: ['#1D8FA3', '#475569', '#F7F4EE'],
  },
]