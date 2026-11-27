// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import LessonSearchForm from '../LessonSearchForm.tsx'

// Show the router's current address so our test can inspect it.
function LocationDisplay() {
  const location = useLocation()

  return <p data-testid="location">{location.pathname + location.search}</p>
}

afterEach(() => {
  cleanup()
})

test('submits trimmed search text through the sidebar form', async () => {
  const user = userEvent.setup()

  // Arrange: render the real form inside a test router.
  render(
    <MemoryRouter>
      <LessonSearchForm />
      <LocationDisplay />
    </MemoryRouter>,
  )

  // Act: type a search with surrounding spaces and submit.
  await user.type(
    screen.getByRole('searchbox', { name: 'Search lessons' }),
    '  React  ',
  )
  await user.click(screen.getByRole('button', { name: 'Search' }))

  // Assert: the form navigates using the cleaned search text.
  expect(screen.getByTestId('location').textContent).toBe('/search?q=React')
})
