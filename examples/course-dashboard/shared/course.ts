export interface Course {
  id: string
  title: string
  completed: number
  total: number
}

function isCourse(value: unknown): value is Course {
  if (!value || typeof value !== 'object') return false
  const row = value as Partial<Course>
  return typeof row.id === 'string' && row.id.trim().length > 0
    && typeof row.title === 'string' && row.title.trim().length > 0
    && typeof row.total === 'number' && Number.isInteger(row.total) && row.total > 0
    && typeof row.completed === 'number' && Number.isInteger(row.completed)
    && row.completed >= 0 && row.completed <= row.total
}

export function parseCourses(input: unknown): Course[] {
  if (!Array.isArray(input) || !input.every(isCourse)) {
    throw new Error('Invalid course data')
  }
  return input
}
