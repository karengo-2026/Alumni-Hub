import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import connection from '../connection.ts'
import * as db from '../units.ts'

// Build the tables once, reset the data before every test, close at the end
beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('getAllUnits', () => {
  it('returns all units ordered by number', async () => {
    const units = await db.getAllUnits()

    expect(units).toHaveLength(6)
    expect(units[0].number).toBe('01')
    expect(units[5].number).toBe('06')
  })
})

describe('getUnitById', () => {
  it('returns the unit with its lessons', async () => {
    const unit = await db.getUnitById(1)

    expect(unit?.name).toBe('JavaScript Fundamentals')
    expect(unit?.lessons).toHaveLength(11)
    expect(unit?.lessons[0].name).toBe('Pair Programming')
  })
})
