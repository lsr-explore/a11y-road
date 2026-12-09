# Contributing to A11y Road

Thanks for helping make A11y Road easier to use and learn from. Accessibility reports, corrections to the learning materials, and improvements to the code and tests are welcome.

## Report a barrier or suggest an improvement

[Check existing issues](https://github.com/lsr-explore/a11y-road/issues) and add to a matching report if you have new information. For a new report, use the [site issue template](https://github.com/lsr-explore/a11y-road/issues/new?template=site-issue.md).

- For an accessibility barrier or bug, include the page URL, what you were trying to do, the steps you took, and what you expected to happen. If relevant, include your browser, assistive technology, and whether you were using Broken or Accessible mode.
- For a content correction, link to the relevant page or section and describe the proposed change. Include a source when suggesting a change to accessibility guidance.
- Use fictional details in demo forms and remove personal or medical information from reports and attachments.

Maple Valley Health intentionally demonstrates accessibility barriers in Broken mode. If you spot a problem there, tell us whether it also occurs in Accessible mode or whether it makes the exercise itself hard to use.

## Submit a change

1. Follow the [README setup instructions](README.md#run-locally). For a substantial change, open an issue to discuss it before starting.
2. Center your pull request on one improvement. Change only the files needed for that improvement, and split unrelated changes into separate pull requests. If you change a demo exercise, check both modes to make sure the intended comparison still works. The [accessibility issue workflow](docs/a11y-workflow.md) explains how the examples are organized.
3. Run `pnpm check:all` before opening the pull request. See the [quality checks guide](docs/development/quality-checks.md) for individual checks and how to run them.
4. In the pull request, explain what changed, why, and how you checked it. Link any related issue. For UI changes, attach before-and-after screenshots of the same screen or state, and mention keyboard or assistive technology testing when relevant.

Pull requests must maintain or improve unit test coverage. CI compares coverage against the target branch.

The maintainer may close pull requests at their discretion, including changes that are out of scope, combine unrelated work, or need a smaller proposal before review.

## Add a challenge

Use the [challenge authoring guide](docs/development/create-a-challenge.md) to build a new exercise,
link it from the site, and verify its learning flow.

## AI-assisted contributions

AI-assisted pull requests are welcome. In the PR’s AI disclosure section, name
the tools you used and describe what they helped with, such as drafting code,
writing tests, or editing content. If you used no AI, say so. By submitting a PR,
you acknowledge that you’ve disclosed any AI assistance and reviewed the changes
you’re submitting.
