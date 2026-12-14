# Build a course dashboard with Vue 3 and TypeScript

A course listing needs to handle slow requests, invalid progress values and mixed Arabic and English titles. This example uses a local REST endpoint, a typed Vue component, Pinia for bookmarks and Tailwind CSS for responsive layout. Nuxt renders the initial list on the server.

## Run the example

Start in a new, empty practice directory with Node.js 24 and npm. The toolkit's Bash utilities don't require these packages.

```sh
npm init -y
npm pkg set type=module
printf '%s\n' '{"extends":"./.nuxt/tsconfig.json"}' > tsconfig.json
npm install nuxt@4 vue@3 pinia@3 @pinia/nuxt@0.11.3
npm install -D tailwindcss@4 @tailwindcss/vite@4 typescript@5.9 vue-tsc@3
mkdir -p app/assets app/components app/stores server/api shared
```

Create the files below, then run `npx nuxt typecheck` and `npx nuxt dev`. If you already have a Nuxt application, merge the configuration and use the final view inside a page. Keep your existing app entry point.

### `nuxt.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-11-01',
  modules: ['@pinia/nuxt'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
})
```

### `app/assets/main.css`

```css
@import "tailwindcss";
```

## Check REST data before rendering

A type annotation alone cannot check a network response. Reject invalid values at the boundary so the progress element never receives a negative number, an impossible total or a string percentage.

### `shared/course.ts`

```ts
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
```

### `server/api/courses.get.ts`

Nuxt serves this fixture at `/api/courses`. Replace it with your own API adapter when the component is ready.

```ts
import type { Course } from '../../shared/course'

export default defineEventHandler(() => [
  { id: 'vue', title: 'Vue components', completed: 3, total: 4 },
  { id: 'rtl', title: 'تصميم واجهات الويب', completed: 0, total: 6 },
] satisfies Course[])
```

## Keep selection separate from API data

The REST response owns progress. The store holds only the IDs the visitor has saved. The card emits an event so it can also be used on a search page with a different store. Bookmarks reset on a full reload in this example.

### `app/stores/bookmarks.ts`

```ts
import { defineStore } from 'pinia'

export const useBookmarks = defineStore('bookmarks', {
  state: () => ({ ids: [] as string[] }),
  actions: {
    toggle(id: string) {
      const index = this.ids.indexOf(id)
      if (index === -1) this.ids.push(id)
      else this.ids.splice(index, 1)
    },
  },
})
```

### `app/components/CourseCard.vue`

```vue
<script setup lang="ts">
import type { Course } from '../../shared/course'

defineProps<{ course: Course, saved: boolean }>()
const emit = defineEmits<{ toggle: [id: string] }>()
</script>

<template>
  <article class="min-w-0 rounded-xl border border-slate-300 p-5 text-start">
    <h2 class="text-lg font-semibold wrap-anywhere">
      <bdi>{{ course.title }}</bdi>
    </h2>
    <label class="my-4 block">
      <span class="sr-only">{{ course.title }} progress</span>
      <bdi>{{ course.completed }} / {{ course.total }}</bdi>
      <progress class="block w-full accent-indigo-700"
        :value="course.completed" :max="course.total" />
    </label>
    <button type="button" :aria-pressed="saved"
      :aria-label="'Bookmark ' + course.title"
      class="rounded-lg border px-3 py-2 aria-pressed:bg-indigo-700 aria-pressed:text-white focus-visible:outline-2"
      @click="emit('toggle', course.id)">
      {{ saved ? 'Bookmarked' : 'Bookmark' }}
    </button>
  </article>
</template>
```

## Render the first result on the server

### `app/app.vue`

```vue
<script setup lang="ts">
import { parseCourses } from '../shared/course'
import { useBookmarks } from './stores/bookmarks'

const bookmarks = useBookmarks()
const { data, status, error, refresh } = await useFetch('/api/courses', {
  transform: parseCourses,
})

useSeoMeta({
  title: 'Course dashboard',
  description: 'Review course progress and bookmark lessons to revisit.',
})
</script>

<template>
  <main class="mx-auto max-w-4xl p-4 sm:p-8">
    <h1 class="text-2xl font-bold">Course dashboard</h1>
    <p role="status" class="mb-6">{{ bookmarks.ids.length }} bookmarked</p>
    <p v-if="status === 'pending'">Loading courses…</p>
    <div v-else-if="error" role="alert">
      Courses could not be loaded.
      <button type="button" class="underline" @click="refresh()">Try again</button>
    </div>
    <p v-else-if="!data?.length">No courses yet.</p>
    <div v-else class="grid gap-4 sm:grid-cols-2">
      <CourseCard v-for="course in data" :key="course.id"
        :course="course" :saved="bookmarks.ids.includes(course.id)"
        @toggle="bookmarks.toggle" />
    </div>
  </main>
</template>
```

## Test the result

| Try this | Expected result |
| --- | --- |
| View the page source with JavaScript disabled | The title and both course names are present in the HTML. |
| Tab to the first bookmark button and press Space twice | The count goes from 0 to 1 and back. The other card stays unchanged. |
| Set `dir="rtl"` on the main element and use a 360px viewport | Cards stack, text aligns to the right and the numeric order stays intact. For a fully localized page, also translate the labels and set the document language. |
| Change the first course to `completed: 5` with `total: 4` | The error message and retry button replace the list. Restore the fixture before retrying. |
| Return `[]` from the endpoint | The page displays “No courses yet.” |

See the [Nuxt guide](nuxt.md) for runtime settings, hydration and SEO. Further reading includes [Vue typed props and events](https://vuejs.org/guide/typescript/composition-api.html), [Pinia with Nuxt](https://pinia.vuejs.org/ssr/nuxt.html) and [Tailwind with Nuxt](https://tailwindcss.com/docs/installation/framework-guides/nuxt).
