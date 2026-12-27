---
description: Require all repository changes to go through a new branch and Pull Request targeting main.
---

# Git Workflow Rule

All changes to this repository must go through a new branch and Pull Request for review:

1. **Never commit or push directly to `main`.**
2. **Branch from latest `main`**: Before making changes, create a new descriptive branch (for example: `feat/<topic>`, `fix/<topic>`, `chore/<topic>`, `docs/<topic>`).
3. **Commit & push the branch**: Commit your changes on that branch and push it to `origin`.
4. **Open a Pull Request**: Create a PR targeting `main` with a clear summary of the changes and how they were verified.
5. **Do not auto-merge**: Leave the PR open for review and approval unless the user explicitly asks to merge it.
