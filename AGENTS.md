# Working on A11y Road

Follow the [contributing guide](CONTRIBUTING.md) and use the Node.js
version in [.nvmrc](.nvmrc) with pnpm 9. The [README](README.md) explains local
setup, and the [quality checks guide](docs/development/quality-checks.md) lists
verification commands.

Read [ACCESSIBILITY.md](ACCESSIBILITY.md) before changing UI or an accessibility
example.

- Keep changes focused on one improvement. Update only the files needed to deliver it.
- Preserve the intentional accessibility barriers in the Maple Valley Health demo.
  When changing an example, verify both Broken and Accessible modes.
- For UI pull requests, attach before-and-after screenshots. Describe keyboard or
  assistive technology checks when relevant.
- Run `pnpm check:all` before opening a pull request. Keep coverage at least as
  high as the target branch. Add or update tests when behavior changes.
- Regenerate affected reports with `pnpm traceability:report` or
  `pnpm contrast:report` rather than editing the generated files.
