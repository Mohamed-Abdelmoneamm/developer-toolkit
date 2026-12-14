import type { Course } from '../../shared/course'

export default defineEventHandler(() => [
  { id: 'vue', title: 'Vue components', completed: 3, total: 4 },
  { id: 'rtl', title: 'تصميم واجهات الويب', completed: 0, total: 6 },
] satisfies Course[])
