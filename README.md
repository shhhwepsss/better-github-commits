# better-github-commits

An interactive CLI tool that helps you write **clear, consistent Conventional Commit messages** by guiding you through the decision process.

Instead of memorizing commit types like `feat`, `fix`, or `chore`, this tool explains **when and why** to use each one — and then generates a clean commit for you.

---

## ✨ Why this tool exists

Conventional Commits are powerful, but choosing the right type is often confusing:

* Is this a `feat` or a `refactor`?
* Is updating configs a `chore`?
* Does this change break backward compatibility?

**better-github-commits** solves this by:

* showing human-readable explanations for each commit type
* guiding you step by step
* producing a clean, standardized commit message

---

## 🚀 Features

* Interactive CLI with clear explanations
* Guided selection of Conventional Commit types
* Optional breaking change support (`!`)
* Automatic `git add .` (can be disabled)
* Zero configuration, works out of the box
* Keeps your Git history readable and consistent

---

## 📦 Installation

Install dependencies and build the project using **Yarn**:

```bash
yarn install
yarn build
```

After building, add the generated binary to your `PATH` so you can run it as `bgc` from anywhere.

Example (Unix-like systems):

```bash
chmod +x dist/bgc.js
sudo ln -s $(pwd)/dist/bgc.js /usr/local/bin/bgc
```

Now you can use the CLI globally:

```bash
bgc
```

---

## 🧑‍💻 Usage

Before first use, make sure the project is **built** and the binary is available in your `PATH` (see Installation section).

Run the command inside a Git repository:

```bash
bgc
```

You will be prompted to:

1. **Choose a commit type**
   Each option includes a short explanation of when it should be used.

2. **Write a commit message**
   Empty messages are not allowed.

The tool will then:

* stage all files (`git add .`)
* create the commit
* print the final commit message

---

## 🔖 Commit Types

| Type            | Description                                     |
| --------------- | ----------------------------------------------- |
| `feat`          | New functionality or capability                 |
| `fix`           | Bug fix without breaking changes                |
| `chore`         | Maintenance tasks, config or dependency changes |
| `documentation` | README, comments, guides, documentation         |
| `refactor`      | Code restructuring without changing behavior    |
| `test`          | Adding or updating tests                        |

Each type is shown in the CLI with a short explanation to help you choose correctly.
All commit types you can find in the options file inside src

---

## ⚠️ Breaking Changes

If your change introduces a breaking change, use the flag:

```bash
bgc --breaking-change
or
bgc -b
```

This will generate a commit like:

```text
feat!: remove legacy authentication flow
```

---

## 🔧 Options

| Flag                      | Description                   |
| ------------------------- | ----------------------------- |
| `-b`, `--breaking-change` | Mark commit as breaking (`!`) |
| `--ds`, `--disable-stage` | Disable automatic `git add .` |

Example:

```bash
bgc --breaking-change --disable-stage 
or
bgc -b --ds
```

---

## 🧠 Example Workflow

```bash
git status
bgc
# Choose: FEAT
# Message: add user profile page

✔ Applied commit: "feat: add user profile page"
```

---

## 📜 Philosophy

This tool is not a validator or a linter.
Its goal is to **improve decision-making**, not to enforce rules.

Good commits:

* explain intent
* tell a story in git history
* make collaboration easier

This tool helps you build that habit naturally.

---

## 🤝 Contributing

Pull requests and ideas are welcome.
Feel free to open an issue if you want to improve UX, add features, or discuss commit semantics.

