import { Link } from 'react-router'
import { useUnits } from '../hooks/useUnits.ts'
import { useLesson } from '../hooks/useLesson.ts'

// Placeholder until the resources PR is merged into main.
// Then delete this and use: const { data: resources } = useResources()
const resources = [
  {
    id: 1,
    unit_id: null,
    type: 'Challenges',
    title: 'Karengo Git Hub: Challenges + Projects',
    url: 'https://github.com/karengo-2026',
  },
  {
    id: 2,
    unit_id: null,
    type: 'Handbook',
    title: 'Deployment Guides',
    url: 'https://student-handbook.devacademy.life/guides/deploying',
  },

  {
    id: 3,
    unit_id: null,
    type: 'Cheat Sheet',
    title: 'Git Cheat Sheet',
    url: 'https://git-scm.com/cheat-sheet',
  },

  {
    id: 4,
    unit_id: null,
    type: 'Cheat Sheet',
    title: 'Get started with Tailwind CSS',
    url: 'https://tailwindcss.com/docs/installation/using-vite',
  },
]

// Placeholder until we track the last lesson viewed (stretch goal: localStorage)
// const lastLesson = {
//   unitId: 1,
//   unitNumber: '01',
//   unitName: 'JavaScript Fundamentals',
//   lessonNumber: 2,
//   name: 'Git and GitHub',
//   description: 'Version control for the whole project, every folder and file.',
// }

// First lesson in the seed (01 Pair Programming), for first-time visitors
const FIRST_LESSON_ID = 1

export default function Home() {
  const { data: units, isPending, isError } = useUnits()

  // The last lesson opened in this browser (saved by LessonPage)
  const saved = localStorage.getItem('lastLessonId')
  const savedId = saved ? Number(saved) : null
  const { data: last } = useLesson(savedId ?? FIRST_LESSON_ID)

  if (isPending) return <p>Loading…</p>
  if (isError) return <p>Couldn't load the units</p>

  const lastLesson = last?.lesson
  const lastUnit = units.find((unit) => unit.id === lastLesson?.unitId)

  return (
    <div className="page">
      <h1>Kia ora!</h1>
      <p className="description">
        Every bootcamp lesson in one place, with its handbook page, lectures and
        code from class.
      </p>

      {lastLesson && (
        <section className="hero">
          <span className="hero-number" aria-hidden="true">
            {String(lastLesson.lessonNumber).padStart(2, '0')}
          </span>

          <span className="label text-lilac">
            {savedId ? 'Continue where you left off' : 'Start here'}
          </span>

          <h2>
            {String(lastLesson.lessonNumber).padStart(2, '0')} {lastLesson.name}
          </h2>
          {lastUnit && (
            <span className="crumb">
              Unit {lastUnit.number} · {lastUnit.name}
            </span>
          )}
          {lastLesson.description && <p>{lastLesson.description}</p>}

          <Link
            to={`/lessons/${lastLesson.lessonNumber}`}
            className="btn btn-primary"
          >
            {savedId ? 'Resume →' : 'Start →'}
          </Link>
        </section>
      )}

      <section className="card">
        <h2>Course units</h2>
        <div className="tiles">
          {units.map((unit) => (
            <Link key={unit.id} to={`/units/${unit.id}`} className="tile">
              <span className="crumb">Unit {unit.number}</span>
              <h3>{unit.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2>Quick Links</h2>
          <Link to="/resources">View all resourses</Link>
        </div>

        {resources.map((resource) => (
          <a
            key={resource.id}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="row"
          >
            <span className={`pill pill-${resource.type.toLowerCase()}`}>
              {resource.type}
            </span>
            <span className="row-title">{resource.title}</span>
            <span className="row-description">Read it here →</span>
          </a>
        ))}
      </section>
    </div>
  )
}
