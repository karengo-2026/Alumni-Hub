import { useEffect } from 'react'
import { Lesson } from '../../models/lesson'

interface Props {
  onClose: () => void
  lesson: Lesson
}

export default function LessonPanel({ onClose, lesson }: Props) {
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
      <p key={lesson.id}>{lesson.name}</p>
      {lesson.handbookUrl !== null && (
        <iframe
          src={lesson.handbookUrl}
          title={lesson.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full"
        />
      )}
    </div>
  )
}
