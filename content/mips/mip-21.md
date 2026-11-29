# MIP-21: Large Contract Deployment Opcode

**Proposal status:** Draft

**Network status:** Not activated on any network. On November 29, 2026, initcode that executes `0xAE 0x02` halted on `rpc.monad.xyz` and `testnet-rpc.monad.xyz`, and the official release notes do not mention MIP-21. It requires MIP-7 (Review) and MIP-20 (Draft), neither of which is active.

**Verified:** November 29, 2026, against the [canonical MIP-21 specification](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-21.md), the [official release notes](https://docs.monad.xyz/developer-essentials/changelog/releases) and the public RPC endpoints.

## Summary

MIP-21, by Category Labs, adds the `CREATEBIG` opcode (`0xAE 0x02`, under MIP-7's extension prefix) for deploying contracts of up to 256 KiB. Today the code deposit of 200 gas per byte must fit in one 30M gas transaction, which caps deployed code at 150,000 bytes before any other gas use, so the protocol limit is 128 KiB. `CREATEBIG` charges 80 gas per byte as gas and the remaining 120 gas per byte in MON at the block's base fee, taken from the deployer's balance and burned.

## Parameters

| Parameter | Value |
| --- | --- |
| `CREATEBIG_SELECTOR` | `0x02` |
| `MAX_DEPLOY_CODE_SIZE` | 262,144 bytes (256 KiB) |
| `MAX_DEPLOY_INITCODE_SIZE` | 368,640 bytes (360 KiB) |
| `CODE_DEPOSIT_COST` | 200 gas per byte |
| `PARTIAL_CODE_DEPOSIT_COST` | 80 gas per byte |

## How CREATEBIG works

`CREATEBIG` takes the `CREATE2` arguments (`value`, `offset`, `size`, `salt`) plus `max_deposit_value`, and derives addresses the same way. It behaves like `CREATE2` except:

1. Initcode can be up to 360 KiB and deployed code up to 256 KiB. It can also deploy code small enough for `CREATE2`.
2. The deployer's balance must be at least `value + max_deposit_value`. If not, it pushes 0 without running the constructor.
3. `max_deposit_value` is deducted before the constructor runs and held in escrow by the `CREATEBIG` frame.
4. When the constructor returns code `R`, 80 gas per byte is charged from the constructor frame's gas.
5. `deposit = 120 * |R| * block.basefee`. If it exceeds `max_deposit_value`, the deployment fails.
6. On success the deposit is burned and the rest of the escrow is credited back. On any failure the full escrow is credited back.

`value` keeps its `CREATE2` meaning as the new contract's endowment. Limits and deposit cost for `CREATE`, `CREATE2` and creation transactions do not change. The MON part of the deposit is not gas and does not count toward the block gas limit. A successful `CREATEBIG` warms the deployed code's hash under MIP-20.

## Why part of the deposit stays in gas

MON paid as value does not count toward block gas, so neither the block gas limit nor the base fee reacts to it. The spec's figures at a 150M block gas limit:

| Charging model | Maximum state per block | Relative to today |
| --- | --- | --- |
| Today (`CREATE`, 200 gas per byte) | about 750 KB | 1x |
| MIP-21 (80 gas per byte) | about 1.87 MB | about 2.5x |
| Full deposit in MON (0 gas per byte) | about 1.01 GiB | about 1,450x |

The price per byte is unchanged: 200 gas at the base fee, whether paid as gas or MON. For a 256 KiB contract sent through a minimal factory with initcode as calldata, the spec works out about 4.28M gas left for the constructor.

## Why a new opcode

Charging the deposit from the creating contract's balance inside `CREATE2` would let callers drain existing factories that run caller-supplied initcode. Deducting it from `value` would make endowments depend on the base fee. `CREATE2`'s stack interface has no room for a cap.

## Using it

- Compilers do not emit `CREATEBIG` yet. The options are Yul's `verbatim_5i_1o` or the deterministic factory contract in MRC-22.
- `eth_call` and `eth_estimateGas` commonly run with a base fee of zero, where `CREATEBIG` charges no deposit. Tooling that sets `max_deposit_value` must simulate with a realistic base fee or compute the deposit directly.
- Contracts that run caller-supplied initcode through `CREATEBIG` should fund the deposit from `msg.value`, not their own balance.
- The escrow is a debit from the deployer's balance and is subject to reserve balance handling like value sent by `CALL`.
- Tracers and indexers need a frame type for `CREATEBIG`, and code that assumes a 128 KiB limit must be updated.

## Open points in the spec

- Test cases and the reference implementation are not filled in yet.
- MIP-20's pricing constants are not set, and must be confirmed by benchmarking at code sizes up to 256 KiB.
- Contracts above 256 KiB are out of scope. The spec expects them to need multi-part uploads.

## Sources

- [Canonical MIP-21 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-21.md): status, parameters, `CREATEBIG` semantics, deposit charging, numerical reasoning and security considerations.
- [MIP-7 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-7.md): the `EXTENSION` prefix `CREATEBIG` uses.
- [MIP-20 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-20.md): code-loading costs for large contracts.
- [Monad release notes](https://docs.monad.xyz/developer-essentials/changelog/releases): no MIP-21 activation listed as of the verification date.

## Discussion

https://forum.monad.xyz/t/mip-21-large-contract-deployment-opcode/594
