# Interview room · facilitator guide

Use a different scenario from the teaching example. Reveal only the opening prompt. Ask one follow-up after the candidate states assumptions. Save the prompt, evidence, hints and decision. The timeboxes and threshold below are practice choices. They are not employer cutoffs. [Interview evidence](Interview-evidence.md) distinguishes the published formats.

## Case bank for days 25–30

| Day | Prompt seed | Later change or probe |
|---|---|---|
| 25 EVM | Design a local credit claim with an authorized issuer, beneficiary and expiry. Implement one transition and tests. | Two requests straddle the boundary. The dependency rejects the first attempt. What state remains? |
| 26 EVM | Inspect the integer conversion exercise or a variant of an existing test. Explain the cause and propose the smallest fix. | Review an AI suggestion that rounds to the nearest representable amount. Identify any change in the product contract. |
| 27 EVM | Explain how a contract converts assets to shares. Supply fresh integer amounts and a rounding rule. | A feed is stale, a withdrawal is pending and the user asks about finality. Probe each issue separately. |
| 28 EVM | A wallet displays a completed transfer. A support ticket reports no recipient credit. | A provider changed its view of the canonical block. Ask for a diagnosis before the learner proposes changes. |
| 29 EVM | Implement a local capped distribution with two roles, an expiry and a rounding rule. | An amount is too small to allocate evenly. Probe permissions, total claims, retries, gas and rollback. |
| 30 | Retest the weakest unassisted skill from this course on an unseen domain. | Change at least one input and one failure condition. Keep prior errors visible in the history. |

A 60-minute HLD round can spend 5 minutes on users and scope, 5 on scale, 10 on APIs and data, 15 on flow, 15 on failure and deep dives, 5 on tradeoffs and 5 on debrief. For a 40-minute coding exercise reserve 5 for clarification, 20 for implementation, 10 for tests and 5 for explanation. A clock is a pacing tool.

## Readiness scorecard

Use the 0–3 scale from AGENTS.md. Mark missing evidence U. Score the latest independent demonstration of each criterion, preserving the original score and relevant follow-up. A hint or a tutor-written solution earns at most 1 until a fresh transfer exercise is completed. A professional story must be true. A credible answer may acknowledge lacking production Solidity experience.

| Criterion | Contract and DeFi evidence |
| --- | --- |
| 1. Correctness and safety | Preserves assets and permissions. Handles errors and edge cases safely. |
| 2. Implementation | A tested Solidity transition including a refusal and a boundary. |
| 3. Design | State machine, trust boundaries, external calls and justified tradeoffs. |
| 4. Domain | Explains units, rounding and a changed DeFi example independently. |
| 5. Verification | Defends test coverage, numeric invariants and remaining risk using both labs. |
| 6. Communication | Defends actual project choices and distinguishes new skills from professional tenure. |

Record a row per criterion in notes/rounds/readiness.md with date, prompt, score, observed evidence, help received, highest-risk gap and next retest. Summarize it on day 30.

- **Ready for practice-target interviews** requires a timed mock in this course, completed relevant demo, every criterion at least 2 independently, and no unresolved critical money, access or correctness issue. Match the experience level separately for every job.
- **Targeted repair** means a real attempt exposed a gap. Name the missing behavior, provide a 25-minute drill and retest with new data. A strong score elsewhere cannot offset a critical failure.
- **Insufficient evidence** applies if a mock, artifact or dimension is unassessed. State what to collect next. Do not assign a score for time spent.

Finish with two demonstrated strengths, the top unresolved gap, a truthful pitch, a suitable role description and a 14-day follow-up. Allocate days 1–4 to the weakest concept, 5–8 to project evidence, 9–11 to a fresh round and 12–14 to retesting and role screening. Keep any missing production tenure visible.

## Behavioral probes

Ask for a time the learner handled a risky release, disagreed about architecture, recovered from an incident, changed a decision after evidence or rejected a flawed AI proposal. Ask one question at a time. Probe individual contribution, rejected options, customer impact and a verifiable outcome. Never invent numbers or pressure the learner to identify a client.
