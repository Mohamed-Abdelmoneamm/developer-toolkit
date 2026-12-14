# Docker and Compose

Use Compose v2 in the project directory. Substitute your service names for `web` and `db`.

| Command | Purpose |
| --- | --- |
| `docker context show` | Check which daemon context you selected before changing anything. |
| `docker version` | A client section alone suggests the daemon is unavailable. |
| `docker compose config --services` | List resolved services without dumping the full configuration. |
| `docker compose ps -a` | Include containers that exited during startup. |
| `docker compose logs --tail 50 web` | Review recent failures locally. Logs can include secrets. |
| `docker compose port db 5432` | Find the host mapping for PostgreSQL when a port is published. |
| `docker system df` | Check image, container and volume disk usage before cleanup. |

## Why localhost fails

With a mapping of `127.0.0.1:15432:5432`, a host client connects to `127.0.0.1:15432`. A web container on the same Compose network uses `db:5432`. Inside the web container, localhost points back to itself.

Try `docker compose exec web getent hosts db` when the image includes getent. If the service resolves, check database readiness and the listening port next. A successful DNS lookup alone cannot establish that a database accepts connections.

[Compose networking reference](https://docs.docker.com/compose/how-tos/networking/)
