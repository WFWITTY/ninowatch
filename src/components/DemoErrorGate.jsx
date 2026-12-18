import { useSearchParams } from 'react-router-dom'
import ErrorState from './ErrorState'

export default function DemoErrorGate({ children }) {
  const [params, setParams] = useSearchParams()

  if (params.get('demo-error')) {
    return (
      <ErrorState
        onRetry={() => {
          const next = new URLSearchParams(params)
          next.delete('demo-error')
          setParams(next, { replace: true })
        }}
      />
    )
  }

  return children
}