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

## Review attempt — 2026-12-28 (follow-up)

### Verdict

**PASSED — 92/100.**

The learner updated the L01 notes to address the prior findings. The revised answers demonstrate the required understanding, the tool checks were verified, and the relevant commits are available on `origin/main`.

### Follow-up evidence and verification

- The answer now states that commit records a snapshot in the local Git repository and push sends commits to a remote.
- The notes correctly explain that a clean working tree does not, by itself, prove that a particular lab commit exists or was pushed.
- The `code` command is identified as launching Cursor in this environment, with VS Code checked separately. In the prior direct environment check, Cursor's shim reported `3.6.31`, while VS Code's own CLI and `Code.exe` product version reported `1.151.1`.
- The current notes are included in commit `0bce132` (`docs(l01): update learning progress and review log`). `HEAD` and `origin/main` point to this commit, and the working tree is clean. The original L01-specific commit `09e6663` and the evidence update `8b00540` remain in its ancestry.
- The recorded Node.js, pnpm, Git, and repository-root outputs were also run directly during the initial review and matched the notes. No automated tests are required by L01.

### Rubric

| Criterion | Score | Evidence |
|---|---:|---|
| Concept understanding | 18/20 | The revised notes distinguish runtime, package manager, Git, local commit, push, and the limits of a clean status. The version-reproducibility explanation is correct but brief. |
| Independent implementation | 24/25 | The learner recorded environment checks and created L01 commits; the corrected notes are committed and pushed. |
| Architecture and quality | 17/20 | Work stays within the tooling-lab scope and records the editor-command discrepancy without adding unnecessary application setup. |
| Testing and verification | 14/15 | Tool versions, Git repository root, status, and commit history were verified directly. Automated app tests do not apply. |
| Errors and edge cases | 10/10 | The Cursor shim versus VS Code CLI discrepancy is identified and separately verified; the clean-status limitation is explained. |
| Documentation and conclusions | 9/10 | Commands, outputs, tool explanations, and corrected control answers are present. The explanation of why pinned/recorded versions aid reproduction could be more specific. |
| **Total** | **92/100** | Meets the roadmap score threshold and required evidence conditions. |

### Knowledge check

The corrected written answers address the outstanding knowledge check: commit creates a local snapshot, push transfers commits to a remote, and clean status is not proof of a particular commit or its push. This is sufficient evidence of understanding for L01.

### Final result

L01 is passed. The next roadmap lab is **L02 — TypeScript Fundamentals**.
