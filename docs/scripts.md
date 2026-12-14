# Using the scripts in `bin/`

Run these examples in Bash on Linux or macOS with Git 2.31+, Bash 3.2+, awk and `/dev/fd`. Start in the toolkit folder. Run `./tests/run` to check both scripts.

## Compare your branch with main

```bash
git fetch origin
./bin/branch-distance origin/main
```

If you see `ahead 2` and `behind 1`, your branch has two commits missing from main, and main has one commit missing from yours. The script only reads local history. A shallow clone can give incomplete counts.

Without a branch name, the script compares against your configured upstream. Exit code 0 means the comparison ran. Code 2 means Git could not compare the branches or the arguments were invalid.

## Find missing environment settings

Try this with sample files. It leaves your project's own `.env` alone.

```bash
(
  folder=$(mktemp -d) || exit 2
  trap 'rm -f "$folder/template" "$folder/local"; rmdir "$folder"' EXIT
  printf 'APP_URL=\nAPI_URL=\n' > "$folder/template"
  printf 'APP_URL=http://localhost\n' > "$folder/local"
  ./bin/env-gap "$folder/template" "$folder/local"
)
```

You should see `missing API_URL`. The script compares names without running the file or printing values. It handles single-line `NAME=value` and `export NAME=value` entries. Empty values count as present. Multiline values are unsupported.

To use the scripts from another project, run `export PATH="$PWD/bin:$PATH"` in the toolkit folder. In the same terminal, change to your project and run `env-gap` to compare `.env.example` with `.env`. Use `env-gap --exact` to see extra local names too.

Exit code 0 means the names passed the check, 1 means a difference and 2 means a missing file or invalid arguments.
