# Git field guide

Run these in a trusted checkout. Inspect output locally before sharing it.

| Question | Command | Interpretation |
| --- | --- | --- |
| Which branch and upstream? | `git status --short --branch` | The first line shows tracking information when configured. |
| What is staged? | `git diff --cached --stat` | These changes go into a normal commit. |
| What remains unstaged? | `git diff` | Edits to tracked files since staging. Use status for untracked paths. |
| What changed on my side? | `git diff --stat origin/main...HEAD` | Compares the merge base with HEAD. Substitute the actual base branch. |
| Which commits are local? | `git log --oneline @{upstream}..HEAD` | Requires a configured upstream. Run `git fetch origin` to refresh remote refs first. |
| Did I introduce whitespace errors? | `git diff --cached --check` | Nonzero indicates a problem in the staged patch. |

## Recover a commit after switching branches

1. Find the earlier position with `git reflog --date=local -20`.
2. Inspect the candidate with `git show --stat <hash>`. Replace the placeholder with its hash.
3. Keep that commit reachable with `git branch rescue-work <hash>`. This creates a new branch without switching or replacing files.
4. Compare the rescued changes using `git diff --stat HEAD rescue-work`.

Reflogs are local and expire. They cannot restore files that were never recorded. See the [Git reflog manual](https://git-scm.com/docs/git-reflog).
