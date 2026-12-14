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
