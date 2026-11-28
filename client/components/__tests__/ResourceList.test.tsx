// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import type { Resource } from '../../../models/resource.ts'
import ResourceList from '../ResourceList.tsx'

afterEach(cleanup)

test('renders an ordinary resource as an external link', () => {
  const resource: Resource = {
    id: 2,
    unitId: null,
    type: 'Docs',
    title: 'Example documentation',
    url: 'https://example.com/docs',
    addedBy: null,
    description: null,
  }

  render(<ResourceList resources={[resource]} />)

  const link = screen.getByRole('link', {
    name: /Example documentation/,
  })

  expect(link.getAttribute('href')).toBe(resource.url)
  expect(link.getAttribute('target')).toBe('_blank')
  expect(link.getAttribute('rel')).toBe('noopener noreferrer')

  expect(
    screen.queryByRole('button', { name: /Example documentation/ }),
  ).toBeNull()
})
