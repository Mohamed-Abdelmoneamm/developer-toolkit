# Git from branch to pull request

Try one small change in this toolkit. Rename a course, check the result and save it on your own branch. Start in the repository root.

## 1. Check where you are

```bash
git status
git branch
```

The star marks your current branch. If you already created `feature/course-title` from the README, go to step 3. If you see unfinished work from another task, save it before switching branches.

## 2. Start a branch

```bash
git switch main
git pull --ff-only
git switch -c feature/course-title
git branch --show-current
```

You should see `feature/course-title`. The `-c` creates the branch and switches to it. If it already exists, use `git switch feature/course-title`.

## 3. Make one edit

Open [courses.get.ts](../examples/course-dashboard/server/api/courses.get.ts). Change `Vue components` to `Vue components for beginners` and save. Check the new title in the [running dashboard](vue-typescript.md).

```bash
git diff
git status --short
```

Look for the old title on a line starting with `-` and the new one on a line starting with `+`.

## 4. Save the change locally

```bash
git add examples/course-dashboard/server/api/courses.get.ts
git diff --staged
git commit -m "docs: clarify the beginner Vue course title"
```

`git add` selects the change. `git commit` saves it in your local branch.

## 5. Share the branch

For local practice, you can stop here. When you have a real change to share, push it and open a pull request (PR) so the changes can be reviewed.

```bash
git push -u origin feature/course-title
gh pr create --base main --fill
gh pr view --web
```

The first push links your branch to GitHub. For later commits on this branch, run `git push`. Check the PR diff and any tests before merging.

## 6. Update your local copy after the PR is merged

```bash
git switch main
git pull --ff-only
git log -3 --oneline
```

## Everyday tips

| I want to… | Run |
| --- | --- |
| List remote branches | `git fetch origin` then `git branch -r` |
| Create a branch and stay where I am | `git branch feature/new-card` |
| Return to my previous branch | `git switch -` |
| Unstage a file and keep my edits | `git restore --staged README.md` |
| See which files changed on my branch | `git diff --stat origin/main...HEAD` |
| Check for extra whitespace before committing | `git diff --staged --check` |
| See my last five commits | `git log --oneline -5` |

## Recover a commit after switching branches

Run `git reflog -20` to find the commit ID. Inspect it with `git show --stat ID`, replacing `ID` with the actual hash. If it's the right commit, `git branch rescue-work ID` keeps it on a new branch without touching your files. The reflog only records local Git history and cannot recover unsaved edits.
