# From a web request to a Solidity call

Short mentor examples for days 1–13. Use only the current concept and save the follow-up for the learner. These examples fit inside the existing teaching time. The code fragments illustrate reasoning and are separate from project setup.

## Days 1–2 · What is shared?

Imagine three firms need to agree which customer owns a receipt. A single database is usually simpler if all three already trust one operator. A public blockchain allows independently operated computers to check a common history and apply the same rules. That comes with fees, public visibility and time to finality. Ask which records should stay private even if a proof of payment is public.

A [block](https://ethereum.org/en/developers/docs/blocks/) references a parent and commits to data including transactions and the resulting state. Changing an earlier block also changes what its descendants must reference. The network's consensus rules determine the accepted history. Linking blocks alone cannot decide between competing valid branches.

A wallet helps the user control an [account](https://ethereum.org/en/developers/docs/accounts/). A provider exposes an RPC interface. A [node](https://ethereum.org/en/developers/docs/nodes-and-clients/) can check execution and consensus rules without being a validator. Validators participate in proposing or attesting to blocks. Ask which party can withhold a UI response even if the transaction executed.

## Days 3–5 · Follow a call

A sender has next nonce 8. If the sender signs two alternative transactions at nonce 8 on the same chain, they compete for the same position in that account's sequence. Two otherwise similar actions at 8 and 9 can both execute. This distinction matters when the first HTTP submission times out. Ask why an application still needs a business request ID.

A simplified gas example uses 40,000 gas at an effective 15 gwei per gas. The execution fee is 600,000 gwei or 0.0006 ETH. This excludes other possible fees such as rollup data costs. Ask for the cost if gas used halves and price doubles. Keep token value and gas units separate.

A TypeScript client uses the [contract ABI](https://docs.soliditylang.org/en/latest/abi-spec.html) to encode a function selector and arguments and to decode outputs or logs. A storage write changes contract state. An event records an observation for consumers. Two event records can refer to one transaction. Ask what a backend must check beyond the event name.

## Days 6–9 · Read a small Solidity example

Consider a nonfinancial registration. The following fragment lives inside a contract. It illustrates `msg.sender`, an event, a custom error and a storage write. Read it aloud before trying a different exercise. It has not been compiled as a standalone contract.

```solidity
mapping(address => bool) public joined;
event Joined(address indexed member);
error AlreadyJoined();

function join() external {
    if (joined[msg.sender]) revert AlreadyJoined();
    joined[msg.sender] = true;
    emit Joined(msg.sender);
}
```

Ask what happens on a second call from the same account. Later, ask what changes if another contract calls join on someone's behalf. Contrast the direct caller with a user identity from a web session. A new requirement for administrators to enroll a member needs a permission model.

A TypeScript API may use a type like the one below. Keep raw amounts in exact integers. Represent those integers as decimal strings across a JSON boundary. The compiler cannot validate an arbitrary HTTP body. Ask where you would validate these fields and how to distinguish an observation from a credit.

```typescript
type Observation = Readonly<{
  chainId: number
  blockHash: string
  transactionHash: string
  logIndex: number
  tokenAddress: string
  amountBaseUnits: bigint
}>
```

For an external call, teach the sequence of validating inputs, updating state that prevents a duplicate effect and handling the dependency result. Explain what reverts together and what an offchain service must reconcile separately. Review [Solidity security considerations](https://docs.soliditylang.org/en/latest/security-considerations.html) against the compiler version chosen later.

## Days 10–13 · Compare three economic models

**Swap.** A constant-product illustration ignores fees. With reserves of 200 X and 600 Y, adding 50 X leaves 480 Y because the product stays at 120,000. The quoted output is 120 Y. Have the learner explain how another trade before inclusion can change it.

**Borrowing.** A fictional asset has 8 price decimals. A raw price of 250,000,000 represents 2.50 quote units per token. Four tokens are worth 10 quote units before any haircut. Ask what happens if token decimals are confused with feed decimals. Require a separate answer about freshness. Consult the [feed interface](https://docs.chain.link/data-feeds/api-reference).

**Vault.** A simple existing pool has 300 underlying units backing 200 shares. An incoming deposit of 30 units corresponds to 20 shares before fees. A one-unit deposit would round down to zero shares under the same simplified formula. Have the learner explain which party bears rounding and compare the model with the [ERC-4626 standard](https://eips.ethereum.org/EIPS/eip-4626) and [OpenZeppelin implementation notes](https://docs.openzeppelin.com/contracts/5.x/erc4626). Do not present this example as the library formula.

Finish with one changed assumption. A wallet now supports another chain with a token of the same symbol. Ask which identifiers, bridge assumptions and settlement policy must change before the product displays a combined amount.
