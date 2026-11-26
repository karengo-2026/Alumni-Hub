// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Home from '../../pages/Home.tsx'

// Fake the hooks so Home can render without a server
vi.mock('../../hooks/useUnits.ts', () => ({
  useUnits: () => ({ data: [], isPending: false, isError: false }),
}))
vi.mock('../../hooks/useLesson.ts', () => ({
  useLesson: () => ({ data: undefined }),
}))

describe('Home', () => {
  it('shows the Kia ora! heading', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    )

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toBe('Kia ora!')
  })
})
