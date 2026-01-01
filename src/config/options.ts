export const OPTIONS = [
  {
    key: "f",
    command: "feat",
    description: "Create a feature commit (new functionality or capability)",
  },
  {
    key: "c",
    command: "chore",
    description:
      "Create a chore commit (maintenance tasks, config changes, dependencies)",
  },
  {
    key: "fx",
    command: "fix",
    description: "Create a fix commit (bug fix without breaking changes)",
  },
  {
    key: "d",
    command: "documentation",
    description:
      "Create a documentation commit (README, comments, guides, docs)",
  },
  {
    key: "r",
    command: "refactor",
    description:
      "Create a refactor commit (code restructuring without behavior change)",
  },
  {
    key: "t",
    command: "test",
    description:
      "Create a test commit (add or update tests without production code changes)",
  },
];
