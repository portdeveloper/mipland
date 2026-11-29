// MIP-24 input layout and gas schedule.

export const PRECOMPILE_ADDRESS = "0x0000000000000000000000000000000000001002";
export const PK_LEN = 32;
export const SIG_LEN = 7856;
export const GAS_BASE = 36_000;
export const GAS_PER_WORD = 12;

/** Gas for a call with `inputLength` bytes of input. Depends only on the length. */
export function verifyGas(inputLength: number): number {
  const words = Math.ceil(Math.max(0, inputLength - PK_LEN - SIG_LEN) / 32);
  return GAS_BASE + GAS_PER_WORD * words;
}

/** Input length for a message of `messageLength` bytes. */
export function inputLength(messageLength: number): number {
  return PK_LEN + SIG_LEN + messageLength;
}
