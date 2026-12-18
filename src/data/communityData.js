const minutes = (m) => Date.now() - m * 60 * 1000

export const conditionTags = ['Clear', 'Rainy', 'Flooded road', 'Hot', 'Windy', 'Smoky']

export const tagKeys = {
  Clear: 'clear',
  Rainy: 'rainy',
  'Flooded road': 'floodedroad',
  Hot: 'hot',
  Windy: 'windy',
  Smoky: 'smoky',
}

export function timeAgo(timestamp) {
  const mins = Math.max(1, Math.round((Date.now() - timestamp) / 60000))
  if (mins < 60) return `${mins} min ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  const days = Math.round(hours / 24)
  return `${days} ${days === 1 ? 'day' : 'days'} ago`
}

export const initialPosts = [
  {
    id: 1,
    name: 'Amara O.',
    location: 'Lagos',
    createdAt: minutes(25),
    tag: 'Rainy',
    text: 'Steady rain since early morning. Main roads are moving, but side streets near the market are starting to hold water. Leave a bit earlier if you are heading that way.',
    helpful: 18,
    helpedByMe: false,
    comments: [
      { id: 101, name: 'Chika N.', createdAt: minutes(15), text: 'Thanks for the update. Is the bridge still moving?' },
      { id: 102, name: 'Amara O.', createdAt: minutes(10), text: 'Yes, it is moving but slowly. Give yourself extra time.' },
    ],
  },
  {
    id: 10,
    name: 'Samuel D.',
    location: 'Port Harcourt',
    createdAt: minutes(35),
    tag: 'Flooded road',
    text: 'Water is knee deep on the road near the junction. Two bikes stalled. Please do not try to cross it.',
    helpful: 27,
    helpedByMe: false,
    comments: [
      { id: 104, name: 'Hassan Y.', createdAt: minutes(20), text: 'Same on the other side. Stay away until it drains.' },
    ],
  },
]