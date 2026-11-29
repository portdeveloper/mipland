# Monad Improvement Proposals (MIPs)

MIPs are the formal mechanism for proposing changes to the Monad protocol. Each
MIP describes a self-contained change to the EVM execution layer, gas schedule,
storage model, or consensus interface, along with rationale, compatibility
notes, and a path to activation.

## Currently live on mipland.com

- **MIP-3: Linear Memory.** Final, active on Monad mainnet since the
  MONAD_NINE upgrade on March 19, 2026. Replaces the EVM's quadratic
  memory-expansion cost with a linear one, and caps memory at 8 MB per
  transaction, shared across call frames; see `mip-3.md`.
- **MIP-4: Reserve Balance Introspection.** Final, active on Monad mainnet
  since MONAD_NINE on March 19, 2026. Adds a precompile at `0x1001` that lets a
  contract check mid-execution whether the transaction would fail the reserve
  balance check; see `mip-4.md`.
- **MIP-7: Extension Opcodes.** In Review, not active on any network. Reserves
  opcode `0xAE` as a prefix for Monad-specific opcodes, so they can't collide
  with future Ethereum opcodes; see `mip-7.md`.
- **MIP-8: Page-ified Storage.** Final, active on Monad mainnet since the
  MONAD_TEN upgrade on September 2, 2026. Groups 128 storage slots into 4 KB
  pages and charges cold access per page instead of per slot; see `mip-8.md`.
- **MIP-10: Deterministic RaptorCast.** In Review, rolling out: since v0.16.2
  (mainnet September 10, 2026) nodes publish block proposals in the v1 format
  and still accept v0. Puts every chunk of a proposal under one Merkle root and
  derives which validator gets each chunk from a public seed; see `mip-10.md`.
- **MIP-11: Automatic Priority Fee Distribution.** Draft, not active on any
  network. Sends each block's priority fees to the leading validator's staking
  pool instead of its beneficiary address. The spec gives no value for the minimum amount
  and leaves commission handling unclear; see `mip-11.md`.
- **MIP-12: Decrease Block Time.** Final; its 400ms to 300ms target vote pace
  activated on Monad mainnet at round 89,758,000 (July 23, 2026). Per-block
  transaction, gas, and byte limits fell 25%; the block reward fell from 25 to
  18 MON (28%). At the nominal cadence, capacity limits per second stay the
  same while rewards change from 62.5 to 60 MON per second. Target cadence does
  not guarantee observed latency or finality; see `mip-12.md` for dated sources.
- **MIP-15: Glamsterdam EIP Activation.** In Review, not active on any
  network. Adopts six EIPs from Ethereum's Glamsterdam upgrade (EIP-7708,
  EIP-7843, EIP-7981, EIP-7997, EIP-8024, EIP-8246) and explains why Monad
  leaves the others out; see `mip-15.md`.
- **MIP-16: JSON-RPC Query Methods.** In Review, not served by any Monad client
  release (the public RPC answers `-32601`). Adds `eth_queryBlocks`,
  `eth_queryTransactions`, `eth_queryLogs`, `eth_queryTraces` and
  `eth_queryTransfers`, with server-side filters, field selection, joins and
  block-aligned pagination; see `mip-16.md`.
- **MIP-18: Call Stack Introspection Opcodes.** In Review, not active on any
  network. Adds `CALLSTACKDEPTH` (`0xAE 0x00`) and `CALLERN` (`0xAE 0x01`)
  under MIP-7's extension prefix, 2 gas each; see `mip-18.md`.

- **MIP-19: Reserve Balance-Compatible SETCODEFROM Opcode.** Draft, not active
  on any network. Adopts EIP-8298's `SETCODEFROM` (`0xA7`) so an EOA can move
  to regular contract code, and keeps a migrated account under the reserve
  balance check for 3 blocks; see `mip-19.md`.
- **MIP-20: Linear Code-Loading Costs.** Draft, not active on any network.
  Replaces the flat 10,100 gas cold contract access with a charge that grows
  with code size. The new constants are TBD; see `mip-20.md`.
- **MIP-21: Large Contract Deployment Opcode.** Draft, not active on any
  network. Adds `CREATEBIG` (`0xAE 0x02`) for contracts up to 256 KiB, paying
  80 gas per byte and the rest of the code deposit in MON; see `mip-21.md`.
- **MIP-23: Account-configurable Reserve Balance.** Draft, not active on any
  network. Lets an account set its own reserve through the precompile at
  `0x1001`, effective 3 blocks later. The default stays 10 MON; see
  `mip-23.md`.
- **MIP-24: SLH-DSA Verification Precompile.** Draft, not active on any
  network. Adds a precompile at `0x1002` that verifies FIPS 205
  SLH-DSA-SHA2-128s signatures for 36,000 gas plus 12 per message word; see
  `mip-24.md`.

## Final proposals without an explainer page

These are short enough that mipland.com has no page for them. Facts below were
checked on November 29, 2026 against the specs at revision `fb172f8`, the
official release notes and the public RPC endpoints.

- **MIP-2: Increase Contract Code Size Limit.** Final. Sets the maximum
  contract code size to 131,072 bytes (128 KB, up from Ethereum's 24,576) and
  the maximum initcode size to 262,144 bytes (256 KB, up from 49,152). The
  200 gas per byte deposit cost and the initcode word cost are unchanged, and
  there is no extra gas for loading large code. Mainnet and testnet both
  accept a 131,072-byte contract and reject 131,073 bytes. The release notes
  show the 128 KB limit arriving with the MONAD_TWO revision in March 2025,
  before MIP-2 was written in February 2026.
  [Spec](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-2.md).
- **MIP-5: Fusaka EIP Activation.** Final, active on Monad mainnet since the
  MONAD_NINE upgrade on March 19, 2026. Activates three EIPs from Ethereum's
  Fusaka upgrade: EIP-7823 (upper bounds for MODEXP inputs), EIP-7883 (MODEXP
  gas cost increase) and EIP-7939 (the `CLZ` count-leading-zeros opcode). It
  leaves out EIP-7951 (already active on Monad), the consensus and data
  availability EIPs (7594, 7917, 7918), and EIP-7825 and EIP-7934, because
  Monad sets its own transaction gas limit (30M) and block size (2 MB).
  [Spec](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-5.md).
- **MIP-6: MONAD_NINE Network Upgrade.** Final. A meta proposal that defines
  the MONAD_NINE upgrade as MIP-3, MIP-4 and MIP-5, activated on testnet on
  March 10, 2026 and on mainnet on March 19, 2026, both at 14:30 UTC.
  [Spec](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-6.md).

Other proposals in the monad-crypto/MIPs repository have no explainer on
mipland.com yet. The home page lists every MIP and MRC with its current
status.
