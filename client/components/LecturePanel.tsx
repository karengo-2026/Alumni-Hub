import { useEffect } from 'react'
import { Lecture } from '../../models/lecture'
import { Lesson } from '../../models/lesson'

interface Props {
  onClose: () => void
  lecture: Lecture
  lesson: Lesson
  lectures: Lecture[]
  onSelectedLecture: (id: number) => void
}

export default function LecturePanel({
  onClose,
  lecture,
  lesson,
  lectures,
  onSelectedLecture,
}: Props) {
  // Escape functionality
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
              Video
            </p>
            <h2 className="wrap-break-word text-lg font-semibold">
              {lecture.title}
            </h2>
            <p className="text-sm text-gray-600">
              Unit {lesson.unitId} · Lesson {lesson.lessonNumber}
            </p>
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
          <p key={lecture.id}></p>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${lecture.youtubeId}`}
            title={lecture.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full"
          />

          {lectures.length > 1 && (
            <div className=" mt-4">
              <h3>Other lectures</h3>
              {lectures.map((lect) => {
                if (lect.id === lecture.id) {
                  return (
                    <div className="row bg-lilac mb-3">
                      <button
                        type="button"
                        onClick={() => onSelectedLecture(lect.id)}
                        // className="absolute right-3 top-3 z-10 rounded-full p-2"
                      >
                        <span className="pill bg-lilac mr-3">Video</span>
                        {lect.title}
                      </button>
                    </div>
                  )
                } else {
                  return (
                    <div className="row mb-3">
                      <button
                        type="button"
                        onClick={() => onSelectedLecture(lect.id)}
                        // className="absolute right-3 top-3 z-10 rounded-full p-2"
                      >
                        <span className="pill bg-yellow mr-3">Video</span>
                        {lect.title}
                      </button>
                    </div>
                  )
                }
              })}
            </div>
          )}
        </div>
        {/* Footer */}
        {lecture.youtubeId && (
          <div className=" mb-3 mt-3 text-center ">
            <a
              href={`https://www.youtube.com/watch?v=${lecture.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className=" text-sm font-medium no-underline"
            >
               <div className="text-red-600">Open in YouTube ↗</div>
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
