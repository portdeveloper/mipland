import { describe, expect, it } from "vitest";
import en from "./en";
import {
  BLOCK_GAS_LIMIT,
  CREATE2_MAX_CODE_SIZE,
  MAX_DEPLOY_CODE_SIZE,
  PARTIAL_CODE_DEPOSIT_COST,
  TX_GAS_LIMIT,
  create2DepositGas,
  createBigDeposit,
} from "@/components/mip21/deposit";
import { K, UNCONFIGURED, active, query, schedule } from "@/components/mip23/reserve";
import { COMPARISON } from "@/components/mip24/GasSection";
import { GAS_BASE, PK_LEN, SIG_LEN, inputLength, verifyGas } from "@/components/mip24/gas";

describe("MIP-21 deposit split", () => {
  it("matches the spec's figures for a maximum-size contract", () => {
    // "Deposit gas (80 * 262,144)" in the spec's numerical reasoning table.
    expect(createBigDeposit(MAX_DEPLOY_CODE_SIZE, 100).gas).toBe(20_971_520);
    // 120 gas per byte at 100 gwei.
    expect(createBigDeposit(MAX_DEPLOY_CODE_SIZE, 100).valueMon).toBeCloseTo(3.145728, 6);
  });

  it("shows why CREATE2 cannot go past the transaction gas limit", () => {
    // The spec's hard limit: 150,000 bytes at 200 gas per byte is 30M gas.
    expect(create2DepositGas(150_000)).toBe(TX_GAS_LIMIT);
    expect(create2DepositGas(CREATE2_MAX_CODE_SIZE)).toBeLessThan(TX_GAS_LIMIT);
    expect(create2DepositGas(MAX_DEPLOY_CODE_SIZE)).toBeGreaterThan(TX_GAS_LIMIT);
  });

  it("reproduces the spec's per-block state growth and cost", () => {
    // ~750 KB today, ~1.87 MB under MIP-21, at a 150M block gas limit.
    expect(BLOCK_GAS_LIMIT / 200).toBe(750_000);
    const bytes = BLOCK_GAS_LIMIT / PARTIAL_CODE_DEPOSIT_COST;
    expect(bytes).toBe(1_875_000);
    // "15 MON in gas and 22.5 MON in value deposits" at 100 gwei.
    expect(createBigDeposit(bytes, 100).valueMon).toBeCloseTo(22.5, 6);
    expect((BLOCK_GAS_LIMIT * 100) / 1e9).toBe(15);
  });

  it("charges no MON at a zero base fee, as in default simulation", () => {
    expect(createBigDeposit(MAX_DEPLOY_CODE_SIZE, 0).valueWei).toBe(BigInt(0));
  });
});

describe("MIP-23 record handling", () => {
  // Test cases R1 to R7 in the spec. Records are (settled, pending, validFrom).
  const r2 = schedule(UNCONFIGURED, 100, 100)!;

  it("R1: an unconfigured account reads as the default", () => {
    expect(query(UNCONFIGURED, 99)).toEqual([10, 10, 0]);
  });

  it("R2 and R3: a setter in block 100 activates at 103", () => {
    expect(r2).toEqual({ settled: 10, pending: 100, validFrom: 100 + K });
    for (const block of [100, 101, 102]) expect(query(r2, block)).toEqual([10, 100, 103]);
  });

  it("R4: a second call in the same block replaces the pending value", () => {
    expect(schedule(r2, 100, 70)).toEqual({ settled: 10, pending: 70, validFrom: 103 });
  });

  it("R5: a call in a later block before activation fails", () => {
    expect(schedule(r2, 101, 80)).toBeNull();
    expect(schedule(r2, 102, 80)).toBeNull();
  });

  it("R6: from block 103 the new value is active and the record is kept", () => {
    expect(query(r2, 103)).toEqual([100, 100, 0]);
    expect(active(r2, 250)).toBe(100);
  });

  it("R7: after activation a new update can be scheduled", () => {
    const r7 = schedule(r2, 103, 90)!;
    expect(r7).toEqual({ settled: 100, pending: 90, validFrom: 106 });
    expect(active(r7, 105)).toBe(100);
    expect(active(r7, 106)).toBe(90);
  });

  it("treats zero as a real setting", () => {
    const zero = schedule(UNCONFIGURED, 100, 0)!;
    expect(active(zero, 102)).toBe(10);
    expect(active(zero, 103)).toBe(0);
  });
});

describe("MIP-24 gas schedule", () => {
  it("matches the spec's test case table", () => {
    // [input length, gas] for cases 1 to 9.
    const cases = [
      [7920, 36012],
      [7888, 36000],
      [7988, 36048],
      [7920, 36012],
      [7988, 36048],
      [7887, 36000],
      [0, 36000],
      [12608, 37776],
      [15752, 38952],
    ];
    for (const [length, gas] of cases) expect(verifyGas(length)).toBe(gas);
  });

  it("lays the input out as pubkey, signature, message", () => {
    expect(PK_LEN + SIG_LEN).toBe(7888);
    expect(inputLength(0)).toBe(7888);
    expect(verifyGas(inputLength(32))).toBe(GAS_BASE + 12);
  });

  it("quotes comparison ratios that follow from the gas figures", () => {
    for (const row of COMPARISON) {
      const ratio = row.contract / row.precompile;
      expect(Number.parseFloat(row.ratio)).toBeCloseTo(ratio, row.ratio.includes(".") && row.ratio.length > 5 ? 2 : 1);
    }
  });
});

describe("Draft page copy", () => {
  const pages = [en.mip19, en.mip20, en.mip21, en.mip23, en.mip24];

  it("states Draft status and no activation on every page", () => {
    for (const page of pages) expect(page.hero.desc).toContain("is a Draft and is not active on any network");
    for (const note of [en.footer.mip19Note, en.footer.mip20Note, en.footer.mip21Note, en.footer.mip23Note, en.footer.mip24Note]) {
      expect(note).toContain("Draft and is not active on any network");
      expect(note).toContain("November 29, 2026");
    }
  });

  it("gives every row a label and text, and every row section a note", () => {
    for (const page of pages) {
      for (const section of Object.values(page) as Record<string, unknown>[]) {
        const rows = section.rows as Record<string, { label: string; text: string }> | undefined;
        if (!rows) continue;
        expect(typeof section.note).toBe("string");
        for (const row of Object.values(rows)) {
          expect(row.label.length).toBeGreaterThan(0);
          expect(row.text.length).toBeGreaterThan(0);
        }
      }
    }
  });
});
