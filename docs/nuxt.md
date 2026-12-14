# Nuxt development

## Runtime settings in Nuxt 4

Declare the setting in `nuxt.config.ts`. Use matching environment names when starting the server.

```ts
export default defineNuxtConfig({
  runtimeConfig: {
    catalogToken: '',
    public: { apiBase: '/api' }
  }
})
```

Set `NUXT_CATALOG_TOKEN` only on the server. Read it in a server handler via `useRuntimeConfig(event).catalogToken`. Anything under `public` reaches the browser. Override the public path with `NUXT_PUBLIC_API_BASE`. A built Node server expects runtime environment variables from the host. A prerendered static site has no runtime server to read new values.

## Avoid a duplicate initial request

In a page's setup block, use an SSR-aware composable for data needed on first render.

```ts
const baseURL = useRuntimeConfig().public.apiBase
const { data, error, status } = await useFetch('/products', { baseURL })
```

Check the server log and the browser's Network tab on a full reload. A server fetch can be carried in the hydration payload. A bare `$fetch` in universal setup can run again on the client. For a user-triggered refresh, call the returned `refresh` function. Give different datasets distinct keys when specifying a key manually.

## Check the rendered HTML

In the [course dashboard](vue-typescript.md), `useSeoMeta` sets a title and description before Nuxt sends the page to the browser. With the development server running, inspect the first response.

```sh
curl -fsS http://localhost:3000/ | grep -oE '<title>[^<]*</title>|<meta name="description"[^>]*>'
```

Expect `Course dashboard` in the title and a description about reviewing progress. If the browser tab shows the title but the response lacks it, check whether the page sets metadata in `onMounted` or depends on browser-only storage. Put metadata in setup and use server-available data. For a public course detail page, a reactive title can follow a route change.

```ts
// In a page where course is a ref returned by useFetch
useSeoMeta({
  title: () => course.value?.title ?? 'Courses',
})
```

For a localized page, set the document language and direction together. Check keyboard order and narrow screens in both directions. Keep private learner details out of metadata.

[SEO and meta](https://nuxt.com/docs/4.x/getting-started/seo-meta) · [Runtime config](https://nuxt.com/docs/4.x/guide/going-further/runtime-config) · [Data fetching](https://nuxt.com/docs/4.x/getting-started/data-fetching)
