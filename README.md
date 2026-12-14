# Developer Toolkit

Practice Git, run a small Vue dashboard, or check your project from the terminal.

## Get started

If you already cloned the toolkit, open its folder. Otherwise, sign in with GitHub CLI and run these commands.

```bash
gh repo clone Mohamed-Abdelmoneamm/developer-toolkit
cd developer-toolkit
```

### Create a Git branch

```bash
git status       # Check for unfinished work
git branch       # List branches. The star marks your current one
git switch -c feature/course-title
```

A branch lets you make changes without changing `main`. Follow the [Git walkthrough](docs/git.md) to edit a course title, commit it, push the branch and open a pull request.

### Run the Vue dashboard

From the toolkit folder, with Node.js 24 and npm installed, run

```bash
cd examples/course-dashboard
npm ci
npm run dev
```

Open the address printed in your terminal. Click **Bookmark** and watch the count change. The [Vue guide](docs/vue-typescript.md) shows where to edit the cards and how Pinia shares the count.

### What is `bin/`?

[`bin/`](bin/) is a folder containing two small Bash scripts. Run these from the toolkit folder.

| Command | What it does |
| --- | --- |
| `./bin/branch-distance origin/main` | Counts commits ahead of and behind the latest copy of `origin/main` on your computer. |
| `./bin/env-gap .env.example .env` | Lists missing setting names if you have both files. Values stay private. |

For a practice example with sample files, see [Using the scripts](docs/scripts.md).

## More tips

[Nuxt and SEO](docs/nuxt.md) · [Docker](docs/docker.md) · [Troubleshooting](docs/troubleshooting.md) · [Contributing](CONTRIBUTING.md) · [MIT license](LICENSE)
