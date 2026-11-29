// MIP-21 parameters and the split of the code deposit between gas and MON.

export const CODE_DEPOSIT_COST = 200; // gas per byte, CREATE and CREATE2
export const PARTIAL_CODE_DEPOSIT_COST = 80; // gas per byte, CREATEBIG
export const MAX_DEPLOY_CODE_SIZE = 262_144; // 256 KiB
export const MAX_DEPLOY_INITCODE_SIZE = 368_640; // 360 KiB
export const CREATE2_MAX_CODE_SIZE = 131_072; // 128 KiB (MIP-2)
export const TX_GAS_LIMIT = 30_000_000;
export const BLOCK_GAS_LIMIT = 150_000_000;

const GWEI = BigInt(1_000_000_000);

/** Deposit gas for a CREATE or CREATE2 deployment: all of it is gas. */
export function create2DepositGas(codeSize: number): number {
  return CODE_DEPOSIT_COST * codeSize;
}

/**
 * CREATEBIG charges 80 gas per byte and the remaining 120 gas per byte as MON
 * at the block's base fee. The MON part is burned.
 */
export function createBigDeposit(codeSize: number, baseFeeGwei: number) {
  const gas = PARTIAL_CODE_DEPOSIT_COST * codeSize;
  const valueWei =
    BigInt(CODE_DEPOSIT_COST - PARTIAL_CODE_DEPOSIT_COST) * BigInt(codeSize) * BigInt(baseFeeGwei) * GWEI;
  return { gas, valueWei, valueMon: Number(valueWei) / 1e18 };
}
