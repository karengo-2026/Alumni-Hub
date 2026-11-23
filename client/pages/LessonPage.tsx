import { useParams } from 'react-router'
import { useLesson } from '../hooks/useLesson'
import { useState } from 'react'

//New type for "ActivePanel"
type ActivePanel =
  { type: 'handbook'; id: number } | { type: 'lecture'; id: number } | null

export function LessonPage() {
  const { id } = useParams()

  const { data: lessons, isLoading, error } = useLesson(Number(id))

  //useState
  const [activePanel, setActivePanel] = useState<ActivePanel>(null)

  //onClick function to set state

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

  console.log(currentLesson)
  console.log(currentLectures)
  console.log(currentResources)

  return (
    <>
      //Conditional rendering based on state - lecture
      {activePanel?.type === 'lecture' && setActivePanel}
      //Conditional rendering based on state - handbook
    </>
  )
}

export default LessonPage
