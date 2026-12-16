import { useState } from 'react'
import { Link, NavLink, useMatch } from 'react-router'
import { useUnit, useUnits } from '../hooks/useUnits.ts'
import type { Unit } from '../../models/unit.ts'
import LessonSearchForm from './LessonSearchForm.tsx'

// Helper function ai guided:
function SidebarLessons({ unitId }: { unitId: number }) {
  const { data: unit } = useUnit(unitId)

  return (
    <ul>
      {unit?.lessons.map((lesson) => (
        <li key={lesson.id}>
          <NavLink
            to={`/lessons/${lesson.id}`}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <span className="lesson-num">
              {/* Pad single-digit lesson numbers with a leading zero, e.g. 01 */}
              {String(lesson.lessonNumber).padStart(2, '0')}
            </span>
            {lesson.name}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

// Helper function ai guided:
function SidebarUnit({ unit }: { unit: Unit }) {
  const match = useMatch('/units/:unitId/*')
  const exactMatch = useMatch('/units/:unitId')

  const isActive =
    match?.params.unitId === String(unit.id) ||
    exactMatch?.params.unitId === String(unit.id)

  const [open, setOpen] = useState(false)

  const barOpened = isActive || open

  return (
    <li>
      <div className={isActive ? 'side-unit-row active' : 'side-unit-row'}>
        <button
          type="button"
          className="side-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={barOpened}
          aria-label={`${barOpened ? 'Collapse' : 'Expand'} Unit ${unit.number}`}
        >
          {barOpened ? '▾' : '▸'}
        </button>
        <Link to={`/units/${unit.id}`} className="flex flex-col">
          <span className="side-unit">Unit {unit.number}</span>
          <span>{unit.name}</span>
        </Link>
      </div>
      {open && <SidebarLessons unitId={unit.id} />}
    </li>
  )
}

function Sidebar() {
  const { data: units } = useUnits()

  return (
    <nav className="sidebar">
      <Link to="/" className="side-brand">
        <span className="side-logo">A</span>
        <span>
          <strong>Alumni Hub</strong>
          <small>Kārengo Collective</small>
        </span>
      </Link>

      <LessonSearchForm />

      <h2 className="label">Course units</h2>
      <ul>
        {units?.map((unit) => (
          <SidebarUnit key={unit.id} unit={unit} />
        ))}
      </ul>

      <div className="side-nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/resources">
          Resources & guides <small>43</small>
        </NavLink>
      </div>
    </nav>
  )
}

export default Sidebar
