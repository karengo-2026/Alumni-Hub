import { Link, useSearchParams } from 'react-router'
import { useSearchLessons } from '../hooks/useSearchLessons.ts'

export default function SearchPage() {
  // Read the search text from the browser's URL.
  const [searchParams] = useSearchParams()
  const term = (searchParams.get('q') ?? '').trim()

  // Ask our hook for matching lessons and the request status.
  const { data: lessons, isPending, isError } = useSearchLessons(term)

  // Only show loading or errors when there is search text.
  if (term !== '' && isPending) {
    return <p role="status">Searching lessons…</p>
  }

  if (term !== '' && isError) {
    return <p role="alert">Unable to search lessons. Please try again.</p>
  }

  return (
    <section aria-labelledby="search-heading">
      <h1 id="search-heading">Search</h1>

      {term === '' ? (
        <p>Enter a lesson name or description in the sidebar search.</p>
      ) : (
        <div>
          <p>Lessons matching “{term}”</p>
          <p>{lessons?.length ?? 0} lessons found.</p>

          {/* Display each matching lesson as a link to its page. */}
          {lessons?.length === 0 ? (
            <p role="status">No lessons match your search.</p>
          ) : (
            <ul>
              {lessons?.map((lesson) => (
                <li key={lesson.id}>
                  <Link to={`/lessons/${lesson.id}`}>{lesson.name}</Link>
                  <p>{lesson.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
