# Amount · debugging practice

This offline fixture deliberately contains bugs. Use Node.js and keep the existing tests. The expected starting result is one passing control and three failures. These exercises are separate from the dashboard checks in npm test.

## Day 7

Convert a nonnegative decimal string into six-decimal base units. Accept digits with an optional decimal point followed by one to six digits. Reject scientific notation, whitespace, signs, excess fractional precision and empty input. No implicit rounding is allowed. Choose an exact representation for integer output. Calculate the expected answer for 4.015 by hand and explain how you would serialize it over HTTP.

Predict the output before reading the implementation. Write a TypeScript signature for the operation.

## Day 26

Run `node --test practice/amount.test.mjs`. Identify the earliest incorrect assumption. Add an independent regression case and make the smallest fix that meets the contract. Rerun the tests, review a competing AI patch and explain one limitation that still matters in production.
