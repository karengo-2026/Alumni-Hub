// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from '../../pages/Home.tsx'
import { MemoryRouter } from 'react-router'
import { useUnits } from '../../hooks/useUnits.ts'

// describe('Home', () => {
//   it('renders the home page text', () => {
//     // Arrange
//     const expectedHeadingOne = 'Kia Ora'

//     // Act
//     render(<Home />)

//     // Assert
//     const headingOne = screen.getByText(expectedHeadingOne, { exact: true })
//     expect(headingOne.tagName).toBe('H1')
//   })
// })

// Replace the real hooks with fakes we control
vi.mock('../../hooks/useUnits.ts')

const fakeUnits = [
  { id: 1, number: '01', name: 'JavaScript Fundamentals' },
  { id: 2, number: '02', name: 'Client-Side Rendering' },
]

describe('Home', () => {
  it('shows the welcome heading and a tile for each unit', () => {
    // Arrange
    vi.mocked(useUnits).mockReturnValue({
      data: fakeUnits,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useUnits>)

    // Act
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    )

    // Assert
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toBe('Kia ora!')
    expect(screen.getByText('JavaScript Fundamentals')).toBeTruthy()
    expect(screen.getByText('Client-Side Rendering')).toBeTruthy()
  })
})
