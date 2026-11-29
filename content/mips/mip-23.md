# MIP-23: Account-configurable Reserve Balance

**Proposal status:** Draft

**Network status:** Not activated on any network. On November 29, 2026, the reserve balance precompile at `0x1001` answered `getK()` and `getReserveBalance(address)` with "method not supported" on `rpc.monad.xyz` and `testnet-rpc.monad.xyz`, while `dippedIntoReserve()` (MIP-4) succeeded. The official release notes do not mention MIP-23.

**Verified:** November 29, 2026, against the [canonical MIP-23 specification](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-23.md), the [official release notes](https://docs.monad.xyz/developer-essentials/changelog/releases) and the public RPC endpoints.

## Summary

MIP-23, by QEDK, lets an account configure its own reserve balance by extending the reserve balance precompile at `0x1001`. An account can select any `uint256` amount in wei, including zero. Accounts that configure nothing keep the default of 10 MON. A change activates `K = 3` blocks after the block that makes it. It requires MIP-4 and MIP-8.

## Motivation

One reserve does not suit every account. An account that mainly transfers MON may want a smaller reserve, so more of its balance can move without waiting to be eligible for an emptying transaction. An account that sends many transactions in quick succession may want a larger one, because the reserve caps the total gas fees of its transactions that consensus has accepted and execution has not reached. EIP-7702 delegated accounts need control over the balance protected against transfers made through their delegated code, for example to let a sponsored transaction move the whole balance.

## Precompile methods

| Method | Selector | Gas | Purpose |
| --- | --- | --- | --- |
| `getK()` | `0xee39e7a0` | 100 | Returns `K` |
| `getReserveBalance(address)` | `0x15226b54` | 25,000 | Returns `(activeReserve, pendingReserve, validFrom)` |
| `setReserveBalance(uint256)` | `0x0cbbb4f6` | 150,000 | Schedules a new reserve, returns `validFrom` |

The three gas charges are draft values that need benchmarking. The existing `dippedIntoReserve()` selector stays `0x3a61584e`.

- The new methods must be called with an ordinary `CALL`. `STATICCALL`, `DELEGATECALL`, `CALLCODE`, calls in a static context and calls with value fail.
- `setReserveBalance` changes only the immediate caller's record. It never uses `tx.origin` or an address from calldata. A delegated account that calls it sets its own record, whoever pays for the transaction. A helper contract that calls it sets the helper's record.
- Anyone can query any address. The returned reserve is a threshold, not a balance.
- Configuration neither transfers nor escrows MON, and the value may exceed the account's balance.

## Scheduling

A setter call in block `b` schedules activation at `b + K`.

- A second call in the same block replaces the pending value and keeps the same `validFrom`.
- A call in a later block, before activation, fails. An unactivated update cannot be cancelled, replaced or postponed.
- After activation another update can be scheduled.
- A setter call does not change the threshold for its own transaction or for later transactions in the same block.

Example from the spec's test cases, for an unconfigured account `X`: `setReserveBalance(100)` in block 100 returns 103. In blocks 100 to 102 `getReserveBalance(X)` returns `(10, 100, 103)`. From block 103 it returns `(100, 100, 0)`.

Records live in the precompile account's storage, three slots per address on one page-aligned location: `settledReserve`, `pendingReserve`, `validFrom`.

## Consensus and execution

- Consensus validates block `n` against the execution state after block `n - K`, and starts an account's gas budget at the smaller of its balance and its reserve in that state.
- At each block boundary the budget is capped at that block's reserve. A scheduled reduction therefore clamps the budget from the block where it activates.
- A scheduled increase does not top up the budget by itself. It counts once a snapshot at or after activation is used, ordinarily `2K` blocks after the call.
- Execution replaces the global 10 MON cap with the account's active reserve. The protected amount is the smaller of the balance before the transaction and the active reserve. Temporary dips are still allowed if the final check passes.
- Which accounts are protected does not change. An ordinary contract can record a configuration and stays exempt.

## Security considerations

- The precompile authorizes the immediate account context. Delegated wallet code must authenticate configuration requests, or a module could set the reserve to zero or very high.
- Changing delegation does not reset the configuration.
- A delegated account with a zero reserve generally cannot pay for a transaction to raise its own reserve. A sponsored call can. An undelegated account can use an emptying transaction when eligible.

## Open points in the spec

- The activation fork is specified separately, and the gas charges need benchmarking.
- Reserve accounting now loads one more storage page, so the spec says gas repricing (account warming or `CALL*`) might be needed.
- The spec says the design is not inherently incompatible with MCP and the Cadence consensus architecture, and that another MIP will specify a revised design.

## Sources

- [Canonical MIP-23 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-23.md): status, parameters, precompile interface, scheduling rules, consensus and execution accounting, test cases.
- [MIP-4 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-4.md): the precompile MIP-23 extends.
- [Monad release notes](https://docs.monad.xyz/developer-essentials/changelog/releases): no MIP-23 activation listed as of the verification date.

## Discussion

https://forum.monad.xyz/t/mip-23-account-configurable-reserve-balance/598
