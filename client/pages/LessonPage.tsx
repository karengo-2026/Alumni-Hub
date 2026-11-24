import { useParams } from 'react-router'
import { useLesson } from '../hooks/useLesson'
import { useState } from 'react'

//New type for "ActivePanel"
type ActivePanel =
  { type: 'lesson'; id: number } | { type: 'lecture'; id: number } | { type: 'handbook'; id: number} | null

export function LessonPage() {
  const { id } = useParams()

  const { data: lessons, isLoading, error } = useLesson(Number(id))

  //useState
  const [activePanel, setActivePanel] = useState<ActivePanel>(null)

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

  // Log unsued varibles
  console.log(currentLectures)
  console.log(currentResources)
  console.log(activePanel)
  console.log(setActivePanel)

  return (
    <>
      <h1>{`${currentLesson.lessonNumber} ${currentLesson.name}`}</h1>
      <div>
        <h3>Student Handbook</h3>
        //button to activate side panel //onClick function to set state
        //conditional rendering the panels
        <button onClick={() => setActivePanel({type: 'lesson', id: currentLesson.id})}>
          <h4>{`${currentLesson.name}`}</h4>
        </button>
      </div>
    </>
  )
}

export default LessonPage
