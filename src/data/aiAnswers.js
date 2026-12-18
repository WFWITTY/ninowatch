export const welcomeText =
  'Hello! I am the NiñoWatch assistant. Ask me anything about El Niño, weather and climate, and how they affect your day. Try one of these to start.'

export const suggestedQuestions = [
  'What is El Niño?',
  'Will it rain this week?',
  'How does El Niño affect farming?',
  'Is it safe to travel today?',
  'What should I do if my road is flooded?',
  'What is the difference between El Niño and La Niña?',
]

const fallbackText =
  'Good question. In this prototype I only have prewritten answers for a few topics, so I cannot answer that one properly yet. Try one of the questions below. Once the app is connected to a real AI, I will be able to answer much more.'

const scopeText =
  'I can only help with questions about El Niño, weather and climate, so I cannot answer that one. You could ask me something like the questions below.'

  const answers = [
    {
      keywords: ['what to wear', 'what should i wear', 'wear today', 'outfit', 'clothes', 'clothing'],
      text: 'Dress for the weather of the day. In hot weather, choose loose cotton or linen in light colors and cover your head from the sun. When rain is likely, carry an umbrella or a rain jacket and wear closed shoes with good grip. For ideas for your own city, open the What to wear page.',
      list: [
        'Check your city on the Dashboard first.',
        'Hot: light cotton, sun cover and plenty of water.',
        'Rainy: umbrella, jacket, closed shoes and spare socks.',
        'Dusty: cover your nose and mouth, and protect your eyes.',
      ],
    },
  {
    keywords: ['farm', 'crop', 'harvest', 'plant', 'agricultur', 'maize', 'cassava', 'yam', 'rice', 'livestock'],
    text: 'Farming depends on rain at the right time, and El Niño can shift when and how much rain falls. In some seasons that means a late start to the rains, dry spells in the middle of the season, or heavy rain that floods farmland. The exact effect varies by season and location.',
    list: [
      'Follow the seasonal forecast from NiMet before you plant.',
      'Talk to your local agricultural extension officer about crops that cope with dry spells or too much water.',
      'Improve drainage on fields that flood easily.',
      'Store harvested grain in a dry place.',
    ],
  },
  {
    keywords: ['flood', 'drain', 'underpass', 'overflow'],
    text: 'Floods can rise within minutes, so move to higher ground early instead of waiting for the water to reach you. Avoid walking or driving through flood water, because even shallow moving water can sweep a person or a car away.',
    list: [
      'Switch off electricity at the main switch if water is entering your home.',
      'Keep your phone, power bank, water and important documents in a high, safe place.',
      'Stay away from open drains and gutters, since you cannot see them under the water.',
      'In an emergency, contact your local emergency services or NEMA.',
    ],
  },
  {
    keywords: ['safe to travel', 'travel today', 'safe to go out', 'go out today', 'travel', 'drive', 'driving', 'commute', 'journey'],
    text: 'Check three things before you set off: the alerts for your city, the latest reports on the Community page, and the outlook for the hours you will be on the road. On the Dashboard, the "Safe to go out today" card gives simple green, amber or red guidance. If your city has a red warning, avoid unnecessary trips and stay away from flooded roads.',
    list: [
      'Never drive or walk through moving water.',
      'Leave earlier than usual when it rains.',
      'Tell someone your route and when you expect to arrive.',
      'Follow official local authorities in an emergency.',
    ],
  },
  {
    keywords: ['heat', 'hot', 'temperat', 'sunstroke', 'dehydrat', 'exhaust'],
    text: 'Hot weather can cause heat exhaustion, especially for children, older adults and people who work outdoors. Drink water often, rest in the shade during the afternoon, wear light loose clothes, and never leave a child or a pet in a parked car.',
    list: [
      'Warning signs include heavy sweating, dizziness, headache, nausea and feeling very weak.',
      'If you notice them, move to a cool place and drink water.',
      'Get medical help if the symptoms do not improve.',
    ],
  },
  {
    keywords: ['la nina', 'difference between', 'el nino and la nina', 'opposite'],
    text: 'La Niña is the opposite phase of El Niño. During El Niño the central and eastern Pacific Ocean is warmer than usual. During La Niña it is cooler than usual. Together with the neutral phase, they form a cycle called ENSO, short for El Niño Southern Oscillation. Each phase changes weather patterns in different ways around the world.',
  },
  {
    keywords: ['official', 'forecast', 'nimet', 'accurate', 'trust', 'reliable'],
    text: 'NiñoWatch is a prototype and shows demonstration data, so it should not be used as an official forecast. For real forecasts and warnings in Nigeria, use the Nigerian Meteorological Agency (NiMet). In an emergency, follow guidance from official local authorities.',
  },
]

// Words that show a question is about our topics
const topicStems = [
  'nino', 'nina', 'weather', 'climat', 'rain', 'flood', 'temperat', 'drought', 'storm',
  'forecast', 'harmattan', 'humid', 'farm', 'crop', 'harvest', 'umbrella', 'alert',
  'warning', 'travel', 'season', 'pacific', 'atlantic', 'ocean', 'dust', 'thunder', 'heat',
]
const topicWords = ['hot', 'dry', 'wind', 'windy', 'sun', 'sunny', 'cloud', 'cloudy', 'cold', 'enso']

function prepare(question) {
  const clean = question
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  const words = clean.split(/[^a-z]+/).filter(Boolean)
  return { words, flat: ` ${words.join(' ')} ` }
}

function hasKeyword({ words, flat }, keyword) {
  return keyword.includes(' ')
    ? flat.includes(` ${keyword} `)
    : words.some((w) => w.startsWith(keyword))
}

export function getAnswer(question) {
  const prepared = prepare(question)

  let best = null
  let bestScore = 0
  for (const item of answers) {
    const score = item.keywords.filter((k) => hasKeyword(prepared, k)).length
    if (score > bestScore) {
      best = item
      bestScore = score
    }
  }
  if (best) return { kind: 'answer', text: best.text, list: best.list }

  const inScope = prepared.words.some(
    (w) => topicWords.includes(w) || topicStems.some((s) => w.startsWith(s))
  )
  if (inScope) return { kind: 'fallback', text: fallbackText }
  return { kind: 'scope', text: scopeText }
}