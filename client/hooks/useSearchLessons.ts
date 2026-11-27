import { useQuery } from '@tanstack/react-query'
import { searchLessons } from '../apis/lessons.ts'

// Fetch matching lessons when there is search text.
export function useSearchLessons(term: string) {
  const searchTerm = term.trim()

  return useQuery({
    queryKey: ['lessons', 'search', searchTerm],
    queryFn: () => searchLessons(searchTerm),
    enabled: searchTerm !== '',
  })
}
