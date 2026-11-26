import { afterAll, beforeAll, expect, test } from 'vitest'
import connection from '../connection.ts'
import { searchLessons } from '../lessons.ts'

// Create the tables in our test database.
beforeAll(async () => {
  await connection.migrate.latest()
})

// Close the database connection when testing finishes.
afterAll(async () => {
  await connection.destroy()
})

test('finds lessons by name', async () => {
  // Arrange: create a unit for our lessons.
  await connection('units').insert({
    id: 1,
    number: '01',
    name: 'Test unit',
  })

  // Arrange: create one matching and one unrelated lesson.
  await connection('lessons').insert([
    {
      id: 1,
      unit_id: 1,
      lesson_number: 1,
      name: 'React components',
    },
    {
      id: 2,
      unit_id: 1,
      lesson_number: 2,
      name: 'SQL joins',
    },
  ])

  // Act: run our real database search.
  const results = await searchLessons('React')

  // Assert: only the matching lesson is returned.
  expect(results.map((lesson) => lesson.name)).toEqual(['React components'])
})

test('finds lessons by description', async () => {
  // Arrange: create a separate unit and lesson for this test.
  await connection('units').insert({
    id: 2,
    number: '02',
    name: 'Another test unit',
  })

  await connection('lessons').insert({
    id: 3,
    unit_id: 2,
    lesson_number: 1,
    name: 'Custom hooks',
    description: 'Reuse stateful logic',
  })

  // Act: search for text found only in the description.
  const results = await searchLessons('stateful')

  // Assert: the lesson is found despite its name not matching.
  expect(results.map((lesson) => lesson.name)).toEqual(['Custom hooks'])
})

test('returns no lessons when nothing matches', async () => {
  // Arrange: choose text absent from our test lessons.
  const term = 'penguin'

  // Act: search for that text.
  const results = await searchLessons(term)

  // Assert: no matching lessons are returned.
  expect(results).toEqual([])
})

test('returns no lessons for a spaces-only search', async () => {
  const results = await searchLessons('   ')

  expect(results).toEqual([])
})
