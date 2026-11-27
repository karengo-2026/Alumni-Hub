import { beforeEach, expect, test, vi } from 'vitest'
import express from 'express'
import request from 'supertest'
import * as db from '../../db/lessons.ts'
import lessonsRouter from '../lessons.ts'
import type { Lesson } from '../../../models/lesson.ts'

// Replace database functions with mocks for these route tests.
vi.mock('../../db/lessons.ts')

// Create a small Express app using our real lessons router.
const app = express()
app.use('/api/v1/lessons', lessonsRouter)

// Reset mock behaviour and call history before each test.
beforeEach(() => {
  vi.resetAllMocks()
})

test('GET search returns matching lessons with status 200', async () => {
  // Arrange: prepare the answer our mock database will return.
  const lessons: Lesson[] = [
    {
      id: 1,
      unitId: 2,
      lessonNumber: 1,
      name: 'React components',
      description: 'Build reusable interfaces',
      source: 'handbook',
      handbookUrl: null,
      codeFromClassUrl: null,
    },
  ]

  vi.mocked(db.searchLessons).mockResolvedValue(lessons)

  // Act: send a request through the real route.
  const response = await request(app)
    .get('/api/v1/lessons/search')
    .query({ q: 'React' })

  // Assert: check the database call and HTTP response.
  expect(db.searchLessons).toHaveBeenCalledWith('React')
  expect(response.status).toBe(200)
  expect(response.body).toEqual(lessons)
})

test('GET search rejects a missing search term', async () => {
  // Act: send a request without ?q=...
  const response = await request(app).get('/api/v1/lessons/search')

  // Assert: the route explains what is missing.
  expect(response.status).toBe(400)
  expect(response.body).toEqual({
    message: 'Provide a search term.',
  })

  // The invalid request should not reach the database.
  expect(db.searchLessons).not.toHaveBeenCalled()
})
