import { useState } from 'react'

const KEY = 'ninowatch-completed'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export function useCompletedLessons() {
  const [completed, setCompleted] = useState(load)

  function toggle(id) {
    setCompleted((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }

  return { completed, toggle }
}