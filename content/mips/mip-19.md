# MIP-19: Reserve Balance-Compatible SETCODEFROM Opcode

**Proposal status:** Draft

**Network status:** Not activated on any network. On November 29, 2026, initcode that executes opcode `0xA7` halted on `rpc.monad.xyz` and `testnet-rpc.monad.xyz`, the same as the `INVALID` opcode, and the official release notes do not mention MIP-19. It requires MIP-23, which is also a Draft.

**Verified:** November 29, 2026, against the [canonical MIP-19 specification](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-19.md), the [official release notes](https://docs.monad.xyz/developer-essentials/changelog/releases) and the public RPC endpoints.

## Summary

MIP-19, by Piotr Dobaczewski, makes the `SETCODEFROM` opcode (`0xA7`) from EIP-8298 work under Monad's reserve balance rules. `SETCODEFROM` sets the current account's code to that of another deployed account, which lets an EOA migrate to regular contract code. MIP-19 follows EIP-8298 except that a delegated account can adopt regular code only in a transaction it sent or with an active reserve of 0. It requires MIP-4 and MIP-23.

## Motivation

EIP-8298 has two goals: code reuse for contracts, and EOA migration. Code reuse does not interfere with Monad's rules, because contracts are exempt from the reserve balance check. EOA migration does. An EOA that adopted regular code would fall under the contract exemption and could have its balance drained, while consensus still admits its in-flight transactions for `k = 3` blocks (`RESERVE_BALANCE_DELAY_BLOCKS`).

## Who can adopt code

- If the current account holds a delegation indicator, `SETCODEFROM` halts exceptionally unless the account is the sender of the transaction or its active reserve (as defined in MIP-23) is 0. The halt happens before `SETCODEFROM_SOURCE_GAS` is charged.
- **Self-sent.** The adopting transaction puts the account in the sender window, so the reserve balance check keeps covering it for the rest of the `k`-block window. This works as in EIP-8298.
- **Zero reserve.** Consensus admits no transaction from an account with a zero reserve, so it can have none in flight. Another account, such as a relayer or ERC-4337 bundler, runs the migration at least `k` blocks after the account sets its reserve to 0.
- Monad's restriction on `CREATE` and `CREATE2` in a delegated account's frame is decided when the frame starts. A `SETCODEFROM` in the frame does not lift it for the rest of that frame. Frames that start after the adoption can create contracts.
- Three EIP-8298 sections do not apply on Monad: block-level access lists (EIP-7928 is not adopted), public mempool rules for frame transactions, and gas costs priced against EIP-8037 and EIP-8038.

## Reserve balance check

The end-of-transaction check changes in two ways. An account holding regular code is exempt only if it is not the transaction's sender and has not sent a transaction in the window. An account with any non-empty code is treated as delegated, where before only a delegation indicator counted. `dippedIntoReserve()` (MIP-4) uses the same rules, so it can now return `true` for an account holding regular code, in its adopting transaction and while it is in the sender window.

## In-flight transactions

Consensus can sequence a transaction signed by the account's key before it sees the adoption, and execution can reach it afterwards. This happens only within `k` blocks of the adoption.

- Consensus must not sequence, and the transaction pool must not propose, a transaction whose sender holds regular code in the state the block is validated against.
- Execution must not invalidate the block for a transaction that was already sequenced. It includes the transaction and fails it before any code runs.
- Signature, chain id, gas limit, intrinsic gas and the sender's balance are validated as today. The transaction's nonce is not validated against the sender's nonce.
- The sender's nonce is set to one above the larger of its nonce and the transaction's nonce. Fees are charged, and the authorization list is processed as in EIP-7702.
- No value is transferred, no code runs, no contract is created and no log is emitted. The trace has one top-level frame that fails with a dedicated status. The receipt has status 0 and `gasUsed` equal to the gas limit.
- For a creation transaction on this path, interfaces such as `eth_getTransactionReceipt` must report as `contractAddress` the address of the top-level frame, derived from the sender's nonce in execution.

## Open points in the spec

- Backwards Compatibility and Security Considerations say "Needs discussion". Test cases are TBD.
- If the account's key is compromised at the moment of adoption, a malicious leader holding the key can fill the window with in-flight transactions, each charged in full, and collect the priority fees. The spec mentions charging only the base fee as an alternative.
- The spec says the design is currently incompatible with MCP and the Cadence consensus architecture, and that another MIP will specify a revised design.
- An editorial note says how EIP-8298 is adopted on Monad would be better documented in a separate MIP.

## Sources

- [Canonical MIP-19 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-19.md): status, adoption rules, reserve balance check, in-flight transaction handling and open questions.
- [MIP-23 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-23.md): the active reserve MIP-19 relies on.
- [Monad release notes](https://docs.monad.xyz/developer-essentials/changelog/releases): no MIP-19 activation listed as of the verification date.

## Discussion

https://forum.monad.xyz/t/mip-19-reserve-balance-compatible-setcodefrom-opcode/572
