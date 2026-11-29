# MIP-24: SLH-DSA Verification Precompile

**Proposal status:** Draft

**Network status:** Not activated on any network. On November 29, 2026, a call to `0x0000000000000000000000000000000000001002` returned empty data on `rpc.monad.xyz` and `testnet-rpc.monad.xyz`, which is what the spec says the address returns before activation. The official release notes do not mention MIP-24.

**Verified:** November 29, 2026, against the [canonical MIP-24 specification](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-24.md), the [official release notes](https://docs.monad.xyz/developer-essentials/changelog/releases) and the public RPC endpoints.

## Summary

MIP-24, by QEDK, adds one precompile, `VERIFY_SLHDSA_SHA2_128S`, at `0x1002`. It verifies SLH-DSA-SHA2-128s signatures as specified in FIPS 205, in pure mode with the empty context string. It targets high-assurance keys such as account recovery and rotation keys, for example ones held in hardware security modules.

## Motivation

Monad authenticates with secp256k1 and, through the EIP-7951 precompile, secp256r1. Both rest on the elliptic-curve discrete logarithm problem, which a large enough quantum computer solves. SLH-DSA's security depends only on its hash function. The spec presents it as a complement to a lattice-based scheme: an account that signs routine transactions with a lattice key can register an SLH-DSA key for recovery and rotation.

A public key is 32 bytes and a signature is 7,856 bytes, which suits a key that signs rarely. Verifying in contract code takes about 2,123 hash calls on average and up to 3,823, each at least 208 gas through the SHA-256 precompile.

| Case | With precompile (gas) | Contract code (gas) | Ratio |
| --- | --- | --- | --- |
| Excluding calldata, average | 36,000 | 443,055 | 12.3x |
| Excluding calldata, worst case | 36,000 | 796,684 | 22.1x |
| Including calldata, average | 336,520 | 590,263 | 1.75x |
| Including calldata, worst case | 336,520 | 943,892 | 2.80x |

## Input, output and gas

- Input is `pubkey ++ signature ++ message` with no length fields: 32 bytes, 7,856 bytes, then a message of any length, including zero.
- Output is always 32 bytes: 1 for a valid signature, 0 otherwise. The precompile never reverts. Running out of gas is the only way a call fails.
- An input shorter than 7,888 bytes returns 0.
- `gas = 36000 + 12 * ceil(max(0, L - 7888) / 32)`, where `L` is the input length. It is charged in full before verification.
- It does not accept a context string or pre-hashed messages, and does not validate the public key beyond its length.
- It is stateless, can be called with `CALL`, `STATICCALL`, `DELEGATECALL` or `CALLCODE`, and its address is warm at the start of every transaction.
- Before activation, a call to the address returns empty data. A return length other than 32 therefore means the precompile is absent.

## Why this parameter set

- The small sets have the smallest signatures and verify faster than the fast sets: 7,856 bytes against 17,088 for SLH-DSA-SHA2-128f.
- Security category 1 matches secp256k1.
- Every surveyed validator CPU has SHA-256 acceleration. A SHAKE variant would be priced at 132,000 gas against 36,000.
- FIPS 205 is used unmodified so keys held in hardware security modules and key management services can sign.

## Gas price basis

`GAS_BASE` is 6 times `ECRECOVER` (6,000 gas on Monad). A survey of 167 validator nodes found Zen 4 (61%), Zen 5 (37%) and Zen 3 (2%) CPUs. The assumed verifier runs the worst case at 3.87 times `ECRECOVER` on Zen 4, measured on one Ryzen 9 7950X. The Zen 5 figure of 4.6 to 5.0 times is an estimate; no Zen 5 or Zen 3 machine was benchmarked.

## Security considerations

- The precompile provides no domain separation. Chain, contract, nonce and intent must be built into the message by the caller.
- Signature bytes should not be used as a unique identifier or nullifier.
- Activating the precompile does not make any account quantum-resistant. An account stays controlled by its secp256k1 key until the protocol or its own code removes that key's authority.
- The spec says these costs are acceptable for recovery, key rotation and governance actions, and not for routine transaction signing.

## Open points in the spec

- The gas constants rest on one Zen 4 machine and a Zen 5 estimate.
- Whether to add parameter sets with a reduced signature limit once they are final.
- Whether a lattice verifier, such as the ML-DSA precompiles of EIP-8355, should activate in the same upgrade.
- How a future transaction type would refer to this verifier.

## Sources

- [Canonical MIP-24 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-24.md): status, parameters, input and output, gas schedule, rationale, test cases and security considerations.
- [Monad release notes](https://docs.monad.xyz/developer-essentials/changelog/releases): no MIP-24 activation listed as of the verification date.

## Discussion

https://forum.monad.xyz/t/mip-24-slh-dsa-verification-precompile/608
