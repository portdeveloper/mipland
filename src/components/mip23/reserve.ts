// MIP-23 record handling, following the spec's reference pseudocode.

export const K = 3; // consensus-execution delay, in blocks
export const DEFAULT_RESERVE = 10; // MON

/** A stored configuration record. `validFrom` of 0 means unconfigured. */
export interface ReserveRecord {
  settled: number;
  pending: number;
  validFrom: number;
}

export const UNCONFIGURED: ReserveRecord = { settled: 0, pending: 0, validFrom: 0 };

/** The reserve execution applies in `block`. */
export function active(record: ReserveRecord, block: number): number {
  if (record.validFrom === 0) return DEFAULT_RESERVE;
  return block < record.validFrom ? record.settled : record.pending;
}

/** What getReserveBalance returns: (activeReserve, pendingReserve, validFrom). */
export function query(record: ReserveRecord, block: number): [number, number, number] {
  const current = active(record, block);
  if (record.validFrom !== 0 && block < record.validFrom) return [current, record.pending, record.validFrom];
  return [current, current, 0];
}

/**
 * setReserveBalance in `block`. Returns the new record, or null when an
 * update from an earlier block has not activated yet.
 */
export function schedule(record: ReserveRecord, block: number, reserve: number): ReserveRecord | null {
  const validFrom = block + K;
  if (record.validFrom !== 0 && block < record.validFrom) {
    if (record.validFrom !== validFrom) return null;
    return { settled: record.settled, pending: reserve, validFrom };
  }
  return { settled: active(record, block), pending: reserve, validFrom };
}
