import { Lecture } from '../../models/lecture.ts'
import type { Lesson } from '../../models/lesson.ts'
import { Unit } from '../../models/unit.ts'
import db from './connection.ts'

export async function getLessonById(id: number): Promise<Lesson | undefined> {
  const result = await db('lessons')
    .where('lessons.id', id)
    .select(
      'id',
      'unit_id as unitId',
      'lesson_number as lessonNumber',
      'name',
      'description',
      'source',
      'handbook_url as handbookUrl',
      'code_from_class_url as codeFromClassUrl',
    )
    .first()

  return result
}

export async function getLecturesByLessonId(
  id: number,
): Promise<Lecture[] | undefined> {
  const result = await db('lectures')
    .where('lectures.lesson_id', id)
    .select(
      'id',
      'lesson_id as lessonId',
      'lecture_number as lectureNumber',
      'title',
      'youtube_id as youtubeId',
      'length',
    )

  return result
}

// Find lessons by their name or description.
export async function searchLessons(term: string): Promise<Lesson[]> {
  // Remove spaces from the beginning and end.
  const searchTerm = term.trim()

  // Return no results if the search text is empty.
  if (searchTerm === '') {
    return []
  }

  // Match the search text anywhere in the name OR description.
  return db('lessons')
    .where('name', 'like', `%${searchTerm}%`)
    .orWhere('description', 'like', `%${searchTerm}%`)
    .select(
      'id',
      'unit_id as unitId',
      'lesson_number as lessonNumber',
      'name',
      'description',
      'source',
      'handbook_url as handbookUrl',
      'code_from_class_url as codeFromClassUrl',
    )
    .orderBy('unit_id')
    .orderBy('lesson_number')
}

export async function getUnitInfoById(id: number): Promise<Unit | undefined> {
  return db('units')
    .where({ id })
    .select(
      'id',
      'number',
      'name'
    )
    .first()
}

export { getResourcesByLessonId } from './resources.ts'
