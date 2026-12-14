# Troubleshooting a local checkout

| Symptom | First check | Follow-up |
| --- | --- | --- |
| A command works in one shell only | `command -v env-gap` | Reapply the PATH line from the [installation guide](../README.md) in the toolkit directory. |
| A setting disappeared after pulling | `env-gap .env.example .env` | Ask for the missing development values through a private channel. Never copy production secrets into a fixture. |
| A progress bar shows the wrong value | Inspect the JSON types and compare completed lessons with the total | Check the [course data validator](vue-typescript.md#check-rest-data-before-rendering) before rendering. |
| Arabic and English text appear in the wrong order | Set the page direction and test a mixed-language title at 360px | Isolate each title with `<bdi>` and use logical alignment as in the [course card](vue-typescript.md). |
| A page title appears only after the browser loads JavaScript | Inspect the original HTML response | Check [server-rendered metadata](nuxt.md#check-the-rendered-html). |
| Web container cannot reach PostgreSQL | `docker compose ps -a` | Compare [host and service ports](docker.md) before changing credentials. |
| A Nuxt page fetches twice | Inspect the Network initiator | Compare setup and mounted calls with [SSR data fetching](nuxt.md). |
| A recent commit seems lost | `git reflog -20` | [Create a rescue branch](git.md) before attempting recovery. |

## Write a reproducible report

Include the OS, tool versions, exact command, expected result, actual exit code and a small synthetic input. Check `echo $?` immediately after the failing command. Remove real paths, hostnames, credentials and customer data. Confirm the problem in an isolated checkout before sharing.
