# L01 — Development Environment

## Review attempt — 2026-12-28

### Verdict

**NEEDS_WORK — 82/100.**

The score exceeds the roadmap threshold, and the environment checks and L01 commits are verified. The submitted answer to the required commit-versus-push question is inaccurate, so understanding is not yet demonstrated and L01 cannot pass.

### Scope and evidence reviewed

- L01 requirements: `labs/phase-01-foundation/L01-development-environment/README.md`.
- Lesson: `curriculum/phase-01-foundation/L01-development-environment.md`.
- Student notes: `labs/phase-01-foundation/L01-development-environment/notes.md`.
- Git history and working tree: `09e6663` (`L01-development-environment`) adds the L01 notes; `8b00540` (`docs(l01): record environment checks`) adds the recorded commands and outputs. Both commits are on `main` and `origin/main`; `8b00540` is HEAD. The working tree is clean.

### Verification performed

Commands run in the current repository environment:

```text
node --version                                      v24.12.0
pnpm --version                                      12.31.0
git --version                                      git version 2.53.0.windows.2
git status --short --branch                        ## main...origin/main
git rev-parse --show-toplevel                      C:/_DEV_/PLAN/full_learn_nextjs
```

The generic `code` command resolves first to Cursor's `codeBin` shim, and `code --version` reports `3.6.31`. Running VS Code's own executable explicitly with `C:\Users\Bohdan\AppData\Local\Programs\Microsoft VS Code\bin\code.cmd --version` reports `1.151.1`; its `Code.exe` product version is also `1.151.1`. This explains the discrepancy recorded in the notes; it is not evidence that VS Code is missing.

No application tests are required for L01. Environment commands, repository root, working-tree status, and commit history were checked directly.

### Rubric

| Criterion | Score | Evidence and remaining gap |
|---|---:|---|
| Concept understanding | 12/20 | Notes explain Node.js, pnpm, and Git generally. The commit/push answer does not distinguish a local commit from sending commits to a remote. |
| Independent implementation | 23/25 | Notes and two relevant commits are present; the learner recorded the environment checks and created a dedicated L01 commit. |
| Architecture and quality | 16/20 | Scope is appropriate for a tooling lab and no unnecessary application setup was added. Explanations could be more precise. |
| Testing and verification | 14/15 | Node.js, pnpm, Git, repository root, status, and the VS Code executable were checked. No automated app tests are applicable. |
| Errors and edge cases | 9/10 | The `code`/VS Code version discrepancy was noticed and recorded; direct inspection identified the Cursor shim and verified the VS Code installation. The notes do not yet explain that resolution. |
| Documentation and conclusions | 8/10 | Version and command results are recorded. The Git explanation needs correction, and the resolution of the editor-command mismatch can be added. |
| **Total** | **82/100** | The score alone does not satisfy the understanding requirement for `PASSED`. |

### Knowledge check

The written answers in `notes.md` cover the L01 questions. For “чим commit відрізняється від push?”, the answer says “коміт створює коміт, а пуш додає до репозиторію.” This does not demonstrate the distinction: a commit records a snapshot in the local repository; push sends local commits to a configured remote.

The answer about recording versions (“щоб уникнути несподіваних змін”) is directionally correct but would be stronger if it explained that exact versions and command outputs help reproduce and diagnose the environment.

### Required follow-up

Correct the commit/push explanation in the L01 notes. State which operation creates the local snapshot, which operation sends it to the remote, and what a clean `git status` does and does not prove about a lab commit. Clarify that the generic `code` command currently resolves to Cursor, while the VS Code CLI executable reports version `1.151.1`.

After updating the notes, request another L01 review. No other lab or progress status is affected by this result.
