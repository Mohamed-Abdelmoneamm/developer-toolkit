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

[Runtime config](https://nuxt.com/docs/4.x/guide/going-further/runtime-config) · [Data fetching](https://nuxt.com/docs/4.x/getting-started/data-fetching)
