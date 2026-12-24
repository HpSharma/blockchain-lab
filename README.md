# Blockchain Lab

Work through **30 lessons in 39 hours**. No blockchain experience is required. Read each concept, trace the diagram and try the self-checks. Open the answers after you have made a prediction. You can complete the written course independently. Codex is an optional tutor.

## Start reading

[Day 1 · What is Ethereum?](course/days/01.md) · [Day 2 · Follow one payment](course/days/02.md) · [All 30 lessons](course/Plan.md)

The Markdown lessons work without a server. A Markdown reader that supports HTML details can hide the answers. The dashboard adds clickable checks, a replay of the payment on Day 2, progress and a review queue.

## Run the dashboard

Extract the ZIP, open the Blockchain-Lab folder containing package.json and start a terminal there. The dashboard uses Node.js 20.12 or later. It has no packages to install.

```sh
npm start
```

Open the address printed in the terminal. It normally uses [http://127.0.0.1:3101/](http://127.0.0.1:3101/). If 3101 is busy, the server chooses a free port and prints the new address. Check that Day 1 says **What is Ethereum?** Leave the terminal running. On Windows, use `npm.cmd start` or `node server.mjs` if needed. Stop with Ctrl+C. To request a specific port set `$env:PORT = '3201'` in PowerShell before starting.

If you already had the dashboard open, stop the previous server, start it from the updated folder and refresh your browser. Each folder has its own progress.json. Back up that file before replacing an existing copy. Existing scores stay attached to day numbers, so review the new sequence if you studied an earlier edition.

## Study at your pace

| Days | Hours | What you’ll do |
|---|---:|---|
| 1–7 | 9 | Meet the parts of Ethereum, trace a payment, then learn accounts, blocks, execution, gas and receipts in more depth. |
| 8–14 | 9 | Read and write Solidity, work with token permissions, swaps and vaults, then explain one purchase. |
| 15–24 | 13 | Choose and build two small local financial projects. Verify who can move value and account for each unit. |
| 25–30 | 8 | Run blockchain technical interviews and retest your weakest skill. |

Work for 60 minutes on weekdays and 120 on weekends. On an ordinary weekday allow 10 minutes to recall, 15 to read, 10 to predict, 20 to practice and 5 to log progress. Double those times on weekends or follow the lesson’s own timing. Time is a guide. Advance when you can apply the idea to a new example.

Use **Log progress** to record evidence and a score or to save a pause. **Resume** finds an unfinished activity. **Progress log** shows attempts. **Reviews due** opens recall prompts. The page refreshes local progress every five seconds. Hours covered are the planned durations of passed lessons. Opening an answer leaves your record unchanged.

Score 0 for an attempted answer with a fundamental error, 1 for a partial or assisted answer, 2 for correct independent application and 3 for a verified answer under a changed condition. For scores below 2 try a fresh case. After success, review at intervals of 1, 3 and 7 days. A failed review reopens that topic. Leave an unattempted question unscored.

## Projects and technical practice

After passing Days 1–14, open [the Day 15 decision](field-guide/Project-choice.md). Choose both labs and your local Solidity tools at that point. Use **Record project choice** to save them yourself, or ask the tutor then. The dashboard does not install tools or run contracts. Use a local test environment with fictional assets for the builds. Keep real funds and credentials out of this course.

[Lab checklist](field-guide/Architecture.md) · [Solidity refund practice](practice/Exercises.md) · [Technical scorecard](field-guide/Interview-rubric.md)

## Optional Codex tutor

Open the extracted folder including .agents and .codex as a Codex project. Begin a new chat in this folder with the prompt below.

> Use $study-day for Day 1. Begin with Maya’s wallet and explain Ethereum in everyday words. Take one concept at a time, use the written examples and wait after each self-check.

Use `$study-day` to resume, `$evm-tutor` for explanations, `$project-coach` for the local builds and `$interview-room` for technical practice. Ask for evm_reviewer or interview_examiner for an independent review. If the skills do not appear, ask Codex to read AGENTS.md and .agents/skills/study-day/SKILL.md. Both interfaces use this folder’s progress.json.

## Optional terminal commands

```text
npm run status
node study.mjs day 1
node study.mjs pause DAY "Pending question and next step"
node study.mjs save DAY SCORE "Observed evidence" "Retest prompt" YYYY-MM-DD
node study.mjs review DAY SCORE "Recall evidence" "Next prompt" YYYY-MM-DD
node study.mjs choose "First financial lab" "Second financial lab" "Local toolchain" "Demo and acceptance checks"
```

Replace placeholders with your own values. Dates default to today. The day command includes solutions for the tutor. For independent practice use the lesson page to keep answers hidden. Run `npm test` to check the course and progress tracker using temporary records. The intentionally faulty Solidity exercise has its own instructions.


## local-application
![alt text](image.png)