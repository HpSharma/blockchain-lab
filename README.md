# Blockchain Interview Lab

Thirty days of EVM, Solidity and DeFi. This project has its own Node server, HTML dashboard, course, Codex skills, reviewers and local progress. It runs independently.

## Start the dashboard

Extract the entire folder. Open a terminal in the folder containing package.json. Use Node.js 20.12 or newer. No packages need to be installed.

```sh
npm start
```

Open [http://127.0.0.1:3101](http://127.0.0.1:3101/). Leave the terminal open. Stop the server with Ctrl+C. On Windows, `npm.cmd start` or `node server.mjs` also works. To change ports in PowerShell set `$env:PORT = '3201'` before starting. The dashboard reads from this folder each time. Launching a second extracted copy creates a separate record.

Use **Log progress** to save a score, evidence and the next recall question, or save a pause. **Progress log** shows all attempts. **Resume** opens the first unfinished priority. **Reviews due** shows scheduled recall. The dashboard checks for Codex changes every five seconds while open. Hours covered are planned minutes for passed lessons, not a stopwatch. Back up progress.json before replacing the folder.

## Learn in Codex

Open this folder itself as a Codex project, including .agents and .codex. Start with the following prompt.

> Use $study-day for Blockchain day 1. Explain the concept with an example, ask one question and wait for my answer.

Use `$study-day` to continue. The specialist is `$evm-tutor`. `$project-coach` handles project choices at the start of day 15 after foundations. `$interview-room` runs mocks. `$role-screen` rehearses U.S. recruiter and H-1B questions. For a second opinion ask Codex to use evm_reviewer or interview_examiner. If discovery is unavailable, ask Codex to read AGENTS.md and .agents/skills/study-day/SKILL.md directly.

| Week | Hours | Practice |
|---|---:|---|
| 1 | 9 | Transactions, EVM execution and token units |
| 2 | 9 | Solidity controls, protocols, DeFi and readiness check |
| 3 | 13 | Choose and build two small financial labs |
| 4 | 8 | Coding, debugging, behavioral and technical interviews |

Each weekday allows 60 minutes including 5 for recall, 12 for explanation, 8 for checks, 25 for practice and 10 for defense and logging. Each weekend day allows 120 minutes split into 10, 20, 15, 55 and 20. Use the day's allocation if it gives a specific mock format. DSA remains outside this course.

[Full schedule](course/Plan.md) · [Opening lesson](field-guide/First-session.md) · [Project decision](field-guide/Project-choice.md) · [Evidence](field-guide/Interview-evidence.md) · [U.S. screening](field-guide/US-screen.md) · [Debugging exercise](practice/Exercises.md)

## CLI and scoring

```text
npm run status
node study.mjs day 1
node study.mjs pause DAY "Last question and next step"
node study.mjs save DAY SCORE "Observed evidence" "Retest prompt" YYYY-MM-DD
node study.mjs review DAY SCORE "Recall evidence" "Next prompt" YYYY-MM-DD
node study.mjs choose "First financial lab" "Second financial lab" "Local toolchain" "Demo and acceptance checks"
```

Replace the placeholders with actual answers. The date defaults to local today. Score 0 for a fundamental error, 1 for a partial answer or hints, 2 for independent application and 3 for handling a changed constraint with verification. Scores below 2 require another attempt. Review intervals are 1, 3 and 7 days. A failed review reopens the topic. A paused lesson resumes with the saved question. Use save for an independent repair.

Record a confirmed choice through Codex or the dashboard when all 14 foundation days pass. Keep decisions open until then. The day 15 prompt runs when you resume the course. It does not schedule notifications.

Run `npm test` for tracker checks on temporary data. The learner exercise is separate and intentionally starts with failing checks. The server binds only to the local machine. Keep study notes and progress private when sharing your portfolio.
