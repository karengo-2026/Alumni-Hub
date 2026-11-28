import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

export default function LessonSearchForm() {
  // Remember what the user types.
  const [term, setTerm] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Handle navigation ourselves instead of reloading the page.
    event.preventDefault()

    const searchTerm = term.trim()

    // Open the search page with the submitted text in its URL.
    navigate(`/search?q=${encodeURIComponent(searchTerm)}`)
  }

  return (
    <form role="search" onSubmit={handleSubmit}>
      {/* <label className="side-unit" htmlFor="lesson-search">
        Search lessons
      </label> */}
      <input
        id="lesson-search"
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="🔍  Search e.g. 'React'"
        className="mb-3 w-full border-2 p-2"
      />
      {/* <button type="submit" className="btn mt-2">
        Search
      </button> */}
    </form>
  )
}
