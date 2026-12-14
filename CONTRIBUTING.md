# Contributing

Start with a repeatable developer problem. Include a small synthetic example and the expected result. Use a feature branch and keep each pull request focused on one outcome.

1. Run `./tests/run` before making changes. Use a disposable temporary directory for any test that writes files.
2. For a utility, cover a success case, a diagnostic case and invalid input. Quote paths, document exit codes and avoid network calls, global configuration changes and reading secret values into output.
3. For documentation, state the tool version when behavior varies. Check relative links and run examples against throwaway data.
4. Run `for f in bin/* tests/run; do bash -n "$f" || exit 1; done`, then `./tests/run` and `git diff --check`.
5. Explain the observed problem, your fix, the commands run and remaining limitations in the pull request. Include only synthetic fixtures.

## Pairing opportunity

Help test support for quoted, multiline dotenv values. Start with a fixture where an apparent assignment occurs inside a quoted value, plus an actual assignment after the closing quote. Agree on the supported quoting rules, then implement the parser and regression cases together. Credit co-authors only for work they contributed, using their preferred GitHub-associated addresses with their consent.

Contributions are offered under the [MIT license](LICENSE).
