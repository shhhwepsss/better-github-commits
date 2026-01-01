export const OPTIONS = [
  {
    command: "ft",
    description: "Create a feature commit (new functionality or capability)",
    map: "feat",
  },
  {
    command: "ch",
    description:
      "Create a chore commit (maintenance tasks, config changes, dependencies)",
    map: "chore",
  },
  {
    command: "fx",
    description: "Create a fix commit (bug fix without breaking changes)",
    map: "fix",
  },
  {
    command: "doc",
    description:
      "Create a documentation commit (README, comments, guides, docs)",
    map: "documentation",
  },
  {
    command: "ref",
    description:
      "Create a refactor commit (code restructuring without behavior change)",
    map: "refactor",
  },
  {
    command: "test",
    description:
      "Create a test commit (add or update tests without production code changes)",
    map: "test",
  },
];
