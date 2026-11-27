import { useEffect } from 'react'
import { Resource } from '../../models/resource'

interface Props {
  onClose: () => void
  resource: Resource
}

export default function ResourcePanel({ onClose, resource }: Props) {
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
      <div className="z-9999 fixed inset-y-0 right-0 flex w-1/2 flex-col overflow-y-auto bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 rounded-full p-2"
        >
          X
        </button>
        <p key={resource.id}></p>
        <iframe
          src={resource.url}
          title={resource.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    </div>
  )
}
