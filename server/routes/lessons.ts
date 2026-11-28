import express from 'express'
import * as db from '../db/lessons.ts'

const router = express.Router()

// GET /api/v1/lessons/search?q=React
router.get('/search', async (req, res, next) => {
  try {
    // Read the search text from the URL.
    const term = req.query.q

    // Require one search value containing text.
    if (typeof term !== 'string') {
      res.status(400).json({ message: 'Provide a search term.' })
      return
    }

    // Use our existing database function to find matching lessons.
    const lessons = await db.searchLessons(term)

    // Send the matching lessons back as JSON.
    res.json(lessons)
  } catch (err) {
    // Pass unexpected errors to Express error handling.
    next(err)
  }
})

// GET /api/v1/lessons/:id
router.get('/:id', async (_req, res, next) => {
  try {
    const id = Number(_req.params.id)
    const lesson = await db.getLessonById(id)

    if (!lesson) {
      return res.sendStatus(404)
    }

    const resources = await db.getResourcesByLessonId(id)
    const lectures = await db.getLecturesByLessonId(id)
    const unit = await db.getUnitInfoById(lesson.unitId)

    res.json({
      lesson: lesson,
      resources: resources,
      lectures: lectures,
      unit: unit,
    })
  } catch (err) {
    next(err)
  }
})

export default router
