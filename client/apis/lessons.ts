import type { Lesson, LessonInformation } from '../../models/lesson.ts'
import request from 'superagent'

const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getLesson(id: number): Promise<LessonInformation> {
  const response = await request.get(`${rootURL}/lessons/${id}`)
  return response.body as LessonInformation
}

// Ask the server for lessons matching the search text.
export async function searchLessons(term: string): Promise<Lesson[]> {
  const response = await request
    .get(`${rootURL}/lessons/search`)
    .query({ q: term })

  // Return the lesson array from the JSON response.
  return response.body as Lesson[]
}
