# Project acceptance guide

Begin only after the saved choice. The exercises are small local demonstrations. Production constraints belong in the architecture explanation. Pick names consistent with the agreed cases.

## Contracts and financial reasoning · 13 hours

| Dates | Time | Evidence |
|---|---:|---|
| Jan 3 | 2 h | Decisions, smoke test and two scoped briefs |
| Jan 4–6 | 3 h | Lab A with caller policy, state transitions, test evidence and one refusal |
| Jan 7–8 | 2 h | Lab B with hand-calculated examples, explicit precision policy and tests |
| Jan 9–10 | 4 h | Integration fixtures, sequence checks, failure and recovery evidence |
| Jan 11–12 | 2 h | Permission review, reproducible instructions and two short defenses |

For each lab save a state table with columns for starting condition, caller, action, expected units, resulting state and event. Show where funds can move, which operation owns the risk, how you handle unexpected input and how a user recovers. Check the chosen library's actual behavior before claiming conformance to a standard.

Examples for adapting tests after the learner chooses a theme

- **Escrow** — Compare release with refund at a deadline. Show that no valid sequence disburses the same locked value twice.
- **Vault** — Specify asset and share precision, the empty state, conversion direction and negligible deposits. Evaluate the chosen standard's preview and rounding rules against the implementation.
- **Refunds** — Sum all partial refunds and show a request over the remaining amount fails without changing the balance.
- **Splitter** — Sum shares and residual units, then test the same distribution on a tiny input. Explain residual ownership.
- **A different choice** — Derive the conserved quantity, privileged action, duplicate attempt and a boundary before implementation.


## Demo

Save projects/Demo.md with both locally reproducible test commands, example state changes, expected output and an explanation of one failure. Include what remains untested. No service or wallet integration is required.
