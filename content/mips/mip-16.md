# MIP-16: JSON-RPC Query Methods

**Proposal status:** Review

**Network status:** Not served by any Monad client release. On November 29, 2026, `rpc.monad.xyz` and `testnet-rpc.monad.xyz` answered `eth_queryBlocks` and `eth_queryLogs` with `-32601` (method not found), and the official release notes (latest listed release v0.16.7) do not mention the methods. A monad-bft pull request that starts the indexing backend ([#2945](https://github.com/category-labs/monad-bft/pull/2945)) is open. MIP-16 moved from Draft to Review on November 19, 2026 ([MIPs #89](https://github.com/monad-crypto/MIPs/pull/89)).

**Verified:** November 29, 2026, against the [canonical MIP-16 specification](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-16.md), the [official release notes](https://docs.monad.xyz/developer-essentials/changelog/releases) and the public RPC endpoints.

## Summary

MIP-16, by Kevin Koste, Kyle Scott, Jay Miller and Andre Benedito, adds five JSON-RPC methods for reading raw chain history: `eth_queryBlocks`, `eth_queryTransactions`, `eth_queryLogs`, `eth_queryTraces` and `eth_queryTransfers`. Each scans a contiguous block range, oldest-first or newest-first, and returns the objects that match a server-side filter. A request can select which fields to return and join related blocks and transactions. All five take the same request shape and return the same response shape. They use the `eth_` namespace because nothing in the interface is Monad-specific. No existing method changes.

## Motivation

The spec names four gaps in the standard JSON-RPC interface:

- **Filtering.** Only `eth_getLogs` filters. Finding every transaction sent to an address means fetching whole blocks and filtering on the client.
- **Relations.** Logs plus their transactions takes N+1 requests: one for the logs, then one per transaction.
- **Field selection.** Every method returns a fixed schema, so a client that wants a block number and timestamp also gets `logsBloom` and the rest.
- **Pagination.** `eth_getLogs` over large ranges times out and needs client-side workarounds. Blocks, transactions and traces have no range query at all.

## Request

`params` is a single-element array holding one request object. Every field is optional. Any other key in the request object fails with `-32602`.

| Field | Type | Notes |
| --- | --- | --- |
| `fromBlock`, `toBlock` | `QUANTITY` or tag (`latest`, `earliest`, `safe`, `finalized`) | Inclusive. Tags resolve on the server at query time. |
| `order` | `asc` (default) or `desc` | In `desc`, `fromBlock` is the upper bound. |
| `target` | `QUANTITY`, at least `0x1` | Target number of primary objects per page. Without it, no target ends a page. |
| `filter` | object | Method-specific. Fields are ANDed; an array value matches any element. |
| `fields` | object | The primary type's key selects its fields; any other key joins a relation. Each value is a list of field names or the string `"all"`. |

Defaults: in `asc`, `fromBlock` is `earliest` and `toBlock` is `latest`; in `desc` it is the reverse. An inverted range fails with `-32602`.

Filter rules: a filter field takes one value or a non-empty array. `null`, an empty array, a `null` array entry and an unknown filter key all fail with `-32602`. To leave a field unconstrained, omit it. The spec rejects empty values, unlike `eth_getLogs`, because an empty list built at runtime would otherwise match everything.

Field rules: if `fields` is omitted, the response has every field of the primary objects and no relations. If `fields` is present it must contain the primary type's key. An empty list, an unsupported relation and an unsupported field name fail with `-32602`. Objects never include fields the request did not select.

Filters per method:

- `eth_queryBlocks`: `miner`. No relations.
- `eth_queryTransactions`: `from`, `to`, `selector` (first 4 bytes of input; shorter input never matches). Relation: `blocks`.
- `eth_queryLogs`: `address`, `topics`. Relations: `transactions`, `blocks`. `topics` is a non-empty array of up to 4 positional entries matched the way `eth_getLogs` matches them: a hash, a non-empty array of hashes, or `null` as a wildcard for that position. A log needs at least as many topics as the filter has entries, so `[A, null]` matches `[A, B]` but not `[A]`.
- `eth_queryTraces`: `from`, `to`, `selector`, `includeReverted`. Relations: `transactions`, `blocks`. Covers call frames from system transactions and calls to precompiles.
- `eth_queryTransfers`: `from`, `to`, `includeReverted`. Relations: `transactions`, `blocks`. A transfer is any call frame with `value > 0` whose type is not `DELEGATECALL` or `CALLCODE`, since those move no value. Transfer objects use the trace schema.

`includeReverted` is a single boolean. If it is omitted or `false`, the server leaves out traces and transfers with `reverted: true`.

## Objects

Transaction objects combine transaction and receipt fields, without receipt `logs`. Block objects leave out `transactions`, `uncles` and `withdrawals`. Block, transaction and log objects use the same field names and encodings as the existing `eth_get*` methods.

A trace object is one call frame, without its nested calls or logs. Its `type` is `CALL`, `CALLCODE`, `DELEGATECALL`, `STATICCALL`, `CREATE`, `CREATE2` or `SELFDESTRUCT`. `error` reports a failure of that frame itself. `reverted` is `true` if the frame's state changes were discarded, because the frame failed or because an ancestor frame failed.

The method sections list the minimum fields every implementation must support. Appendix 1 of the spec is normative for Monad at revision `MONAD_TEN` and lists every field Monad supports for blocks, transactions, logs and traces.

## Response

`data` holds one array per object type: the primary objects, plus one array per joined relation. Responses are normalized: a related object appears once even if several primary objects reference it, and only if a primary object in the response references it. Only many-to-one relations are joinable (a log's transaction, a log's block), so a response never holds more related objects of a type than primary objects.

The spec recommends joining on the related type's ordering key: `blockNumber` = `blocks.number` for blocks, and (`blockNumber`, `transactionIndex`) on both sides for transactions. Clients should select those fields on both sides. Joining on hashes (`transactionHash` = `transactions.hash`) also works but needs larger fields.

Arrays are sorted by ordering key (blocks by number; transactions by block and index; logs by block and log index; traces and transfers by block, transaction index and `traceAddress`), descending in `desc` mode, including within a block.

The response also carries `fromBlock`, `toBlock` and `cursorBlock`, each as `{ number, hash, parentHash }`. Every object and block reference in one response comes from the same canonical chain.

## Block-aligned pagination

A page is a run of whole blocks from `fromBlock` through `cursorBlock`. The server scans block by block and ends the page at the first of:

1. **Range end:** it finishes scanning `toBlock`.
2. **Target reached:** a block brings the count to `target` or more. The whole block is included, so a page can exceed `target`. This applies only if the request includes `target`.
3. **Budget reached:** the server's own limit (time, size or object count) runs out partway through a block. That block's partial results are dropped and the page ends at the previous block.

If the budget runs out inside `fromBlock` itself, the request fails with `-32005`. Once a block is complete, the server must return the page. Related objects do not count toward `target`, though they can use up the server's budget.

Spec example: `asc`, blocks 10 to 20, `target` 100, with 40, 0, 55 and 30 matches in blocks 10 to 13. With no budget hit, the page ends at 13 with 125 objects. If the budget runs out while scanning 13, it ends at 12 with 95. If it runs out while scanning 10, the request fails with `-32005`.

The object count never tells a client whether it is done; only `cursorBlock` does. The query is complete when `cursorBlock.number` equals `toBlock.number`. Otherwise, repeat the request with only `fromBlock` changed: `cursorBlock + 1` in `asc`, `cursorBlock - 1` in `desc`.

## Reorg detection and recovery

This part of the spec is informative: it recommends client behavior and adds no requirements.

Paging toward the tip in `asc`, a client compares each page's `fromBlock.parentHash` with the previous page's `cursorBlock.hash`. A mismatch means a reorg replaced that `cursorBlock` or one of its ancestors.

To recover, the client keeps the number and hash of each processed page's `cursorBlock`, with at least one of them at or below the `finalized` block. It then calls `eth_queryBlocks` with `order: "desc"`, `fromBlock: "latest"`, `toBlock` at its oldest kept block and fields `number` and `hash`, fetching further pages if needed. The first returned block whose hash matches a kept reference at the same number is the recovery point: discard everything above it and resume from the next block. A finalized block can't be replaced, so a kept reference at or below it always matches. If nothing matches, the client discards all stored data and restarts.

## Errors

| Code | Meaning |
| --- | --- |
| `-32601` | Method not found: the node predates MIP-16. |
| `-32004` | Method not supported: the node knows the method but is configured not to serve it (for example, no trace index). |
| `-32602` | Invalid params: an unknown key in the request, `filter` or `fields`; a `null` or empty filter value; a `fields` object without the primary type's key; an empty field list; an unsupported relation or field name; a `target` of `0x0`; or an inverted range. |
| `-32001` | Resource not found: a block in the range is outside the node's availability window for that method (pruned, never indexed, or not produced yet). The node must not return a truncated result. |
| `-32005` | Limit exceeded: a server-imposed limit was hit. For the page budget, only when it ran out inside `fromBlock`. |

Each method has its own availability window on a node, so a node can hold all blocks but only recent traces.

## Security considerations

The spec expects servers to cap response size or execution time and to apply rate limits and per-key quotas. Joins and field selection change the worst-case work per request, so relations and fields should be validated strictly. Results near the tip are not final, so clients that store results need the reorg procedure above.

## Changes from the Draft

[monad-crypto/MIPs #89](https://github.com/monad-crypto/MIPs/pull/89) merged on November 19, 2026 and moved MIP-16 to Review. Compared with the Draft this page described before: `"all"` replaced `true` for selecting every field; `includeReverted` replaced the `isTopLevel` filter on traces and transfers; traces and transfers gained a `reverted` field; `DELEGATECALL` and `CALLCODE` frames stopped counting as transfers; the spec now states that `null` or empty filter values and unknown request or filter keys fail with `-32602`; the recommended join key for transactions changed from the transaction hash to block number plus transaction index; reorg recovery keeps one reference per page instead of one per block; and Appendix 1 added Monad's response schemas.

## Sources

- [Canonical MIP-16 specification (pinned revision)](https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-16.md): status, request and response shape, filters, pagination, reorg handling, errors and the Monad appendix.
- [monad-crypto/MIPs #89](https://github.com/monad-crypto/MIPs/pull/89): merged revision that moved MIP-16 to Review.
- [monad-bft #2945](https://github.com/category-labs/monad-bft/pull/2945): open pull request adding the `monad-chain-data` crate behind the query methods.
- [Official release notes](https://docs.monad.xyz/developer-essentials/changelog/releases): no mention of the query methods as of November 29, 2026.

## Discussion

https://forum.monad.xyz/t/mip-16-json-rpc-query-methods/546
