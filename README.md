# Developer Toolkit

![Vue 3](https://img.shields.io/badge/Vue_3-184F44?style=flat&logo=vuedotjs&logoColor=4FC08D)
![Nuxt 4](https://img.shields.io/badge/Nuxt_4-184F44?style=flat&logo=nuxt&logoColor=00DC82)
![TypeScript](https://img.shields.io/badge/TypeScript-263447?style=flat&logo=typescript&logoColor=69AEFF)
![Git](https://img.shields.io/badge/Git-263447?style=flat&logo=git&logoColor=FF8366)
![Bash](https://img.shields.io/badge/Bash-263447?style=flat&logo=gnubash&logoColor=B3F6D2)

I keep the commands I need more than once here, alongside a small Vue project where you can try them. Start with the course dashboard if you want to see how a bookmark button connects to a Pinia store.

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
