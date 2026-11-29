# MIP-20: Linear Code-Loading Costs

**Proposal status:** Draft

**Network status:** Not activated on any network. The spec lists all three new gas constants as TBD, and the official release notes do not mention MIP-20.

**Verified:** November 29, 2026, against the [canonical MIP-20 specification](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-20.md) and the [official release notes](https://docs.monad.xyz/developer-essentials/changelog/releases).

## Summary

MIP-20, by Category Labs, changes how loading contract code is priced. Today a cold access to a contract costs 10,100 gas (`COLD_ACCOUNT_ACCESS_COST`) whether the contract is 1 byte or 128 KiB. MIP-20 charges a cold code load in proportion to code size, tracks loaded code in a warm set separate from warm accounts, and reprices `COLD_ACCOUNT_ACCESS_COST` to cover only the account access and code size lookup.

## Motivation

- **Small contracts.** The flat price charges every call for the code loading and analysis work of the largest permitted contract.
- **Alignment.** MIP-3 used benchmarking to align memory costs with hardware performance. The same can be done for code loading.
- **Larger contracts.** Any future increase to the code size limit has to address this pricing first.

## Pricing

For a code-loading operation on code `C` whose hash is not yet warm, charge after the account access cost:

`G_code = CODE_LOAD_BASE_COST + CODE_LOAD_WORD_COST * ceil(|C| / 32)`

The new values of `COLD_ACCOUNT_ACCESS_COST`, `CODE_LOAD_BASE_COST` and `CODE_LOAD_WORD_COST` are all TBD. `WARM_STORAGE_READ_COST` is 100 today.

Code must not be loaded in full until `G_code` is charged. For calls it is charged to the caller before the 63/64 rule is applied. If the caller cannot pay, the operation fails with out-of-gas and the code is not loaded.

## What loads code

- `CALL`, `CALLCODE`, `DELEGATECALL` and `STATICCALL` load the code at the call's address. If that address holds an EIP-7702 delegation indicator, the delegation target's code is loaded instead. Reading the indicator is part of the account access.
- `EXTCODECOPY` with a non-zero `size` and an `offset` inside the code loads the target's code. It does not follow delegation indicators. A copy that overlaps the code at all is charged for the whole code.
- The transaction's `to` address has its code loaded. `G_code` is deducted from the gas left after intrinsic gas, before execution begins. Nothing is charged for this today, and the 21,000 intrinsic cost is unchanged.
- `EXTCODESIZE` is not a code load. It needs only the size, so it is priced as an account access. `BALANCE`, `EXTCODEHASH` and calls to accounts without code are affected only by the change to `COLD_ACCOUNT_ACCESS_COST`.
- Empty code, including at precompile addresses, is not a code load.

## Warm code set

- A new set of warm code hashes starts empty in every transaction. A hash is added when its code is loaded, or when a contract is created with that code.
- It is keyed by code hash, so addresses with identical code share one entry. The spec's example is factory-deployed pool contracts called in sequence by a multi-hop swap.
- It is separate from warm accounts. Otherwise a `BALANCE` followed by a `CALL` would load the code at no cost.
- Access lists do not add to it, because their price is fixed at validation and cannot depend on code size.
- Changes are rolled back when a frame reverts or halts exceptionally.

## Backwards compatibility

- Loads of small contracts may become cheaper than today and loads of large contracts more expensive, depending on the final constants.
- Transactions and contracts that hard-code gas budgets may run out of gas. Budgets that cover nested code loads, such as fixed transaction gas limits or relayed calls, are affected. Gas estimation accounts for the new costs.
- Contracts that store data as code and read it with `EXTCODECOPY` are charged according to the size of the data contract.

## Differences from EIP-7907

MIP-20 does not raise the code size limit, has no free threshold for small contracts, adds no code size field to the account state, and takes its constants from benchmarking Monad clients.

## Open points in the spec

- The three gas constants, the gas benchmarking rationale, the test cases and the reference implementation are not filled in yet.
- If the cost of a cold call falls below the 2,300 gas stipend, the spec plans to discuss the effect on contracts that rely on the stipend.

## Sources

- [Canonical MIP-20 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-20.md): status, constants, code-loading operations, warm code set, pricing and backwards compatibility.
- [Monad release notes](https://docs.monad.xyz/developer-essentials/changelog/releases): no MIP-20 activation listed as of the verification date.

## Discussion

https://forum.monad.xyz/t/mip-20-linear-code-loading-costs/593
