export type DateTier = 'past' | 'near' | 'far'

// Classifies a date string (YYYY-MM-DD) relative to today and a near/far cutoff (both YYYY-MM-DD).
// - past: before today
// - near: today through nearCutoff (inclusive)
// - far: after nearCutoff
export function classifyDate(date: string, today: string, nearCutoff: string): DateTier {
  if (date < today) return 'past'
  if (date <= nearCutoff) return 'near'
  return 'far'
}
