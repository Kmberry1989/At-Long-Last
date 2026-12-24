import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { activityDefinitions, duelDefinitions } from '../features/session/contentPackData.js'
import { ACTIVITY_PROMPT_VARIANTS } from '../features/session/expandedPromptData.js'
import { ActivityLibrary } from './ActivityLibrary.jsx'

afterEach(cleanup)

describe('ActivityLibrary', () => {
  it('lists the source registries without changing their rotation', () => {
    render(<ActivityLibrary />)

    expect(screen.getByText(`${activityDefinitions.length + duelDefinitions.length} of ${activityDefinitions.length + duelDefinitions.length} items`)).toBeVisible()
    expect(screen.getByRole('button', { name: 'All formats' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('finds and previews prompt variants beyond the first samples', () => {
    const activity = activityDefinitions.find((definition) => (ACTIVITY_PROMPT_VARIANTS[definition.id] || []).length > 3)
    const prompt = ACTIVITY_PROMPT_VARIANTS[activity.id][3]
    render(<ActivityLibrary />)

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search activities and prompts' }), { target: { value: prompt } })
    fireEvent.click(screen.getByText(activity.label || activity.title))

    expect(screen.getAllByText(prompt)[0]).toBeVisible()
  })

  it('filters by rotation and clears all filters together', () => {
    render(<ActivityLibrary />)
    fireEvent.change(screen.getByRole('combobox', { name: 'Filter by night rotation' }), { target: { value: 'other' } })

    expect(screen.getAllByText('Not in rotation').length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))

    expect(screen.getByRole('combobox', { name: 'Filter by night rotation' })).toHaveValue('all')
    expect(screen.queryByRole('button', { name: 'Clear filters' })).toBeNull()
  })
})
