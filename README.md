# Developer Toolkit

Build responsive dashboards with Vue 3, Nuxt and TypeScript. Use the command-line tools to compare Git branches and find missing environment settings.

## Frontend guides

Start with the [course dashboard walkthrough](docs/vue-typescript.md). It includes a small REST endpoint and the files you need to run the example locally.

- Check incoming JSON before passing it to a typed Vue component.
- Use Pinia to share bookmarks and Tailwind CSS to adapt the layout for mobile and Arabic right-to-left interfaces.
- Follow the [Nuxt guide](docs/nuxt.md) to check server rendering, page metadata and repeated requests.

## Install the command-line tools

You need Git 2.31+, Bash 3.2+, awk and a Unix shell with `/dev/fd` (Linux or macOS). The tools run from the checkout. No package installation, daemon or network connection is needed after cloning.

```bash
git clone https://github.com/Mohamed-Abdelmoneamm/developer-toolkit.git
cd developer-toolkit
./tests/run
export PATH="$PWD/bin:$PATH"  # current shell only
```

### Find missing environment keys

From an application directory run `env-gap` to compare `.env.example` with `.env`, or give it two paths. Try this isolated example first.

```bash
(
  cd "$(mktemp -d)" || exit 2
  printf 'APP_URL=\nDB_HOST=\n' > template
  printf 'APP_URL=http://localhost\n' > local
  env-gap template local
)
# missing DB_HOST
```

To audit a renamed key, run `env-gap --exact .env.example .env`. It lists missing names first, then local-only names such as `extra OLD_URL` in file order. Treat extras as prompts to investigate. Some settings may intentionally be local.

Exit code `0` means the comparison passed, `1` means a gap, and `2` indicates incorrect usage or an unreadable input. The script never evaluates assignments. It recognizes simple single-line `NAME=value` and `export NAME=value` entries, ignores comments and counts empty values as present. It cannot validate values or parse multiline dotenv syntax. Use only single-line inputs. Review key names before sharing output.

### Compare two Git histories

From a Git checkout, run `branch-distance` to compare HEAD with its configured upstream. For a feature branch targeting another base, name that base explicitly.

```bash
branch-distance origin/main
# ahead 2
# behind 1
```

In this example, two commits only exist on HEAD and one only on the base. The command uses local refs and leaves the worktree alone. Fetch separately to refresh remote refs. A shallow clone can give incomplete counts. Exit code `0` means the comparison succeeded, even when branches differ. Code `2` means the arguments, repository or refs were unusable.

## Project map

| Location | What to use it for |
| --- | --- |
| [bin/](bin/) | Executable Bash utilities |
| [tests/run](tests/run) | Local regression tests with disposable fixtures |
| [Git](docs/git.md) | Inspect staged edits, recover work and compare branches |
| [Docker](docs/docker.md) | Inspect Compose services and diagnose connection failures |
| [Vue 3 and TypeScript](docs/vue-typescript.md) | Build a course dashboard with Pinia, REST data and Tailwind CSS |
| [Nuxt](docs/nuxt.md) | Manage runtime settings, avoid duplicate requests and verify server-rendered metadata |
| [Troubleshooting](docs/troubleshooting.md) | Follow a symptom to the next diagnostic command |

Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes. Released under the [MIT license](LICENSE).
