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
