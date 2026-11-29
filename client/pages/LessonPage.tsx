// Import functions from our app and packages
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { useLesson } from '../hooks/useLesson'
import LecturePanel from '../components/LecturePanel'
import HandbookPanel from '../components/ResourcePanel'
import LessonPanel from '../components/LessonPanel'

//New type for "ActivePanel"
type ActivePanel =
  | { type: 'lesson'; id: number }
  | { type: 'lecture'; id: number }
  | { type: 'resource'; id: number }
  | null

export function LessonPage() {
  // our identifier for useParams
  const { id } = useParams()

  // useLesson hook query for our states of rendering data
  const { data: lessons, isLoading, error } = useLesson(Number(id))

  //-----------------------------------------------------------------------------------Hannah Addition Sam + Josh to check ----------------------------
  // Remember this lesson for "Continue where you left off" (this browser only)
  useEffect(() => {
    if (lessons) {
      localStorage.setItem('lastLessonId', String(lessons.lesson.id))
    }
  }, [lessons])
  //-----------------------------------------------------------------------------------Hannah Addition Sam + Josh to check ----------------------------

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
  const currentUnit = lessons.unit

  // Find selectedLecture
  const selectedLecture = currentLectures.find(
    (lecture) =>
      activePanel?.id === lecture.id && activePanel?.type === 'lecture',
  )

  // Find selectedResource
  const selectedResource = currentResources.find(
    (resource) =>
      activePanel?.id === resource.id && activePanel?.type === 'resource',
  )

  // Return information and buttons to the user
  return (
    <div className="page">
      <span className="crumb">
        {/* <span className="lesson-num">{currentLesson.lessonNumber}</span> */}
        <Link to="/">Home</Link>
        <span> / </span>
        <Link to={`/units/${currentUnit.id}`}>
          Unit {currentUnit.number}: {currentUnit.name}
        </Link>
        <span> / </span>
        <span>{String(currentLesson.lessonNumber).padStart(2, '0')}</span>
      </span>
      <h1>{`${currentLesson.name}`}</h1>
      <div>
        <div>
          <p className="description">{currentLesson.description}</p>
        </div>
      </div>
      <div>
        {/* Lesson */}
        {currentLesson.handbookUrl !== null && (
          <div className="card">
            <h3>Student Handbook</h3>
            {/* Button to activate side panel and onClick property to set state*/}
            <button
              onClick={() =>
                setActivePanel({ type: 'lesson', id: currentLesson.id })
              }
              className="row"
            >
              <span className="pill bg-yellow mr-3">Handbook</span>
              <span className="row-title">{`${currentLesson.name}`}</span>
              <span className="row-description">View it here →</span>
            </button>
          </div>
        )}
        {/* Conditional rendering the Lecute and Resource panels*/}
      </div>
      {/* Lectures */}
      {currentLectures.length !== 0 && (
        <div className="card">
          <h3>Lectures</h3>
          {currentLectures.map((lecture) => (
            // <div key={lecture.id} className="row">
            <button
              onClick={() =>
                setActivePanel({
                  type: 'lecture',
                  id: lecture.id,
                })
              }
              key={lecture.id}
              className="row"
            >
              <span className="pill bg-lilac mr-3">Video</span>
              <span className="row-title">{lecture.title}</span>
              <span className="row-description">View it here →</span>
            </button>
            // </div>
          ))}
        </div>
      )}

      {/* Code from Class */}
      {currentLesson.codeFromClassUrl !== null && (
        <div className="card">
          <h3>Code from Class</h3>
          <a
            href={currentLesson.codeFromClassUrl}
            className="row"
            target="_blank"
          >
            <span className="pill mr-3 bg-black text-white">Code</span>
            <span className="row-title">{`${currentLesson.name}`}</span>
            <span className="row-description">View it here →</span>
          </a>
        </div>
      )}

      {/* Resources */}
      {currentResources.length !== 0 && (
        <div className="card">
          <h3>Extra Resources</h3>
          {currentResources.map((resource) => (
            <div key={resource.id}>
              {resource.type === 'Docs' ? (
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row"
                >
                  {/* <span className="pill bg-green mr-3 text-black"> */}
                  <span className={`pill pill-${resource.type.toLowerCase()}`}>
                    {resource.type}
                  </span>
                  <span className="row-title">{resource.title}</span>
                  <span className="row-description">View it here →</span>
                </a>
              ) : (
                <button
                  onClick={() =>
                    setActivePanel({
                      type: 'resource',
                      id: resource.id,
                    })
                  }
                  className="row"
                >
                  {/* <span className="pill bg-green mr-3 text-black"> */}
                  <span className={`pill pill-${resource.type.toLowerCase()}`}>
                    {resource.type}
                  </span>
                  <span className="row-title">{resource.title}</span>
                  <span className="row-description">View it here →</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
      {/* Conditional Lecture Panel Rendering */}
      {activePanel?.type === 'lecture' && selectedLecture && (
        <LecturePanel
          lecture={selectedLecture}
          lesson={currentLesson}
          onClose={() => setActivePanel(null)}
          lectures={currentLectures}
          onSelectedLecture={(id) =>
            setActivePanel({ type: 'lecture', id: id })
          }
        />
      )}
      {/* Conditional Resource Panel Rendering*/}
      {activePanel?.type === 'resource' && selectedResource && (
        <HandbookPanel
          resource={selectedResource}
          lesson={currentLesson}
          onClose={() => setActivePanel(null)}
        />
      )}
      {/* Conditional Lesson Panel Rendering */}
      {activePanel?.type === 'lesson' && (
        <LessonPanel
          lesson={currentLesson}
          onClose={() => setActivePanel(null)}
        />
      )}
    </div>
  )
}

// Export LessonPage to use across our app
export default LessonPage
