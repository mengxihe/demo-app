import { describe, it, expect } from 'vitest'
import { revenue, totalRevenue } from './data.js'

// These pass whether or not the chart renders — the chart bug is purely
// visual, so the test suite stays green and only a screenshot catches it.
describe('revenue data', () => {
  it('has twelve months', () => {
    expect(revenue).toHaveLength(12)
  })

  it('totals the monthly figures', () => {
    const sum = revenue.reduce((s, m) => s + m.revenue, 0)
    expect(totalRevenue).toBe(sum)
  })
})
