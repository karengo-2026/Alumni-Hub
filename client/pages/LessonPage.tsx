import { useParams } from 'react-router'
import { useLesson } from '../hooks/useLesson'
import LecturePanel from '../components/LecturePanel'
import HandbookPanel from '../components/HandbookPanel'

export function LessonPage() {
  const { id } = useParams()

  const { data: lessons, isLoading, error } = useLesson(Number(id))

  if (isLoading) {
    return <p>Loading....</p>
  }

  if (error) {
    return <p> {error.message}</p>
  }

  if (!lessons) {
    return <p>No lessons found</p>
  }

  const currentLesson = lessons.lesson
  const currentLectures = lessons.lectures
  const currentResources = lessons.resources

  return (
    <>
      {/* Hard coded into return for now - LecturePanel */}
      <LecturePanel lectures={currentLectures} onClose={() => {}}>
        <p>{currentLesson.name}</p>
      </LecturePanel>
      {/* Hard coded into return for now - HandbookPanel */}
      <HandbookPanel resources={currentResources} onClose={() => {}}>
        <p>{currentLesson.name}</p>
      </HandbookPanel>
    </>
  )
}

export default LessonPage
