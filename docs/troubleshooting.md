# Troubleshooting a local checkout

| Symptom | First check | Follow-up |
| --- | --- | --- |
| A command works in one shell only | `command -v env-gap` | Reapply the PATH line from the [installation guide](../README.md) in the toolkit directory. |
| A setting disappeared after pulling | `env-gap .env.example .env` | Ask for the missing development values through a private channel. Never copy production secrets into a fixture. |
| Laravel still uses an old host | `php artisan about` | Check [configuration caching](laravel.md) and restart the local worker. |
| Web container cannot reach PostgreSQL | `docker compose ps -a` | Compare [host and service ports](docker.md) before changing credentials. |
| A Nuxt page fetches twice | Inspect the Network initiator | Compare setup and mounted calls with [SSR data fetching](nuxt.md). |
| A recent commit seems lost | `git reflog -20` | [Create a rescue branch](git.md) before attempting recovery. |

## Write a reproducible report

Include the OS, tool versions, exact command, expected result, actual exit code and a small synthetic input. Check `echo $?` immediately after the failing command. Remove real paths, hostnames, credentials and customer data. Confirm the problem in an isolated checkout before sharing.
