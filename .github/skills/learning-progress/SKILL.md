---
name: learning-progress
description: Maintains verified lab status, score, commit, review date, next action, and history without overwriting prior attempts. Use only after Lab Reviewer has performed an actual review.
---

# Learning Progress Management

Only Lab Reviewer may use this workflow to update learning records. Never infer a pass from chat history or unverified claims.

## Before editing

1. Read the current `LEARNING-PROGRESS.md`, the relevant report, and `LEARNING-LOG.md`.
2. Determine the one lab under review and verify all changes belong to that lab.
3. Confirm the verdict, score, tested evidence, answers, and Git commit are supported by actual results.

## Record

- Append one dated attempt to `reviews/LXX-review.md`; do not replace earlier attempts.
- Update only the matching lab row and current-state summary in `LEARNING-PROGRESS.md`.
- Append a concise entry to `LEARNING-LOG.md`.
- Recalculate passed count and `N/63` from the progress table; do not alter unrelated statuses.
- Use `review` while awaiting required evidence/answers, `needs-work` for confirmed unmet criteria, and `passed` only when all pass rules are verified.
- Record only an actually verified commit hash. If absent, say so and do not pass.
- If an edit fails or a tool is unavailable, state that records were not updated.
- When a review is `PENDING_EVIDENCE` only because knowledge-check answers are outstanding, keep the lab at `review` and do not persist a final score. After the student answers, append a dated follow-up to that same attempt and log entry, then record the final verdict and score.

Never edit lab code, Git history, roadmap, curriculum, or unrelated progress rows.
