# Choose when you reach the build

The decision is reserved for Day 15, planned for January 3, 2027. Start after Days 1–14 have each passed. Check progress.json for an existing decision. Use it if one is saved.

## The first question

Which two financial workflows do you want to build? You could choose a mock stablecoin escrow and a share vault, a refund contract and a fee splitter, or your own pair.

In a guided session, wait for the answer. In independent study, write your choices before continuing. If you need more time, save a pause. The tutor asks when you return to start the build.

## What each option teaches

- An escrow holds a simulated deposit until a permitted release or refund. Test a second payout after the first succeeds.
- A share vault accepts assets and issues shares. Test small deposits, the first deposit and rounding.
- A refund contract limits how much a merchant can return for a purchase. Test repeated partial refunds.
- A splitter distributes whole units across recipients. Test who keeps any leftover units.

## Select the local environment

Which tools would you like to use for local Solidity tests? Review the [Foundry installation guide](https://getfoundry.sh/introduction/installation/) or [Hardhat getting started guide](https://hardhat.org/docs/getting-started) if helpful. Choose a compatible setup that works on your machine. Confirm the local test runner and compiler version. Use the local sample project and run its example test before adding your own contracts. Keep real keys and public deployments out of the exercises.

What should each demonstration prove? Describe a successful action, a forbidden action and a balance check for each lab. The setup and demonstration are open decisions as well.

## Save your choice

Open Day 15 on the dashboard and choose **Record project choice**. Enter both workflows, the local tools and your demo checks. Alternatively, have the tutor ask one question at a time and use the confirmed values with the choose command in [README](../README.md). Wait for agreement before installing or scaffolding anything. Use projects/brief.md for actors, amounts, assumptions, permitted changes and limits. Follow the [lab checklist](Architecture.md) for the 13 hours available.
