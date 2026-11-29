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
      <div aria-hidden="true" className="fixed inset-0 bg-black/50" />
      <div className="z-9999 fixed inset-y-0 right-0 flex w-1/2 flex-col overflow-hidden bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-200 px-4 py-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Handbook
            </p>
            <h2 className="wrap-break-word text-lg font-semibold">
              {lesson.name}
            </h2>
            <p className="text-sm text-gray-600">
              Unit {lesson.unitId} · Lesson {lesson.lessonNumber}
            </p>

            {/* Open student handbook externally
            <div>
              {lesson.handbookUrl && (
                <a
                  href={lesson.handbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-700 underline hover:text-blue-900"
                >
                  Open in the Student Handbook↗
                </a>
              )}
            </div> */}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full p-2"
          >
            X
          </button>
        </div>
        <div className="bg-grey min-h-0 flex-1 overflow-y-auto p-8">
          <p key={lesson.id}></p>
          {lesson.handbookUrl !== null && (
            <iframe
              src={lesson.handbookUrl}
              title={lesson.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          )}
        </div>
      </div>
    </div>
  )
}
