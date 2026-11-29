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
    <section className="page" aria-labelledby="search-heading">
      <h1 id="search-heading">Search</h1>

      {term === '' ? (
        <p className="description">
          Enter a lesson name or description in the sidebar search.
        </p>
      ) : (
        <div className="card">
          <h2>Lessons matching “{term}”</h2>
          <p>{lessons?.length ?? 0} lessons found.</p>

          {/* Display each matching lesson as a link to its page. */}
          {lessons?.length === 0 ? (
            <div>
              <p role="status">No lessons match your search.</p>
              <Link to="/" className="btn mt-3">
                Return home
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {lessons?.map((lesson) => (
                <li key={lesson.id}>
                  <Link to={`/lessons/${lesson.id}`} className="row">
                    <span className="row-title flex-none">{lesson.name}</span>
                    <span className="row-description min-w-0 flex-1 truncate">
                      {lesson.description}
                    </span>
                    <span className=" bg-mint row-description line-clamp-2 max-w-sm">
                      View lesson →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
