// Import functions from our app and packages
import { useState } from 'react'
import { useParams } from 'react-router'
import { useLesson } from '../hooks/useLesson'

//New type for "ActivePanel"
type ActivePanel =
  | { type: 'lesson'; id: number }
  | { type: 'lecture'; id: number }
  | { type: 'handbook'; id: number }
  | null

export function LessonPage() {
  // our identifier for useParams
  const { id } = useParams()

  // useLesson hook query for our states of rendering data
  const { data: lessons, isLoading, error } = useLesson(Number(id))

  // useState for panel states
  const [activePanel, setActivePanel] = useState<ActivePanel>(null)

  // Show the user our data is loading
  if (isLoading) {
    return <p>Loading....</p>
  }

  // Check if there are errors
  if (error) {
    return <p> {error.message}</p>
  }

  // Check if lessons are found
  if (!lessons) {
    return <p>No lessons found</p>
  }

  // Declare lesson property varibles 
  const currentLesson = lessons.lesson
  const currentLectures = lessons.lectures
  const currentResources = lessons.resources

  // Log unsued varibles
  console.log(currentLectures)
  console.log(currentResources)
  console.log(activePanel)
  console.log(setActivePanel)

  // Return information and buttons to the user
  return (
    <>
      <h1>{`${currentLesson.lessonNumber} ${currentLesson.name}`}</h1>
      <div>
        <h3>Student Handbook</h3>
        {/* Button to activate side panel and onClick property to set state*/}
        <button
          onClick={() =>
            setActivePanel({ type: 'lesson', id: currentLesson.id })
          }
        >
          {`${currentLesson.name}`}
        </button>
        {/* Conditional rendering the Lecute and Resource panels*/}
      </div>
    </>
  )
}

// Export LessonPage to use across our app 
export default LessonPage
