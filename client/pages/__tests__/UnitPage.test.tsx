// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import UnitPage from '../../pages/UnitPage.tsx'
import { useUnit } from '../../hooks/useUnits.ts'

// Replace the real hooks with fakes we control
vi.mock('../../hooks/useUnits.ts')

const fakeUnit = {
  id: 1,
  number: '01',
  name: 'JavaScript Fundamentals',
  lessons: [
    { id: 1, lessonNumber: 1, name: 'Pair Programming', description: null },
    { id: 2, lessonNumber: 2, name: 'Git and GitHub', description: null },
  ],
}

describe('UnitPage', () => {
  it('shows the unit title and lesson names', () => {
    // Arrange
    vi.mocked(useUnit).mockReturnValue({
      data: fakeUnit,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useUnit>)

    // Act
    render(
      <MemoryRouter initialEntries={['/units/1']}>
        <Routes>
          <Route path="/units/:unitId" element={<UnitPage />} />
        </Routes>
      </MemoryRouter>,
    )

    // Assert
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toBe('Unit 01: JavaScript Fundamentals')
    expect(screen.getByText('Pair Programming')).toBeTruthy()
    expect(screen.getByText('Git and GitHub')).toBeTruthy()
  })
})
