# Financial lab checklist

Use this after the [project decision](Project-choice.md). Build in a local, simulated environment. Check the behavior of your chosen contracts and libraries before claiming that they follow a standard.

| Days | Time | Finish with |
|---|---:|---|
| 15 | 2 hours | Both workflows, local tools, a passing sample and two short briefs |
| 16–18 | 3 hours | Lab A with one permitted action, one refusal and a test that prevents duplicate payment |
| 19–20 | 2 hours | Lab B with hand calculations, a rule for precision and boundary tests |
| 21–22 | 4 hours | Repeatable setups, test sequences, a failed action and a safe recovery |
| 23–24 | 2 hours | A review of permissions, reproducible instructions and two technical demonstrations |

## Record one row for each attempt

| Starting balances | Caller | Action | Expected result | Observed result | Evidence |
|---|---|---|---|---|---|
| 7 units available, 0 paid | Unapproved caller | Request 7 | Refuse and retain 7 | Fill after the run | Saved balances and test output |

Identify how each user can recover after a failed action. Explain what must always stay true. Keep a separate column for any units reserved as fees. If you use a different workflow, replace the example entirely with your own case.

## Demonstrate the result

Write projects/Demo.md with the local setup, the commands you actually ran, expected output, actual output and one untested assumption per contract. The two demonstrations can be independent.
