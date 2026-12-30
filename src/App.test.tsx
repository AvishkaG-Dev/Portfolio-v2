import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import App from './App'

// Needs a real canvas
vi.mock('./components/Main/Background', () => ({ default: () => null }))

beforeEach(() => localStorage.clear())

test('every menu link points to a section on the page', () => {
  const { container } = render(<App />)
  const links = [...container.querySelectorAll('nav a[href^="#"]')].map(
    (link) => link.getAttribute('href')!
  )
  expect(links).toHaveLength(8)
  for (const href of links) expect(container.querySelector(href)).toBeInTheDocument()
})

test('the theme switch turns light mode on and remembers it', async () => {
  render(<App />)
  await userEvent.click(screen.getByText('Light mode'))
  expect(document.documentElement).toHaveClass('light')
  expect(localStorage.getItem('theme')).toBe('light')
})

test('View All shows the remaining projects', async () => {
  render(<App />)
  expect(screen.queryByText('Tic-Tac-Toe Game')).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'View All Projects' }))
  expect(screen.getByText('Tic-Tac-Toe Game')).toBeInTheDocument()
})

test('the contact form needs a valid email and a message', async () => {
  render(<App />)
  const submit = screen.getByRole('button', { name: 'Submit' })
  await userEvent.type(screen.getByRole('textbox', { name: 'Message' }), 'Hello')
  await userEvent.type(screen.getByRole('textbox', { name: 'Email' }), 'not-an-email')
  expect(submit).toBeDisabled()
  await userEvent.clear(screen.getByRole('textbox', { name: 'Email' }))
  await userEvent.type(screen.getByRole('textbox', { name: 'Email' }), 'me@example.com')
  expect(submit).toBeEnabled()
})
