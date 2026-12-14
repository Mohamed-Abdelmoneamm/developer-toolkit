# Try Vue and Pinia

The [course dashboard](../examples/course-dashboard/) is ready to run. It uses sample data and needs no API key.

## 1. Start the app

From the toolkit folder, use Node.js 24 and npm.

```bash
cd examples/course-dashboard
npm ci
npm run dev
```

`npm ci` installs the package versions recorded in `package-lock.json`. Open the local URL shown in the terminal. Press Ctrl+C when you want to stop the server.

## 2. Click Bookmark

**Pinia** is a Vue library that lets different parts of a page share data. A **store** is the place where that shared data and the functions that change it live.

In this demo, the store is [bookmarks.ts](../examples/course-dashboard/app/stores/bookmarks.ts).

1. Click **Bookmark** on the first card. The store adds the course ID to its list.
2. The card changes to **Bookmarked** and the page shows **1 bookmarked**.
3. Click the button again. The store removes the ID and the count returns to zero.

Reloading clears the list because this demo keeps bookmarks in memory.

## 3. Make a change

| Try this | File to open | What to expect |
| --- | --- | --- |
| Rename a course | [courses.get.ts](../examples/course-dashboard/server/api/courses.get.ts) | Refresh to see the new title. |
| Change `rounded-xl` to `rounded-none` | [CourseCard.vue](../examples/course-dashboard/app/components/CourseCard.vue) | Both cards get square corners. |
| Add `dir="rtl"` to `<main>` | [app.vue](../examples/course-dashboard/app/app.vue) | Text aligns to the right. Check the Arabic title on a narrow screen. |

## Check REST data before rendering

The app reads courses from `/api/courses`. [course.ts](../examples/course-dashboard/shared/course.ts) checks that each course has a title and valid lesson counts. Try setting `completed` to 5 when `total` is 4. Refresh to see the error, then restore the original value and click **Try again**.

Run `npm run typecheck` and `npm run build` from the demo folder before sharing your changes. Continue with the [Git walkthrough](git.md) or the [Nuxt guide](nuxt.md).
