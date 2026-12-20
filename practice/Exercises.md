# Day 26 · Refund exercise

Open the deliberately faulty [Refund.sol](Refund.sol) and the [Day 26 lesson](../course/days/26.md). Work on a local copy using the Solidity environment you chose on Day 15. The contract models one order, uses internal numbers and sends no funds.

1. Deploy a fresh local copy in your test. Read paid and returned.
2. Request 6, then request 6 again on the same instance. Record both results.
3. Write an expectation that refuses the second request without changing the earlier total.
4. Make the smallest correction. Run the failing case again. Cover zero, exact remaining amount and a request after the balance is exhausted.
5. Explain whether automatically shrinking the second request would follow the stated rule.

Use your selected runner’s usual local test command. The dashboard’s npm test command checks the study application only. The written answer is hidden under **Compare your work** on Day 26.
