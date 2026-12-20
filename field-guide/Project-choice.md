# Decision reserved for the start of the build

**Status lives in progress.json.** The initial decision is null. Read the latest record each time. This instruction applies when the learner returns to Codex. It does not send a calendar reminder. The planned checkpoint is Sunday, January 3, 2027, day 15, after the foundation review. If the schedule moves, ask at the actual start of the project.

## First message at the checkpoint

> You wanted to choose the projects and tools when we got here. Which two financial workflows would you like to build? We can use a mock stablecoin escrow and share vault, merchant refunds and a fee splitter, or your own idea. What would you most like to demonstrate to an interviewer?

Wait for the answer. Discuss how the first pair emphasizes locked value and share accounting, while the second emphasizes merchant operations and integer allocation. Offer a different scope if the user prefers. The two labs should exercise distinct skills and expose an outcome that you can verify in local tests.

## Follow up only on open decisions

Ask which setup fits the learner now. Options include a Windows PowerShell and Hardhat workflow for TypeScript integration, WSL and Foundry for Solidity-focused tests, or another supported local setup. Check available versions, installation constraints and time before suggesting a specific version. Check [Hardhat setup](https://hardhat.org/docs/getting-started) or [Foundry setup](https://getfoundry.sh/introduction/installation/) at that time. If a runtime is incompatible, explain the constraint and give the learner a choice. No framework is preselected.

Ask what the demo should show from each workflow and which accounting tests matter most. Confirm Solidity and the local test setup unless the learner changed them. Identify local dependencies, what will be simulated and which test will count as a working demo. Do not install anything while these choices are open.

## After agreement

Summarize the four agreed fields and wait for confirmation if the summary introduces anything new. Use the choose command only with the confirmed values. Save projects/brief.md with actors, inputs, trust boundaries, success case, forbidden action, accounting rule, timebox and non-goals for both labs. A declined choice stays open. Ask again at the next build session.

The build phase has **13 hours** across days 15–24. Keep the setup short. Scope one working financial action plus rejection and accounting tests per lab. If something slips, record the limitation. Scale testing, distributed infrastructure, token launches, public hosting and live money are outside the core deliverable.
