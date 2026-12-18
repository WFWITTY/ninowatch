import { useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [message, onClose])

  if (!message) return null

  return (
    <div
      role="status"
      className="fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ocean px-5 py-3 text-sm font-medium text-white shadow-lg md:bottom-8"
    >
      <CheckCircle2 size={18} aria-hidden="true" />
      {message}
    </div>
  )
}