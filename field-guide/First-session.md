# Day 1 · What a transaction hash tells you

**0–15 minutes.** Imagine a checkout in React. Your Node.js backend returns a job ID immediately, and a worker later writes an order. You can look up the job before the order exists. A transaction hash has a similar use, but it can be computed from signed bytes even before any node sees them. The critical difference is that independent network participants agree on the order and outcome.

**15–35 minutes.** Consider a local example. A user with 12 units of a fictional token asks to send 3 to a friend holding 1. The user also has enough ETH for gas. A wallet signs a transaction to the token contract. An RPC node accepts the submission. A block eventually includes it, the EVM executes the contract, and a receipt reports its status. If the intended transfer succeeded with no fee on the token, balances are 9 and 4. The user also pays an ETH transaction fee. Inclusion can precede finality. For a real application, compare expected contract, parties and amount to the actual outcome.

**First check.** The wallet shows a hash. The receipt lookup returns nothing. What status should the app show, and why?

*Coach stops here.* Wait for the learner. If needed, separate knowing the request identifier from observing the state change. Use the [Ethereum transaction guide](https://ethereum.org/en/developers/docs/transactions/) to verify details.

**35–75 minutes.** Have the learner draw the stages for an independent example with 20 units and a 7-unit transfer. Ask what a reverted receipt changes. Then ask which fee can remain. Ask separately. Record an initial and final state table with a source for every claim.

**75–105 minutes.** Introduce a new fact. The provider is unavailable, and the user wants to click Send again. Have the learner explain the risks and what they would look up before retrying. Close with an unaided 90-second answer for a wallet engineer.

**105–120 minutes.** Check the card's criteria, record what the learner demonstrated and schedule a changed example.
