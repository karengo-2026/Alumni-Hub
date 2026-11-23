import { useEffect, type ReactNode } from 'react'
import { Resource } from '../../models/resource'

interface Props {
  onClose: () => void
  children: ReactNode
  resources: Resource[]
}

export default function HandbookPanel({ onClose, children, resources }: Props) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div className="panels relative ml-auto">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 z-10 rounded-full p-2"
      >
        X
      </button>
      {resources.map((resource) => (
        <p key={resource.id}>{resource.title}</p>
      ))}
      {children}
    </div>
  )
}
