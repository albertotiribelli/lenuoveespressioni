import { classifyDate } from '@/lib/classifyDate'

// Fixed reference point: 2024-06-15, nearCutoff = 2024-08-14 (+60 days)
const TODAY = '2024-06-15'
const NEAR_CUTOFF = '2024-08-14'

describe('classifyDate', () => {
  it('classifies a date in the next 30 days as near', () => {
    expect(classifyDate('2024-07-10', TODAY, NEAR_CUTOFF)).toBe('near')
  })

  it('classifies a date more than 60 days out as far', () => {
    expect(classifyDate('2024-09-01', TODAY, NEAR_CUTOFF)).toBe('far')
  })

  it('classifies a date in the past as past', () => {
    expect(classifyDate('2024-06-14', TODAY, NEAR_CUTOFF)).toBe('past')
  })

  it('classifies today itself as near', () => {
    expect(classifyDate('2024-06-15', TODAY, NEAR_CUTOFF)).toBe('near')
  })

  it('classifies the nearCutoff date itself as near (inclusive)', () => {
    expect(classifyDate('2024-08-14', TODAY, NEAR_CUTOFF)).toBe('near')
  })

  it('classifies the day after nearCutoff as far', () => {
    expect(classifyDate('2024-08-15', TODAY, NEAR_CUTOFF)).toBe('far')
  })

  it('classifies a far-future date as far', () => {
    expect(classifyDate('2099-01-01', TODAY, NEAR_CUTOFF)).toBe('far')
  })

  it('classifies a date well in the past as past', () => {
    expect(classifyDate('2000-01-01', TODAY, NEAR_CUTOFF)).toBe('past')
  })
})
