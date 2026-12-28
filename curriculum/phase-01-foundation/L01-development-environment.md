# L01 — Development Environment

## Learning objectives

By the end, the student can explain the separate jobs of Node.js, a package manager, Git, and an editor; inspect whether their commands resolve in a shell; capture tool versions; and distinguish a local commit from a push to a remote.

## Version and documentation context

Tool versions change independently. Record the versions actually installed when doing the lab; do not infer them from this lesson. Recheck the official pnpm installation instructions for the current Windows recommendation before installing or upgrading.

Official resources:

- [Node.js — About](https://nodejs.org/en/about)
- [Node.js — Download](https://nodejs.org/en/download)
- [pnpm — Installation](https://pnpm.io/installation)
- [Git — Documentation](https://git-scm.com/doc)
- [Git — Getting Started](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [VS Code — Setup](https://code.visualstudio.com/docs/setup/setup-overview)

## Prerequisites

Basic familiarity with a terminal and files/folders. No application or package dependencies are required for this lab.

## 1. Learning context

A web application depends on more than source code: a runtime executes JavaScript, a package manager resolves dependencies, version control preserves changes, and an editor helps inspect and modify files. If these tools are missing or different across machines, a project may fail before its application code ever runs.

In a team, predictable tooling makes setup repeatable, code review traceable, and recovery possible. The goal of L01 is to understand and verify that foundation, not to scaffold a Next.js app prematurely.

## 2. Core concepts and internal mechanics

### Node.js

Node.js is a JavaScript runtime built on the V8 engine. It lets JavaScript run outside a browser and provides APIs for processes, files, networking, and other server-side tasks. Node.js is not itself a package manager, and installing it does not mean every project dependency is installed.

Check the executable and its version:

```powershell
node --version
node -e "console.log(process.version)"
```

The first command reports the runtime version. The second runs a tiny JavaScript program inside Node. If PowerShell says the command is not recognized, the shell cannot resolve the executable; that differs from a JavaScript exception after Node starts.

### Package managers and pnpm

A package manager downloads and links dependencies, resolves compatible versions, and can run project scripts. pnpm is one such package manager. Project manifests declare dependencies and scripts; a lockfile records a resolved dependency graph so installs can be repeatable.

```powershell
pnpm --version
pnpm install
```

These are different operations: `--version` checks whether the command is available, while `install` changes the project's dependency installation. Do not run installation commands in this tooling-only lab unless a project manifest exists and the lab calls for it.

When PowerShell reports that `pnpm` is not recognized, PowerShell did not find a matching command in its command resolution paths (`PATH`, shell functions, and related mechanisms). That message alone does not establish that pnpm itself crashed or that Node.js is missing. Check the runtime first, then consult the official Windows installation method and open a fresh shell if the installer changed `PATH`.

### Git and the local/remote distinction

Git is a distributed version control system. It records snapshots in a local repository. A simplified flow is:

```text
working tree -> staging area -> local commit -> remote repository (push)
```

- The working tree contains current file edits.
- The staging area selects changes for the next snapshot.
- A commit records a snapshot and metadata locally.
- `git push` sends local commits to a configured remote; it does not create the local commit.

Useful read-only checks:

```powershell
git --version
git status
git log -1 --oneline
```

`git status` describes the current repository and working tree. A clean status does not by itself prove which commit belongs to a specific lab; inspect history and commit contents when that evidence is required.

### VS Code and the shell

VS Code is the editor and workspace interface, not the JavaScript runtime or source control system. Its integrated terminal runs a shell such as PowerShell, which has its own environment and command lookup. A command may work in one terminal but not another if their `PATH` values differ or one terminal predates an installation.

## 3. Versioning and reproducibility

Record actual outputs, not guesses. Tool versions matter because commands, supported APIs, and dependency compatibility can change. In future application work, a manifest and lockfile describe project dependencies, while environment documentation records prerequisites. Do not put credentials, tokens, or personal secrets in lab notes.

SemVer-like version strings commonly use `major.minor.patch`, but not every tool follows identical compatibility guarantees. Always use that tool's official documentation for supported Node.js and package-manager versions.

## 4. Common mistakes and best practices

- **Mistake:** Treating “command not recognized” as an internal pnpm error.  
  **Better:** Check whether the command resolves, inspect the install method and `PATH`, then retest in a fresh shell.
- **Mistake:** Confusing `commit` with `push`.  
  **Better:** A commit is a local version-control snapshot; push publishes commits to a remote.
- **Mistake:** Recording only “it works.”  
  **Better:** Save exact version output and the command used.
- **Mistake:** Installing project dependencies before checking for a manifest or lab requirement.  
  **Better:** Keep the environment lab minimal and avoid unnecessary packages.
- **Mistake:** Treating a clean working tree as proof of a required lab commit.  
  **Better:** Inspect commit history and verify the relevant change.

## 5. Production connection

Production teams automate setup and verification so that a new contributor, CI runner, and deployment environment can use compatible tools. This lab establishes the vocabulary needed for later dependency management and CI work, but does not choose a SaaS architecture or install application dependencies.

## 6. Practical experiments

1. Compare `node --version` with a command that the shell cannot resolve. Describe where each failure occurs.
2. Run `git status` and inspect the latest commit. Explain what each can prove and what it cannot.
3. If an installer changes a command's availability, compare the current terminal with a newly opened PowerShell session.

These are learning experiments; complete the canonical requirements in the lab README rather than treating this list as a replacement.

## 7. Knowledge questions

1. What does Node.js provide that pnpm does not, and vice versa?
2. Walk through working tree, staging, commit, and push. Which steps are local?
3. What does “command not recognized” tell you, and what does it not tell you?
4. Why record the exact tool versions and command outputs?

## 8. Official resources

- [Node.js — About](https://nodejs.org/en/about)
- [pnpm — Installation](https://pnpm.io/installation)
- [Git — About Version Control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- [VS Code — Setup](https://code.visualstudio.com/docs/setup/setup-overview)
