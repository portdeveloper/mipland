const en = {
  nav: {
    brand: "MIP Land",
    soon: "soon",
    beta: "beta",
    clearSigning: "Clear Signing",
  },
  home: {
    title: "Monad Improvement Proposals, explained visually",
    subtitle: "Interactive, plain-language guides for Monad builders.",
    subtitleBreak: "Change the inputs and watch the protocol respond.",
    aboutTitle: "What is a Monad Improvement Proposal?",
    aboutBody:
      "Monad Improvement Proposals, or MIPs, describe protocol changes and standards for the Monad blockchain. MIP Land turns the technical specifications into interactive explanations for developers, validators, and curious community members.",
    aboutNote:
      "MIP Land is an independent, community-maintained educational project. Always use the published MIP specification as the authoritative source.",
    browseSpecs: "Browse the canonical MIP specifications",
    proposals: "Explainers",
    others: "Others",
    explore: "Explore",
    index: {
      title: "All proposals",
      mips: "MIPs",
      mrcs: "MRCs",
      mrcNote:
        "MRCs are application standards, such as registries and interfaces. They don't change the protocol.",
      explainer: "Explainer",
      spec: "Spec",
      sourceNote: "Statuses refresh daily from monad-crypto/MIPs. Canonical list:",
    },
    mip8: {
      title: "Page-ified Storage",
      subtitle: "Pricing EVM storage by the 4 KB page",
      description:
        "See how 4 KB page-aligned reads cut random I/O and reshape gas costs. Explore the slot-to-page mapping, compare gas schedules, and step through real contract scenarios.",
      miniNote: "A slot access can trigger page-sized backend I/O",
    },
    mip3: {
      title: "Linear Memory",
      subtitle: "Replacing quadratic memory costs",
      description:
        "On Ethereum, memory gets more expensive per byte the more you use. MIP-3 charges the same for every word. All calls in a transaction share one 8 MB pool.",
    },
    mip4: {
      title: "Reserve Balance Introspection",
      subtitle: "Detecting reserve violations mid-execution",
      description:
        "Letting contracts detect when an account dips below the 10 MON reserve threshold.",
    },
    mip7: {
      title: "Extension Opcodes",
      subtitle: "Safe opcode expansion via 0xAE namespace",
      description:
        "A future Ethereum upgrade can take any free opcode slot Monad uses. MIP-7 puts Monad's opcodes behind 0xAE, a slot Ethereum has reserved. The byte after 0xAE picks one of ~220 functions.",
    },
    mip12: {
      title: "Decrease Block Time",
      subtitle: "Final · active on Monad mainnet",
      description:
        "MIP-12 is Final and its 400ms to 300ms target vote pace is active on mainnet. See the exact per-block changes and what they mean for capacity and rewards.",
    },
    mip15: {
      title: "Glamsterdam EIPs",
      subtitle: "In review · not active on any network",
      description:
        "Monad plans to take six EIPs from Ethereum's Glamsterdam upgrade, including transfer logs, SLOTNUM and deeper stack access. See what each one changes and which EIPs Monad leaves out.",
    },
  },
  mip8: {
    hero: {
      title1: "What if your storage model",
      titleHighlight: "matched",
      title2: "your hardware?",
      desc1: "Monad's storage engine reads from disk in 4 KB pages. A 32-byte SLOAD still pulls in the 127 slots around it.",
      desc2: "Before MIP-8, gas was charged per slot anyway. Now the first read on a page makes the other 127 slots cost the warm price.",
      sloadSlot: "SLOAD slot",
      waiting: "waiting...",
      pageFetch: "- backend may fetch an entire 4KB page",
      formula: "128 slots \u00d7 32 bytes = 4,096 bytes = 1 page",
      siblingNote: "127 sibling slots stay unused in this example",
    },
    problem: {
      label: "Pre-MIP-8",
      title: "Hashing destroys locality",
      desc: "Ethereum's trie/database path hashes storage keys, so logically contiguous slots lose backend locality. In a worst-case pattern like this illustration, four related fields can end up on four different backend pages even though they are adjacent in Solidity.",
      structComment: "// Solidity struct",
      slot: "slot",
      reset: "reset",
      totalGas: "Storage-access gas",
      coldReads: "Cold reads",
      pagesLoaded: "Pages loaded",
      fourFieldsNote: "In this illustration: 4 fields = 4 pages = 4 cold reads",
      moreDataNote: "128x more data touched than returned",
    },
    solution: {
      label: "MIP-8 (current)",
      title: "One page touch warms 128 slots",
      desc: "MIP-8 groups 128 consecutive slots into a page. Touch one slot, and the rest of that page becomes warm for the transaction. This demo uses Monad's 8,100/100 cold-vs-warm read constants for illustration.",
      reset: "reset",
      examplePage: "Example page - contiguous fields fit here",
      warm: "WARM",
      allWarmNote:
        "All 128 slots are warm for this transaction - in this example, subsequent reads use the 100-gas warm cost",
      clickNote: "Click a slot, watch the whole page warm up",
      totalGas: "Storage-access gas",
      coldReads: "Cold reads",
      warmReads: "Warm reads",
      currentEvm: "Pre-MIP-8",
      mip8Example: "MIP-8 (current)",
      cheaperHere: "74% cheaper here",
    },
    comparison: {
      title: "Same struct, different cost model",
      desc: "Solidity lays out struct fields at contiguous slots, but trie/backend hashing can scatter them across different physical locations. In this worst-case illustration, each field lands on a separate backend page. MIP-8 groups contiguous slots into one page.",
      clickNote:
        "Click each field to load it and compare the gas cost side by side. Cold read costs 8,100 gas, warm read costs 100 gas on Monad.",
      reset: "reset",
      preMip8: "Pre-MIP-8",
      coldRead: "cold read",
      coldReads: "cold reads",
      cold: "cold",
      warm: "warm",
      contiguous: "page 0 (contiguous)",
      fourFields: "4 fields, same struct",
      cheaperWithMip8: "% cheaper with MIP-8",
      summaryNone: "No fields loaded yet. Load fields to compare the pre-MIP-8 model with the current MIP-8 schedule.",
      summaryOne: "{count} field loaded: {fields}. Pre-MIP-8 gas is {preMip8Gas}; current MIP-8 gas is {mip8Gas}.",
      summaryMany: "{count} fields loaded: {fields}. Pre-MIP-8 gas is {preMip8Gas}; current MIP-8 gas is {mip8Gas}.",
    },
    takeaways: {
      title: "What this means for you",
      card1Title: "Structs get cheaper",
      card1Desc:
        "Solidity stores struct members and array elements contiguously. Under MIP-8, a contiguous run that fits in one page is typically 1 cold page touch plus N - 1 warm slot accesses instead of N cold slot accesses.",
      card2Title: "Mappings change less",
      card2Desc:
        "Mappings still derive storage locations from keccak256, so unrelated keys almost always land on different pages. MIP-8 rarely helps or hurts truly random access; it mostly rewards contiguous layouts.",
      card3Title: "New optimization patterns",
      card3Desc:
        "Page-aware arrays, careful packing, and low-level layouts that keep related data inside the same 128-slot page open a new optimization space for page-aware gas costs.",
    },
    compatibility: {
      title: "Execution stays compatible",
      desc1:
        "At the opcode level, execution semantics stay the same: SLOAD still returns 32 bytes and SSTORE still writes 32 bytes. What changes is the storage commitment/proof layer and the gas model, which become page-aware. The effective key space narrows from 2\u00b2\u2075\u2076 hashed slots to 2\u00b2\u2074\u2079 page indices.",
      desc2:
        "Contracts that read consecutive storage slots often get cheaper because Solidity stores struct members, fixed arrays, and runs of dynamic-array elements contiguously once their base location is known. Mappings still use hashed locations, so mapping-heavy access patterns tend to change less. Contracts that hardcode storage-opcode gas assumptions are at risk, regardless of access pattern.",
      blake3Note:
        "Each 4,096-byte page is committed with an induced BLAKE3-based subtree over occupied 64-byte slot pairs. Empty branches are bypassed, and a 128-bit occupancy bitmap seals the exact positions. The bitmap plus sibling hashes is at most 208 bytes, excluding the target value and the outer MPT proof.",
    },
    gasCalc: {
      title: "Compare the cost",
      desc: "Select a scenario to compare the pre-MIP-8 slot-based model with Monad's current page-aware model.",
      note: "These read-only examples compare the storage-access component: 8,100 gas for the first read from a page and 100 gas for each subsequent read. They are not total transaction-gas estimates.",
      preMip8: "Pre-MIP-8",
      gas: "storage-access gas",
      gasSavings: "Storage-access gas savings",
      cheaper: "cheaper",
      noChange: "No change",
      specOpen: "No fixed comparison",
      specNote: "This scenario does not have a fixed gas comparison.",
      saved: "Saved",
      scenario1Name: "Read 4 struct fields",
      scenario1Desc:
        "Loading 4 contiguous struct fields that fit in one page",
      scenario2Name: "Read 8 array entries",
      scenario2Desc:
        "Iterating over 8 consecutive array slots that fit within one page (e.g. an order book)",
      scenario3Name: "Read 8 mapping entries",
      scenario3Desc: "Looking up 8 unrelated mapping keys",
      scenario4Name: "Read ERC-20 transferFrom data",
      scenario4Desc:
        "sender balance, receiver balance, allowance - 3 hashed lookups that usually hit different pages",
      chartSummaryPrefix: "Storage-access gas savings comparison.",
      summaryWithSavings: "{scenario}: the pre-MIP-8 model uses {preMip8Gas} storage-access gas and current MIP-8 uses {mip8Gas} storage-access gas. MIP-8's storage-access component is {savings}% cheaper.",
      summaryNoSavings: "{scenario}: the pre-MIP-8 model uses {preMip8Gas} storage-access gas and current MIP-8 uses {mip8Gas} storage-access gas. There is no storage-access gas change under MIP-8.",
      summaryNoFixedComparison: "{scenario}: this scenario does not have a fixed gas comparison.",
    },
    pageMapping: {
      title: "Slot \u2192 Page mapping",
      desc: "Every slot maps deterministically to a page. The math is simple: shift right by 7 bits to get the page, mask the low 7 bits to get the offset within it.",
      storageSlot: "Storage slot",
      page: "Page",
    },
    stepper: {
      title: "Watch storage accesses in real time",
      desc: "Step through real contract code line by line. Each SLOAD/SSTORE lights up the corresponding storage slot and shows whether it's a cold or warm access under MIP-8.",
      accessGasNote: "Totals include only the 8,100/100 storage-access component. For SSTORE, they exclude the 2,800 first-write charge and any 17,000 state-growth charge.",
      uniqueSlots: "unique slots accessed",
      clickNext: 'Click "Next" to start stepping',
      accessLog: "Access log",
      code: "Code",
      pages: "Pages",
      log: "Log",
      prev: "Prev",
      next: "Next",
      start: "Start",
      reset: "Reset",
      keys: "\u2190 \u2192 keys",
      totalGasFor: "Storage-access gas for",
      cheaperWithMip8: "% cheaper with MIP-8",
      noChangeWithMip8: "No change with MIP-8",
      uniqueSlotsCold: "unique slots cold",
      cold: "cold",
      restWarm: "rest warm",
      uniswapDesc:
        "Pair storage slots share one page, but balanceOf() reads execute in two separate token contracts. This simplified trace treats each balance page as untouched, so both token reads start cold; earlier token calls in a full transaction could warm them.",
      erc1155Desc:
        "20 contiguous balance reads from a page-aware array layout",
      erc20Desc:
        "2 mapping lookups on different pages, plus writes. MIP-8 does not help here",
    },
    analyzer: {
      title: "Try your own contract",
      desc: "Paste a GitHub repo URL or Solidity source to see how your contract's storage layout maps to pages.",
      note: "Works best with small-to-medium repos. Large repos with many dependencies (e.g. Aave, Chainlink) may time out.",
      tryLabel: "Try:",
      analyze: "Analyze",
    },
    collections: {
      title: "Reference data structures",
      desc: "Reusable Solidity primitives that make MIP-8 page boundaries explicit instead of relying on accidental storage alignment.",
      note: "These implementations optimize locality when one call touches several related values. A single lookup is not inherently cheaper, and every net-new slot still pays state-growth cost.",
      slotFirst: "slot 0",
      pageSpan: "128 slots · one page",
      slotLast: "slot 127",
      goodFor: "Good for:",
      viewSource: "View Solidity source",
      footer: "Each primitive uses a unique namespaced storage base with its lower seven bits cleared, guaranteeing that slot zero begins at a MIP-8 page boundary.",
      readDocs: "Read usage docs",
      items: {
        bitmap: {
          title: "Dense bitmap",
          metric: "32,768 bits per page",
          description: "Stores consecutive 256-bit buckets in consecutive slots, avoiding the locality loss of mapping-backed bitmap buckets.",
          uses: "claim flags, permissions, dense IDs, epochs",
          layout: "128 adjacent bitmap words filling one MIP-8 page",
        },
        vector: {
          title: "Uint256 vector",
          metric: "127 values in page zero",
          description: "Keeps length and the first 127 values together, then fills every following page with 128 sequential values. Includes batch append and range reads.",
          uses: "scores, observations, append-heavy records",
          layout: "one metadata word followed by 127 values in one MIP-8 page",
        },
        ring: {
          title: "Ring buffer",
          metric: "126 queued values per page",
          description: "Fits head, length, and a bounded FIFO into exactly one page, so push, pop, peek, and wraparound stay page-local.",
          uses: "recent prices, rolling observations, bounded work queues",
          layout: "two metadata words followed by 126 queued values in one MIP-8 page",
        },
        keyedPage: {
          title: "Keyed page",
          metric: "128 fields per entity",
          description: "Derives an independently aligned page from each logical key, keeping one account, market, or position record page-local.",
          uses: "account records, markets, positions, protocol parameters",
          layout: "128 entity fields filling one independently aligned MIP-8 page",
        },
        slab: {
          title: "Record slab",
          metric: "126 reusable records per page",
          description: "Combines an occupancy bitmap, live count, and fixed record slots. Removed records free their index for the next insertion.",
          uses: "orders, jobs, game entities, bounded allocators",
          layout: "two metadata words followed by 126 reusable records in one MIP-8 page",
        },
        uint64Vector: {
          title: "Packed uint64 vector",
          metric: "508 values in page zero",
          description: "Packs four 64-bit values into each word. Later pages hold 512 values while updates preserve every neighboring packed value.",
          uses: "timestamps, counters, compact prices, numeric IDs",
          layout: "one length word followed by 127 words containing 508 packed values",
        },
        smallBlob: {
          title: "Small blob",
          metric: "4,064 bytes per page",
          description: "Stores one bounded bytes value with its length and payload in a single page. Shorter rewrites clear obsolete trailing words.",
          uses: "encoded configs, metadata, proofs, bounded payloads",
          layout: "one length word followed by 127 payload words in one MIP-8 page",
        },
      },
    },
  },
  cherryPicked: {
    title: "Design for pages, cut access gas 10X+",
    desc: "MIP-8 opens a new design space where page-aware storage can reduce the storage-access component by an order of magnitude.",
    subDesc: "Consider an ERC-1155 multi-token contract. The standard implementation hashes each token balance to a random storage location. In this example, an aligned page-aware design stores balances contiguously, so batch operations read one page instead of N scattered slots.",
    standardLayout: "Standard ERC-1155",
    standardComment: "// balances scattered by keccak256",
    standardNote: "Each token ID hashes to a different page",
    pageAwareLayout: "Page-aware design",
    pageAwareComment: "// balances packed contiguously",
    pageAwareMapComment: "// as the first state field, slots 0-127 form one page",
    pageAwareNote: "Aligned balances fit in one page",
    batchSize: "Batch size",
    batchDesc: "Number of token balances read in one operation",
    tokens: "tokens",
    threshold: "12 (10X threshold)",
    standardLabel: "Standard layout",
    pageAwareLabel: "Page-aware + MIP-8",
    improvement: "Improvement",
    cheaper: "cheaper",
    gasSaved: "storage-access gas saved",
    gasComparison: "Cold-access gas comparison",
    accessGas: "storage-access gas",
    explanation: "This access-gas example places the balances array at aligned base slot 0 instead of using a double mapping. With MIP-8, reads that remain in the same page cost 100 gas per additional slot instead of 8,100. Other transaction costs are excluded.",
    allCold: "all cold",
  },
  mip3: {
    hero: {
      title1: "What if memory cost",
      titleHighlight: "scaled linearly?",
      desc: "EVM memory gets more expensive per byte. A 1 MB buffer costs around 2.2 million gas. With MIP-3 every word costs the same and 2.2 million can become 16,000.",
      allocating: "Allocating memory...",
      quadratic: "Quadratic (current)",
      linear: "Linear (MIP-3)",
      expanding: "Expanding to",
      memoryOf: "1 MB of memory",
      cheaper: "x cheaper",
    },
    costCurve: {
      title: "The quadratic wall",
      desc: "Ethereum charges words\u00b2/512 + 3*words for memory. Past about 48 KB, the squared part is the bigger one. MIP-3 charges words/2 at every size. Drag the slider to compare.",
      memorySize: "Memory allocation size",
      quadraticEth: "Quadratic (ETH)",
      linearMip3: "Linear (MIP-3)",
      improvement: "Improvement",
      gas: "gas",
      impossible: "IMPOSSIBLE",
      exceeds: "exceeds 30M block limit",
      free: "free",
      noExpansion: "no memory expansion cost",
      onlyMip3: "only possible with MIP-3",
      cheaper: "cheaper",
      gasChart: "Gas cost across memory sizes (log scale, capped at 30M for visibility)",
      quadraticLabel: "Quadratic",
      linearLabel: "Linear (MIP-3)",
      blockLimit: "30M gas block limit shown as 100%",
      avgUsage: "avg usage",
      historicalMax: "historical max",
      ethBlockLimit: "ETH block limit",
      mip3Cap: "MIP-3 cap",
    },
    memoryPool: {
      title: "Shared memory pool",
      desc: "Under MIP-3, child calls share the same 8 MB memory pool with their parent. When a call returns, its memory is released back.",
      subDesc:
        "On the current EVM, each call context gets fresh isolated memory. MIP-3 pools it, so nested calls don't waste the budget.",
      transactionPool: "8 MB Transaction Pool",
      free: "MB free",
      mbUsed: "MB used",
      mbFree: "MB free",
      callsDeep: "deep",
      call: "call",
      calls: "calls",
      callStack: "Call stack",
      noActiveCalls: "No active calls",
      prev: "Prev",
      next: "Next",
      start: "Start",
      autoPlay: "Auto-play",
      playing: "Playing...",
      step: "Step",
      step1: "Transaction starts with 8 MB pool",
      step2: "Contract A allocates 1 MB",
      step3: "A calls B. B allocates 3 MB",
      step4: "B calls C. C allocates 2 MB",
      step5: "C returns. Its 2 MB is released back to the pool",
      step6: "B returns. Its 3 MB is released back to the pool",
      step7: "A calls D. D allocates 4 MB (7 MB available)",
    },
    gasCalc: {
      title: "Compare the cost",
      desc: "Select a scenario to see the memory expansion gas under the current quadratic model versus MIP-3's linear model.",
      quadraticEth: "Quadratic (ETH)",
      linearMip3: "Linear (MIP-3)",
      gas: "gas",
      words: "words",
      savings: "Memory expansion savings",
      onlyMip3: "Only possible with MIP-3",
      cheaper: "x cheaper",
      scenario1: "Typical usage (2 KB)",
      scenario1Desc:
        "Average memory usage observed on Ethereum mainnet. ABI encoding a few parameters.",
      scenario2: "ABI-encode a struct (1 KB)",
      scenario2Desc:
        "Encoding a moderately sized struct for a cross-contract call.",
      scenario3: "Batch process 100 txs (100 KB)",
      scenario3Desc:
        "Building a 100 KB buffer to process a batch of transactions in one call.",
      scenario4: "On-chain data processing (1 MB)",
      scenario4Desc:
        "Decompressing, sorting, or transforming a large dataset in a single transaction.",
      scenario5: "Full 8 MB allocation",
      scenario5Desc:
        "Maximum memory under MIP-3. Big enough for large proof verification buffers or rollup batch processing.",
      scenario5Note: "Exceeds 30M gas block limit",
    },
    takeaways: {
      title: "What this means for developers",
      card1Title: "Predictable costs",
      card1Desc:
        "Linear pricing means doubling your memory doubles your cost. No quadratic surprises. Gas budgeting for memory-intensive operations becomes straightforward.",
      card2Title: "Large buffers are feasible",
      card2Desc:
        "1 MB of working memory costs 16,384 gas. On-chain sorting, decompression, proof verification, and batch processing become practical within a single transaction.",
      card3Title: "Shared memory pool",
      card3Desc:
        "Child calls borrow from the same 8 MB pool instead of getting isolated memory. When a call returns, its memory is released back. Nested calls no longer waste the budget.",
    },
    suggestions: {
      title: "What to write differently",
      desc: "Concrete Solidity patterns that benefit from linear memory pricing, each backed by a real Monad mainnet transaction.",
      s3aTitle: "Stop using SSTORE as a within-tx scratchpad",
      s3aSummary:
        "When a function writes intermediate state to storage just to read it back later in the same call, you're paying state-growth and SLOAD costs for data that could live in memory.",
      s3aExplanation:
        "Measured on Monad mainnet: the storage variant cost 2,420,884 gas; the memory variant cost 57,003 gas, a 97.6% reduction. MIP-3 makes memory effectively free for typical workloads. Anywhere a function currently round-trips intermediate values through storage just to read them back in the same call, swap the storage variable for a memory variable. Both transaction hashes are linked below so you can verify the measurement.",
      s3bTitle: "Allocate memory liberally, 1 MB is cheap",
      s3bSummary:
        "Ethereum's quadratic memory cost trained devs to avoid large in-memory buffers. On Monad, that constraint is gone.",
      s3bExplanation:
        "The 'after' tx allocates a 1 MB memory buffer, fills it with 32,768 keccak256 outputs, and folds them, all in one call, in 13.5 M gas (well within a single block). The same logic on Ethereum L1 would pay quadratic memory expansion costs for the intermediate keccak buffers and likely exceed the 30 M block gas limit, forcing devs to chunk the work across multiple transactions. There is no equivalent 'before' tx to deploy on Monad: the same code runs the same way; the difference is which chain can afford it. Reach for the straight-line algorithm.",
    },
    compatibility: {
      title: "Backwards compatible",
      desc1:
        "All memory opcodes work identically: MLOAD, MSTORE, MSTORE8, MCOPY. What changes: expansion gas becomes linear, an 8 MB hard cap is enforced, and child calls share a memory pool with their parent instead of getting isolated memory.",
      desc2:
        "Existing contracts get cheaper, not broken. Average memory usage is around 2 KB, which drops from 200 gas to 32 gas. The only contracts at risk are those hardcoding gas assumptions about memory expansion costs.",
      desc3:
        "When the 8 MB limit is exceeded, the call fails with an out-of-gas error within the call frame, not a Solidity-level revert, so no return data is produced.",
      opcodeNote: "All memory-expanding opcodes use the new linear cost:",
    },
  },
  mip4: {
    hero: {
      title1: "Detect reserve violations",
      titleHighlight: "mid-execution",
      desc: "Monad reserves 10 MON per EOA to ensure solvency across async execution. MIP-4 lets contracts check if that threshold has been crossed.",
      reserve: "10 MON reserve",
      monBalance: "MON balance",
      step1: "Starting balance",
      step2: "Swap 7 MON for tokens",
      step3: "Transfer 10 MON to pool",
      step4: "dippedIntoReserve() \u2192 true",
      step5: "Revert transfer, restore balance",
      step6: "dippedIntoReserve() \u2192 false",
    },
    asyncPipeline: {
      title: "Why reserve balance exists",
      desc: "Monad separates consensus from execution. When block N is proposed, the leader only has state from block N-3 (~1.2 seconds ago).",
      subDesc:
        "Without protection, a user could appear solvent on stale state but have already spent their funds. The 10 MON reserve ensures EOAs remain solvent across the async execution gap.",
      stateKnown: "State known to consensus",
      aliceSpends: "Alice spends 95 MON",
      processing: "Processing...",
      leaderProposes: "Leader proposes Alice's tx",
      leaderNote: "Leader sees 100 MON, but Alice actually has 5 MON",
      withoutReserve: "Without reserve",
      withoutDesc:
        "Alice submits txs that pass consensus validation (she looks solvent) but fail during execution. Network wastes blockspace processing invalid transactions.",
      withReserve: "With 10 MON reserve",
      withDesc:
        "Alice can only commit 10 MON in gas fees across the 3-block window. The leader rejects transactions that would exceed this budget, even on stale state.",
    },
    bundler: {
      title: "The bundler problem",
      desc: "An ERC-4337 bundler processes multiple UserOperations in one transaction. A single reserve violation reverts the entire bundle.",
      subDesc:
        "Without MIP-4, the bundler has no way to know which UserOp caused the failure. With MIP-4, the bundler can call dippedIntoReserve() after each op to identify and revert only the offending op, letting the rest of the bundle complete.",
      withoutMip4: "Without MIP-4",
      withMip4: "With MIP-4",
      userOps: "Bundler: 5 UserOperations",
      checkedAfter: "dippedIntoReserve() checked after each op returns",
      identified: "identified & reverted",
      lost: "lost",
      reverted: "reverted",
      violatesReserve: "violates reserve balance",
      processing: "Processing...",
      replay: "Replay",
      runBundler: "Run bundler",
      withoutMessage:
        "Reserve violation in UserOp #3 causes the entire bundle to revert. The bundler has no way to know which UserOp was responsible. All 5 operations and their gas are lost.",
      withMessage:
        "dippedIntoReserve() \u2192 true after UserOp #3. The offending op is identified and reverted. The remaining UserOps complete successfully.",
    },
    timeline: {
      title: "Watch the reserve in action",
      desc: "Step through a transaction that moves MON between accounts. The 10 MON reserve line shows when an account is in violation. Call dippedIntoReserve() at any point to check.",
      contract: "contract",
      violation: "VIOLATION",
      reserve: "reserve",
      exempt: "exempt",
      prev: "Prev",
      next: "Next",
      start: "Start",
      reset: "Reset",
      keys: "\u2190 \u2192 keys",
      step: "Step",
      checkTrue: "At least one touched account is below the 10 MON reserve",
      checkFalse: "All touched accounts are above the 10 MON reserve",
      step1Action: "Alice swaps 8 MON into Pool",
      step1Detail: "Alice sends MON to the liquidity pool",
      step2Action: "Pool sends 5 MON to Bob",
      step2Detail: "Pool distributes rewards to Bob",
      step3Action: "Alice sends 10 MON to Bob",
      step3Detail: "Alice drops below 10 MON reserve!",
      step4Action: "Bob sends 12 MON to Pool",
      step4Detail: "Bob is still above reserve",
      step5Action: "Pool refunds 5 MON to Alice",
      step5Detail: "Alice is back above reserve!",
    },
    details: {
      title: "Technical details",
      desc1:
        "The precompile lives at 0x1001 with a single method: dippedIntoReserve() (selector 0x3a61584e). It costs 100 gas, equivalent to a transient storage read.",
      desc2:
        "The check is global: it evaluates every account touched in the transaction, including accounts other than the caller. It returns true if any account's balance is currently below its reserve threshold; it clears back to false if that balance recovers above the threshold mid-transaction.",
      callRestrictions: "Call restrictions",
      callWorks: "CALL works",
      callReverts: "STATICCALL, DELEGATECALL, CALLCODE revert",
      nonzeroReverts: "Nonzero value reverts",
      extraCalldata: "Extra calldata beyond the 4-byte selector reverts",
      importantBehaviors: "Important behaviors",
      allGas: "Reverts consume all gas (precompile behavior, not Solidity-style refund)",
      exempt: "Smart contracts (non-EIP-7702) are exempt from reserve balance",
      emptying:
        "Emptying exception: an undelegated EOA's first transaction in k blocks may spend below reserve, letting users fully withdraw. EIP-7702-delegated accounts cannot use this exception.",
      o1Cost: "O(1) cost: tracks violations incrementally via a failed-address set",
      usageInSolidity: "Usage in Solidity",
    },
    suggestions: {
      title: "What to write differently",
      desc: "Patterns for integrating the reserve precompile into bundlers and other contracts that orchestrate multi-step MON flows.",
      s4aTitle: "Probe the reserve precompile after risky operations",
      s4aSummary:
        "Without checking, your bundle reverts at tx end with no information about which sub-call dipped the account below reserve. With the precompile, you can blame the right UserOp.",
      s4aExplanation:
        "MIP-4 adds a precompile at 0x1001 that returns whether the current account state violates the 10 MON reserve. Bundlers (ERC-4337 entrypoints, multicall aggregators) should call it after each sub-operation: if it returns true, revert immediately with a structured error naming the offender. Critical detail: the call must be a CALL, not STATICCALL. The spec explicitly disallows STATICCALL. Of the ~340 contracts attempting to use the precompile on mainnet today, every single one is calling it via STATICCALL and reverting. The 'after' tx linked below is, to our knowledge, the first correct integration of 0x1001 on Monad mainnet: a real bundler tx whose trace contains a successful CALL to 0x1001 with selector 0x3a61584e. Use this contract (src linked) as the reference.",
    },
  },
  mip7: {
    hero: {
      title1: "One reserved slot.",
      titleHighlight: "~220 possible functions.",
      desc: "Ethereum keeps adding opcodes. If Monad puts its own opcode in a free slot, a later Ethereum upgrade can assign that slot to something else. MIP-7 puts Monad's opcodes behind 0xAE, which Ethereum will never assign.",
      opcodeSpace: "EVM opcode space (0x00\u20130xFF)",
      defined: "defined",
      free: "free",
      reserved: "1 reserved",
      clickToExpand: "Click 0xAE to expand the extension namespace",
      extensionSelectors: "0xAE XX: Monad extension selectors",
      allInvalid: "all INVALID today",
      selectorsFuture: "~220 selectors \u00b7 future MIPs assign specific functionality",
    },
    collision: {
      title: "The collision problem",
      desc: "Ethereum assigns new opcodes with every upgrade. Any slot Monad claims today might be claimed by Ethereum tomorrow, turning the same bytecode into two different programs on two different chains.",
      step1Label: "Monad adds an opcode",
      step2Label: "Ethereum later assigns the same slot",
      step3Label: "Same bytecode, different behavior",
      step1Message:
        "Monad adds opcode 0xAB as FAST_HASH, a Monad-specific optimized hash. Contracts on Monad start using it.",
      step2Message:
        "Ethereum's next upgrade assigns 0xAB to SWAP17. The same byte now means FAST_HASH on Monad and SWAP17 on Ethereum.",
      step3Message:
        "A contract deployed on Monad uses 0xAB. If that bytecode ever runs on Ethereum, 0xAB means something entirely different. No error, just silent wrong behavior.",
      notAssigned: "not yet assigned",
      assignedByMonad: "assigned by Monad",
      assignedByEth: "assigned by Ethereum upgrade",
      mip7Solution: "MIP-7 solution",
      mip7SolutionDesc:
        "Instead of claiming 0xAB, Monad uses 0xAE 0x01. The 0xAE slot is reserved on Ethereum L1 as INVALID forever. No collision is possible.",
    },
    collisionProb: {
      title: "How likely is a collision?",
      desc: "Any Ethereum hard fork can assign a free opcode slot. The longer a chain uses custom opcodes in free slots, the more forks it has to get through without a collision.",
      derivation: "Where the rate comes from",
      step1: "Ethereum execution-layer hard forks since Homestead (excluding BPO, difficulty bomb, and consensus forks)",
      forkRate: "Historical fork rate",
      opPerFork: "Avg new opcodes per fork",
      opcodeRate: "Historical opcode rate",
      perYear: "/yr",
      perFork: "/fork",
      forks: "forks",
      years: "yrs",
      opcodes: "opcodes",
      derivationFootnote:
        "Free opcode space after Fusaka: 256 − 150 defined = 106 unassigned slots. Probability assumes Ethereum picks new opcodes uniformly from the unassigned pool.",
      modeWithout: "Without MIP-7 / EIP-8163",
      modeWith: "With MIP-7 / EIP-8163",
      customOpcodes: "Custom opcodes introduced:",
      eipStages: "EIP-8163 commitment stage",
      stage_a: "Published on the EIPs site and Ethereum Magicians forum",
      stage_b: "Proposed for Hegotá",
      stage_c: "0xAE reserved in ethereum-specs",
      stage_e: "Officially committed",
      currentStage: "current",
      sliderPrompt:
        "How strong do you think the commitment to EIP-8163 is right now?",
      sliderWeak: "No commitment",
      sliderStrong: "Rock solid",
      sliderNote:
        "EIP-8163 is published and proposed, ahead of official inclusion. The attention it already has makes it a reasonable foundation for introducing opcodes today. Use the slider to dial in your confidence in the reservation, and watch how it flows into the collision math.",
      fromSlider: "from your slider",
      yearlyConflict: "Yearly conflict probability",
      formulaIntro: "Probability that any new Ethereum opcode lands on one of the N custom slots:",
      formulaIntroMip7:
        "MIP-7 always contributes a single shared slot (0xAE) regardless of how many extensions live behind it. The remaining risk is whether the EIP-8163 reservation holds.",
      perYearProb: "Per year",
      tenYearProb: "Over 10 years",
      tenYearNote: "Probability of at least one conflict across 10 yearly draws",
      lotteryPrefix: "≈ 1 in ",
      lotterySuffix: " yearly draw",
      zeroChance: "Reservation is set in stone",
      ticketStripLabel: "Cumulative collision risk by year",
      ticketStripFootnote:
        "Each bar shows the cumulative probability of at least one collision by the end of that year. The yearly odds compound over time.",
    },
    namespace: {
      title: "The extension namespace",
      desc: "MIP-7 reserves opcode 0xAE as a gateway. The byte that follows is a selector, giving Monad ~220 safe extension slots under a single top-level opcode.",
      twoByteDispatch: "Two-byte dispatch",
      byte1: "Byte 1: opcode",
      reservedBy: "reserved by EIP-8163 \u00b7 INVALID on Ethereum L1",
      dispatchOnSelector: "dispatch on selector",
      byte2: "Byte 2: selector (0x00\u20130xFF)",
      onEthereumL1: "On Ethereum L1",
      onMonad: "On Monad",
      ethNote: "EIP-8163 permanently reserves 0xAE for non-L1 use. Ethereum will never assign it to anything else.",
      monadNote:
        "When a selector is undefined, behaves as INVALID. Future MIPs assign specific selectors to Monad features.",
      selectorTable: "Extension selector table (first 32 of ~220 shown)",
      statusAll: "status: none assigned · 0x00 and 0x01 proposed by MIP-18",
      proposed: "MIP-18",
      moreSelectors: "+ ~190 more selectors \u00b7 all unassigned \u00b7 future MIPs claim specific slots",
    },
    jumpdest: {
      title: "JUMPDEST analysis",
      desc: "Before execution, the EVM scans bytecode to find valid jump destinations: bytes equal to 0x5B that are not consumed as PUSH immediates. MIP-7 is designed so that 0xAE never alters this analysis.",
      subDesc:
        "This preserves identical jump destination sets across all EVM chains, and it's why extension selectors have strict byte-range restrictions.",
      scanner: "JUMPDEST analysis scanner",
      left: "left",
      right: "right",
      reset: "Reset",
      startScan: "Start scan",
      done: "Done",
      stepArrow: "Step \u2192",
      autoScan: "Auto-scan",
      scanning: "Scanning\u2026",
      bytes: "bytes",
      legend: "Legend",
      extensionGateway: "0xAE: extension gateway",
      validSelector: "valid selector",
      forbiddenHalt: "forbidden selector \u2192 halt",
      validJumpdest: "valid JUMPDEST \u2713",
      pushOpcode: "PUSH opcode",
      pushConsumed: "PUSH-consumed (not JUMPDEST)",
      regularOpcode: "regular opcode/data",
      example1Name: "PUSH consumes 0x5B",
      example2Name: "EXTENSION doesn't eat bytes",
      example3Name: "PUSH-prefix args",
      example4Name: "Forbidden: 0x5B selector",
      example5Name: "Forbidden: PUSH selector",
    },
    encoding: {
      title: "Immediate argument encoding",
      desc: "Extension opcodes have two ways to pass arguments. The choice depends on whether argument bytes need to include values in the restricted range (0x5B or 0x60\u20130x7F).",
      modeA: "Mode A: Restricted-range",
      modeB: "Mode B: PUSH-prefix",
      modeASimple: "Simple.",
      modeASimpleDesc:
        "Argument bytes follow the selector inline. No overhead.",
      modeAConstraint: "Constraint:",
      modeAConstraintDesc:
        "Each argument byte must avoid 0x5B and 0x60\u20130x7F. Using a forbidden value causes an exceptional halt.",
      modeAWhy:
        "Why: JUMPDEST analysis scans arg bytes normally, since 0xAE doesn't eat them. Forbidden bytes would create analysis divergence between chains.",
      modeBFull: "Full range.",
      modeBFullDesc:
        "A PUSHn byte immediately after the selector frames the next n argument bytes. All values 0x00\u20130xFF are safe.",
      modeBWhy: "Why it works:",
      modeBWhyDesc:
        "JUMPDEST analysis encounters the real PUSHn opcode and correctly eats the next n bytes as its immediates, including any 0x5B or PUSH-range bytes. Analysis and execution agree on which bytes are consumed.",
      modeBTradeoff: "Trade-off: one extra byte of overhead (the PUSHn prefix).",
      modeANotAllowed: "Mode A: NOT allowed",
      modeBSafe: "Mode B: safe",
    },
    takeaways: {
      title: "What this means for developers",
      card1Title: "Safe to innovate",
      card1Desc:
        "Monad can add opcode-level features without claiming top-level slots that Ethereum might later assign. The 0xAE namespace is reserved specifically for non-L1 chains by EIP-8163.",
      card2Title: "EVM-portable bytecode",
      card2Desc:
        "Contracts using 0xAE XX on Monad run on Ethereum as INVALID, not as some wrong function. Silent misbehavior is impossible. Bytecode that does work on Monad is predictably inert on Ethereum.",
      card3Title: "~220 slots for future MIPs",
      card3Desc:
        "No selector is assigned yet. MIP-18, also in Review, proposes 0x00 and 0x01 for CALLSTACKDEPTH and CALLERN. Each future Monad feature claims its own selector via a new MIP. The encoding format never changes; only the dispatch table grows.",
    },
  },
  mip10: {
    hero: {
      title: "Who gets which piece of the block",
      rootValue: "1 root",
      rootDesc: "per proposal. v0 signs a separate root for every batch of up to 32 chunks.",
      seedValue: "Public seed",
      seedDesc: "Round, a 2,048 ms time bucket and the leader's key decide which validator gets each chunk.",
      commitValue: "1 commitment",
      commitDesc: "per round. A validator drops chunks that carry a different one.",
      desc: "MIP-10 is in Review. Category Labs wrote it. It changes how the round's leader (the spec calls it the author) splits a block proposal into chunks and sends them to the other validators. Since v0.16.2, Monad testnet and mainnet publish proposals in this format and still accept the old one.",
    },
    roots: {
      title: "One root for the whole block",
      subtitle:
        "The same 70 chunks under each format. Chunk counts are illustrative.",
      v0: "v0 (today's fallback)",
      v1: "v1 (MIP-10)",
      batch: "batch",
      signedRoot: "signed root",
      zeroLeaves: "zero leaves",
      oneTree: "one tree, root in the signed header",
      rowRoots: "Merkle roots",
      rowSigs: "Signatures to check",
      rowSigsV0: "3, one per batch",
      rowSigsV1: "1 per header, cached across chunks",
      rowLeaf: "Where chunk i sits in the tree",
      rowLeafV0: "Wherever the leader puts it. The chunk carries its ESI and its leaf index separately.",
      rowLeafV1: "Leaf i. The ESI is the leaf index.",
      rowRecipient: "Who picks each chunk's first recipient",
      rowRecipientV0: "The leader, written into each chunk. Nobody can check it.",
      rowRecipientV1: "Derived from the seed. Not sent on the wire.",
      rowEncodings: "Valid encodings of one block",
      rowEncodingsV0: "More than one",
      rowEncodingsV1: "Exactly one",
      esiNote:
        "ESI (encoding symbol ID) is the number of a Raptor-encoded symbol. Leaves past the last chunk hold 20 zero bytes, so the tree always has 2^(d-1) slots.",
    },
    assign: {
      title: "Who gets which chunk",
      subtitle:
        "Eight validators plus the leader. Change the block size, the stakes or the timestamp. Every validator runs these steps and gets the same answer.",
      blockSize: "Block size",
      stakes: "Stakes",
      equal: "Equal",
      uneven: "Uneven",
      round: "Round",
      prevRound: "Previous round",
      nextRound: "Next round",
      timestamp: "Leader's timestamp",
      vsClock: "vs. your clock",
      bucket: "bucket",
      depth: "depth",
      slots: "leaf slots",
      symbol: "bytes per symbol",
      seed: "Seed",
      seedRound: "round",
      seedBucket: "time bucket",
      seedKey: "leader key, bytes 1-16",
      order: "Sorted by key, then shuffled",
      stake: "stake",
      chunks: "chunks",
      tree: "Leaf slots, colored by first recipient",
      padding: "zero leaf",
      highlightHint: "Click a validator to highlight its chunks.",
      obligationNote:
        "Each validator gets ceil(stake × N / total stake) chunks. Rounding up is why n can exceed N by up to one chunk per validator, and why the depth leaves room for N + 8.",
      dealNote:
        "Chunks are dealt one at a time down the shuffled list, skipping validators that have their share.",
      grindTitle: "What the leader can still choose",
      grindDesc:
        "The timestamp is the only input the leader controls, and validators drop it if it is more than 10 s from their clock. That allows 10 or 11 buckets, so at most 11 assignments. The leader can pick one of them but cannot place a chunk with a chosen validator.",
      sameBucket:
        "A timestamp change inside one bucket keeps the assignment. It still counts as a different commitment.",
    },
    sizing: {
      title: "At full scale",
      subtitle:
        "The active set is capped at 200 validators. Pick a block size and a set size.",
      blockSize: "Block size",
      validators: "Validators",
      depth: "Tree depth",
      proof: "Proof per chunk",
      symbol: "Block bytes per chunk",
      chunks: "Chunks sent (equal stakes)",
      upload: "Leader uploads",
      kN: "K source symbols, N = ceil(2.5 × K)",
      packetNote:
        "Every packet is exactly 1,440 bytes: a 117-byte header, a 4-byte chunk header, the Merkle proof, and the symbol. A deeper tree means a longer proof and less block data per packet.",
      maxNote: "monad-bft caps a proposal at 3 MiB.",
      tooBig: "No depth up to 15 fits",
    },
    validate: {
      title: "What a validator rejects",
      subtitle:
        "Pick a proposal. Each chunk goes through the per-chunk checks; the decoded block goes through one more.",
      perChunk: "Per chunk",
      perBlock: "After decoding",
      pass: "pass",
      fail: "fail",
      na: "not reached",
      checks: {
        timeliness: "Timestamp within 10 s of local clock",
        canonical: "Header in canonical form (depth, version, epoch, reserved bits)",
        author: "Signed by the round's leader",
        proof: "Merkle proof of leaf i verifies against the root",
        commitment: "Same commitment as the first one seen this round",
        index: "Chunk index below n",
        reencode: "Re-encoding the block gives the same root",
      },
      scenarios: {
        honest: "Honest proposal",
        forged: "Signed by someone else",
        stale: "Old timestamp",
        depth: "Deeper tree than needed",
        equivocate: "Two commitments in one round",
        mixed: "Leaves from two blocks",
      },
      outcomes: {
        honest: "Every chunk is accepted and the block decodes. Re-encoding it gives the committed root.",
        forged:
          "Chunks are dropped. A validator that doesn't yet know the round's leader also drops them.",
        stale:
          "Chunks are dropped. The 10 s window is the reference client's default and limits how far the leader can move the seed.",
        depth:
          "Chunks are dropped. The depth has to be the smallest one that fits, so the leader can't change the symbol size and produce a second encoding of the same block.",
        equivocate:
          "The validator keeps the first commitment it saw for the round and drops chunks under the second. The two signed headers together show that the leader committed twice. MIP-10 adds no penalty for this.",
        mixed:
          "Every chunk verifies against the root, but validators that collect different chunks could decode different blocks. Re-encoding catches it: the root doesn't match, and the validator treats the round as having no proposal.",
      },
    },
    rollout: {
      title: "Rollout in four stages",
      subtitle:
        "Each stage has to be fully adopted before the next one starts. Votes and timeouts stay on v0.",
      stage: "Stage",
      accepts: "accepts",
      publishes: "publishes",
      both: "v0 and v1",
      current: "Monad today",
      stage1Note: "The format before MIP-10.",
      stage2Note: "v0.15.2, on testnet July 27, 2026. The release notes call this \"stage 1\".",
      stage3Note: "v0.16.2, on testnet September 3 and mainnet September 10, 2026. Still the stage in v0.16.7.",
      stage4Note: "Not in any release yet.",
      matrixTitle: "Can two nodes talk?",
      matrixDesc:
        "Nodes one stage apart work together. Two or more stages apart, one of them drops the other's proposals.",
      yes: "yes",
      no: "no",
      pendingNote:
        "Two spec rules, canonical depth and reserved bits (monad-bft #3247) and the commitment fix (#3248), merged on October 5, 2026. Both are in v0.16.7, released on testnet November 19 and mainnet November 26, 2026.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Validators and node operators",
      card1Title: "Upgrade with each stage",
      card1Desc:
        "A node two stages behind the network can't read its proposals. Each decoded block is also re-encoded once to check the root.",
      card2Who: "Apps and users",
      card2Title: "Nothing to change",
      card2Desc:
        "MIP-10 changes how proposals travel between validators. Transactions, RPC, gas, consensus voting, the quorum certificate format and execution stay the same.",
      card3Who: "Protocol work",
      card3Title: "Groundwork for later changes",
      card3Desc:
        "One root per block would let validators vote after one verified chunk (a forthcoming MIP), let nodes sync old blocks as chunks from many peers, and turn two signed headers for one round into proof of equivocation. None of these are part of MIP-10.",
      openQuestion:
        "MIP-10 is in Review and can still change. Secondary RaptorCast, which carries proposals on to full nodes, uses the same encoding, but its routing is outside this MIP.",
    },
  },
  mip11: {
    hero: {
      title: "Priority fees for delegators",
      today: "Today",
      withMip: "With MIP-11",
      fees: "priority fees",
      beneficiary: "validator's beneficiary",
      pool: "validator's staking pool",
      desc: "MIP-11 is a Draft and is not active on any network. Validators can already share priority fees with delegators, but most don't. MIP-11 makes the protocol do it at the end of every block.",
    },
    flow: {
      title: "Where one block's priority fees go",
      subtitle: "Three transactions pay priority fees in a block led by your validator.",
      todayTab: "Today",
      mip11Tab: "With MIP-11",
      block: "Block",
      todayCoinbase: "Credited to the beneficiary (block.coinbase)",
      todayManual: "Optional: the validator calls externalReward by hand and pays gas",
      todayPool: "Staking pool",
      usuallyZero: "usually nothing",
      mipAccount: "Collected in the distribution account",
      mipSyscall: "End of block: the protocol calls external_rewards for the validator that led the block",
      mipPool: "Staking pool, split by stake",
      mipCoinbase: "Beneficiary balance from priority fees",
      todayNote:
        "The spec says most validators don't run the extra tooling to forward fees, so delegators usually get none of them.",
      mip11Note:
        "block.coinbase still returns the beneficiary the proposer set. It just stops receiving the priority fees. No transaction can call the distribution step.",
    },
    share: {
      title: "What a delegator would get",
      subtitle:
        "Your cut of one block's priority fees, for a block your validator leads. Fee presets come from 200 sampled mainnet blocks.",
      fees: "Priority fees in the block",
      median: "median",
      mean: "mean",
      max: "max",
      stake: "Your share of the validator's stake",
      commission: "Validator commission",
      today: "Today (validator doesn't forward fees)",
      withMip: "With MIP-11",
      noCommission: "If no commission is taken",
      withCommission: "If commission is taken",
      blockReward: "For comparison: your share of the 18 MON block reward",
      note: "The spec says external_rewards will be changed so that it \u201cremoves the commission fee\u201d but doesn't say which way. Today externalReward takes no commission. Both readings are shown. Assumes the fees clear the minimum amount below.",
    },
    threshold: {
      title: "The minimum amount decides how much is burned",
      subtitle:
        "The spec says fees under dust_threshold are burned instead of distributed, and gives no number. The staking contract's DUST_THRESHOLD is 1 gwei, and externalReward accepts 1 gwei today. A 1 MON minimum is shown for comparison.",
      gweiName: "1 gwei (DUST_THRESHOLD)",
      monName: "1 MON (for comparison)",
      chartTitle: "Sampled blocks by total priority fees",
      axis: "priority fees per block, MON",
      blocks: "blocks",
      burned: "burned",
      blocksBurned: "Blocks with fees burned",
      feesBurned: "Share of priority fees burned",
      gweiDesc:
        "DUST_THRESHOLD is the smallest allowed delegation, 1 gwei. externalReward accepts 1 gwei and up today. Every sampled block clears it.",
      monDesc:
        "No current rule sets a 1 MON minimum. It shows how much the number matters: at 1 MON, almost every block's fees would be burned.",
      sample:
        "{count} blocks, every 1,440th from {from} to {to}, about one day ending {date}. Fees summed as gas limit times effective priority fee, since Monad charges the gas limit.",
    },
    affected: {
      title: "Who this affects",
      delegatorsTitle: "Delegators",
      delegatorsDesc:
        "Get a share of priority fees by stake, credited like other rewards. On the sampled day fees averaged 0.13 MON per block, about 0.7% of the 18 MON block reward.",
      validatorsTitle: "Validators",
      validatorsDesc:
        "Stop keeping priority fees on the beneficiary address. In the forum thread, one reply asked whether losing priority fees will push commissions up to cover operating costs. The thread author replied that validators can adjust their commission.",
      coinbaseTitle: "Contracts and bots that watch block.coinbase",
      coinbaseDesc:
        "block.coinbase still returns the beneficiary, but its balance no longer grows by the block's priority fees. Anything that reads that balance to track fees has to change.",
      wrappersTitle: "Delegation contracts",
      wrappersDesc:
        "Liquid staking and other wrappers that share priority fees themselves get diluted if users stake with the validator pool directly, since the pool now receives the fees too.",
      openTitle: "What the spec leaves open",
      q1Title: "Which minimum applies.",
      q1Desc:
        "The spec names dust_threshold without a value. The staking contract's DUST_THRESHOLD is 1 gwei, and externalReward accepts 1 gwei today. At 1 gwei none of the sampled fees are burned. At 1 MON, 76% would be.",
      q2Title: "Whether commission is taken.",
      q2Desc:
        "The spec says external_rewards will be changed so it \u201cremoves the commission fee.\u201d That can be read as starting to deduct commission or as continuing not to.",
    },
  },
  mip12: {
    hero: {
      title: "Shorter target cadence.",
      before: "400",
      after: "300",
      unit: "ms",
      caption: "vote pace",
      delta: "−25%",
      desc: "MIP-12 is Final. Its target vote pace changed from 400ms to 300ms and activated on Monad mainnet at round 89,758,000 on July 23, 2026 (about 14:30 UTC). Target cadence does not guarantee observed block latency or finality.",
    },
    params: {
      title: "What actually changes",
      subtitle:
        "The target vote pace and four per-block parameters changed. The cards show the exact before-and-after values.",
      votePaceName: "Vote pace",
      votePaceMeaning:
        "The target interval for consensus votes. It is not a measurement or guarantee of observed block latency or finality.",
      txName: "Transactions per block",
      txMeaning:
        "The most transactions that can be packed into a single block.",
      gasName: "Compute per block",
      gasMeaning:
        "The total computation a block is allowed to do. “Gas” is the EVM's unit for compute.",
      bytesName: "Data per block",
      bytesMeaning: "The largest a single block can get, measured in bytes.",
      rewardName: "Block reward",
      rewardMeaning:
        "The MON paid to the validator that proposes a block.",
    },
    why: {
      title: "Why turn down every dial?",
      body: "At the nominal target cadence, the 25% lower per-block transaction, gas, and byte limits keep those capacity limits per second unchanged: 12,500 transactions, 500 million gas, and 5 million bytes. The reward falls from 25 to 18 MON per block (28%); at the target cadence, that changes issuance from 62.5 to 60 MON per second, rather than keeping it identical.",
      beforeLabel: "400 ms · 3 blocks",
      afterLabel: "300 ms · 4 blocks",
      chartNote:
        "same 1.2s target window · per-block transaction, gas, and byte limits fall 25%",
      scopeTitle: "What it touches",
      scopeBody:
        "This consensus-layer change does not alter execution-layer behavior. The 300ms target cadence does not guarantee any specific observed latency or finality.",
    },
  },
  mip15: {
    hero: {
      title: "Six Glamsterdam EIPs for Monad",
      adopted: "adopted",
      skipped: "left out",
      skippedNote: "plus networking and informational EIPs",
      desc: "MIP-15 is in Review and is not active on any network. It takes six EIPs from Ethereum's Glamsterdam upgrade, lowers the gas rate on one of them, and explains why Monad leaves the others out.",
    },
    adopted: {
      title: "The six EIPs",
      subtitle: "Who each one affects, and what is different on Monad.",
      onMonad: "On Monad",
      e7708Name: "Native transfers emit a log",
      e7708Who: "Indexers, wallets",
      e7708What:
        "Moving a nonzero amount of MON to another account emits a log shaped like an ERC-20 Transfer event. That covers plain sends and value moved by CALL, CREATE, CREATE2 and SELFDESTRUCT.",
      e7708Monad:
        "Indexers can follow MON with the same log filter they use for tokens. Today that needs call traces.",
      e7843Name: "SLOTNUM opcode",
      e7843Who: "Contract developers",
      e7843What: "Opcode 0x4b pushes the block's slot number. It costs 2 gas.",
      e7843Monad:
        "The slot number is the consensus round. The client started passing the round into the execution context in v0.15.2.",
      e7981Name: "Access lists cost more",
      e7981Who: "Wallets, gas estimators",
      e7981What:
        "Every access list entry pays an extra charge for its bytes, on top of the existing per-entry cost.",
      e7981Monad:
        "40 gas per byte instead of Ethereum's 64. That is 800 gas per address and 1,280 per storage key.",
      e7997Name: "Deterministic CREATE2 factory",
      e7997Who: "Local devnets",
      e7997What:
        "The CREATE2 factory at 0x4e59…956C must exist, so contracts can deploy to the same address on every chain.",
      e7997Monad:
        "Already deployed on mainnet and testnet. Only local development networks change.",
      e8024Name: "DUPN, SWAPN, EXCHANGE",
      e8024Who: "Compilers",
      e8024What:
        "DUP1 to DUP16 reach the top 16 stack items. DUPN reaches item 235 and SWAPN item 236. EXCHANGE swaps any two of the top 30. Each costs 3 gas.",
      e8024Monad:
        "Compilers can use them to avoid “stack too deep” errors. Deployed contracts only benefit after recompiling with a compiler that emits them.",
      e8246Name: "SELFDESTRUCT stops burning",
      e8246Who: "Contract developers",
      e8246What:
        "A contract created and destroyed in the same transaction used to burn its balance if it named itself as the beneficiary. Now the balance stays.",
      e8246Monad:
        "Code, storage and nonce are still cleared. What remains is an account that holds only a balance.",
    },
    logs: {
      title: "Which transfers emit a log",
      subtitle:
        "Pick a transaction. EIP-7708 adds one log for each nonzero transfer of MON to a different account.",
      before: "Before MIP-15",
      after: "With MIP-15",
      noLogs: "No logs",
      logsCount: "logs",
      logCount: "log",
      from: "from",
      to: "to",
      amount: "amount",
      emitter: "Emitted by",
      topic: "topic0",
      topicNote: "Transfer(address,address,uint256), same as ERC-20",
      sendName: "Send 1 MON",
      sendDesc: "A wallet sends 1 MON to another wallet.",
      routerName: "Router forwards MON",
      routerDesc:
        "A user sends 1 MON to a router contract, which CALLs a recipient with the same 1 MON.",
      zeroName: "Zero-value call",
      zeroDesc: "A user calls a contract without sending any MON.",
      createName: "Deploy with value",
      createDesc:
        "A user sends 0.5 MON to a factory, which deploys a child contract with CREATE2 and passes the 0.5 MON along.",
      selfName: "Send to yourself",
      selfDesc: "A wallet sends 1 MON to its own address.",
      selfNote: "No log. The rule only covers transfers to a different account.",
      zeroNote: "No log. Only nonzero amounts are logged.",
    },
    accessList: {
      title: "What the access list surcharge costs",
      subtitle:
        "EIP-7981 charges for the bytes in an access list: 20 per address, 32 per storage key. Monad's rate is 40 gas per byte. Ethereum's is 64.",
      addresses: "Addresses",
      keys: "Storage keys",
      pages: "4 KB pages those keys fall on",
      monad: "Monad surcharge",
      ethereum: "Ethereum surcharge",
      gas: "gas",
      mip8Title: "One key per page is enough",
      mip8Body:
        "Under MIP-8, listing one storage key warms its whole 4 KB page (128 slots). Listing only one key per page gives the same warm slots for less surcharge.",
      everyKey: "Every key listed",
      onePerPage: "One key per page",
      note: "Shows only the new surcharge. The existing per-entry access list cost still applies.",
    },
    skipped: {
      title: "What Monad leaves out",
      subtitle:
        "Glamsterdam has more EIPs than these six. The MIP gives a reason for each one Monad skips.",
      balName: "Block-level access lists",
      balBody:
        "A block-level access list is built by executing the block. Monad proposers don't execute the block they propose, because execution runs after consensus. The proposer has no way to fill in the list.",
      balLink: "How asynchronous execution works",
      consensusName: "Consensus layer changes",
      consensusBody:
        "These change Ethereum's beacon chain and proposer-builder separation. Monad runs its own consensus, MonadBFT.",
      gasName: "Ethereum's new gas model",
      gasBody:
        "These split gas into separate resources and reprice state access. Monad already prices storage its own way (MIP-8) and may pick its own metering later. Skipping EIP-7976 keeps Monad's calldata floor at 40 gas per byte, which is where the EIP-7981 rate comes from.",
      sizeName: "Bigger contracts",
      sizeBody: "Monad already allows 128 KB contracts (MIP-2).",
      netName: "Networking and informational EIPs",
      netBody:
        "Monad doesn't use Ethereum's devp2p networking. Informational EIPs change no protocol behavior.",
    },
  },
  mip18: {
    hero: {
      title: "Who called the caller?",
      depth: "How many calls deep the current code is running.",
      callern: "The caller of any frame further up the call stack.",
      desc: "MIP-18 is in Review and is not active on any network. It adds two opcodes under MIP-7's 0xAE prefix. The spec gives two uses: finding the user behind a router, and letting a contract refuse to run while a given contract is higher in the call stack.",
    },
    stack: {
      title: "Step through a call stack",
      subtitle:
        "Click a frame to run code there, then change n. CALLERN(n) returns what CALLER would return n frames up.",
      plainName: "Plain calls",
      plainDesc:
        "alice sends a transaction to an aggregator. It calls a router, the router calls a pool, and the pool calls a token.",
      delegateName: "With a DELEGATECALL",
      delegateDesc:
        "alice's smart wallet calls a vault. The vault runs library code with DELEGATECALL, and that code calls a token.",
      frames: "Call frames",
      eoa: "sends the transaction",
      tx: "transaction",
      runsAs: "running as",
      running: "running here",
      clickHint: "Click a frame to make it the one running.",
      decrease: "Decrease n",
      increase: "Increase n",
      callerIn: "CALLER in",
      noFrame: "n is larger than the depth",
      sameAsCaller: "same as CALLER",
      sameAsOrigin: "same as ORIGIN",
      outOfRange: "out of range: returns 0, does not halt",
      delegateNote:
        "DELEGATECALL keeps the caller of the frame that made it. Wallet is CALLER in both F1 and F2, so from F3 CALLERN(1) and CALLERN(2) both return Wallet.",
      precompileNote:
        "Calls to precompiles also add a frame and count toward depth. No code runs in that frame to read it.",
    },
    opcodes: {
      title: "The two opcodes",
      subtitle:
        "Both use the first two selectors after 0xAE. Neither takes argument bytes, so the encoding rules for extension arguments don't apply.",
      mip7Link: "How 0xAE works (MIP-7)",
      bytes: "Bytes",
      name: "Name",
      input: "Pops",
      output: "Pushes",
      gas: "Gas",
      none: "nothing",
      depthExample: "Pushes the current depth. The transaction's own frame is depth 0.",
      grandparentExample:
        "Pushes the caller of the frame that called you. n comes from the stack, so it can be computed at runtime.",
      originExample: "Uses the depth as n. The result is always the same as ORIGIN.",
      note: "2 gas covers the whole two-byte opcode, the same as CALLER and ADDRESS. The client already holds the call stack in memory, so both run in constant time.",
    },
    auth: {
      title: "Don't use CALLERN for access control",
      subtitle:
        "A treasury lets only the admin withdraw. Compare checking CALLER with checking CALLERN(1).",
      directName: "Admin calls the treasury",
      directDesc: "The admin sends a transaction straight to Treasury.withdraw().",
      relayName: "Admin calls an attacker's contract",
      relayDesc:
        "The attacker gets the admin to call ClaimAirdrop. That contract calls Treasury.withdraw() and sends the funds to the attacker.",
      passes: "passes",
      reverts: "reverts",
      direct_caller: "The admin is the direct caller, so the withdrawal goes through.",
      direct_callern:
        "The treasury's frame is depth 0. There is no frame above it, so CALLERN(1) is 0 and the admin is locked out.",
      relay_caller: "CALLER is ClaimAirdrop. The check fails and the funds stay put.",
      relay_callern:
        "The admin is one frame up, so the check passes. The attacker's contract withdraws the funds.",
      rule: "This is the same problem as checking tx.origin. The spec says contracts should not use CALLERN(n) with n above 0 for authorization.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Contract developers",
      card1Title: "CALLER and ORIGIN, plus every frame between",
      card1Desc:
        "CALLERN(0) is CALLER and CALLERN(depth) is ORIGIN. The callers in between could not be read from inside a contract before.",
      card2Who: "Auditors",
      card2Title: "Flag CALLERN in auth checks",
      card2Desc:
        "A check on CALLERN(1) or higher can be passed by any contract the privileged account is tricked into calling.",
      card3Who: "Simulators, AA bundlers, analyzers",
      card3Title: "Behavior can depend on the path",
      card3Desc:
        "A contract can act differently depending on how deep it is or who sits higher in the stack. Tools that assume only the direct caller, calldata and state matter may need changes.",
      openQuestion:
        "The spec now names two uses. An app can treat CALLERN(1) as the user when CALLERN(0) is a router it knows. A contract can guard against read-only reentrancy by reverting if a producer contract is anywhere above it in the stack. Reverting when an address is an ancestor is sound, because callers can add frames but cannot remove them. Allowing because an address is an ancestor is not.",
    },
  },
  mip16: {
    hero: {
      title: "Query chain history in pages",
      methodsValue: "5 methods",
      methodsDesc: "eth_queryBlocks, Transactions, Logs, Traces and Transfers.",
      joinValue: "1 request",
      joinDesc: "for logs plus their transactions and blocks. Each related object comes back once.",
      pageValue: "Whole blocks",
      pageDesc: "per page. A page never ends halfway through a block.",
      desc: "MIP-16 is in Review. It adds five JSON-RPC methods for reading chain history with server-side filters, field selection and joins. No Monad client release serves them yet: the public RPC answers eth_queryLogs with -32601, method not found.",
    },
    problem: {
      title: "What takes many calls today",
      subtitle:
        "The spec names four gaps in the standard JSON-RPC interface. The numbers below come from a made-up range of 1,000 blocks.",
      today: "Today",
      withMip: "With MIP-16",
      calls: "calls",
      tasks: {
        filter: "Filter transactions",
        join: "Join related objects",
        fields: "Pick fields",
        paging: "Paginate",
      },
      filter: {
        goal: "Every transaction sent to one contract.",
        today:
          "eth_getBlockByNumber with full transactions, once per block, then filter on the client. There is no transaction filter.",
        todayCount: "1,000",
        mip: "eth_queryTransactions with filter.to set to the contract.",
        mipCount: "1",
      },
      join: {
        goal: "240 Transfer logs, plus each one's transaction input and block timestamp. They sit in 180 transactions across 150 blocks.",
        today:
          "eth_getLogs, then eth_getTransactionByHash for each of the 180 transactions and eth_getBlockByNumber for each of the 150 blocks.",
        todayCount: "331+",
        mip: "eth_queryLogs with fields for logs, transactions and blocks.",
        mipCount: "1",
      },
      fields: {
        goal: "The number and timestamp of every block.",
        today:
          "eth_getBlockByNumber returns every header field, including the 256-byte logsBloom, and the list of transaction hashes. You keep two fields.",
        todayCount: "1,000",
        mip: 'eth_queryBlocks with fields set to {"blocks": ["number", "timestamp"]}.',
        mipCount: "1",
      },
      paging: {
        goal: "All logs from a busy contract since genesis.",
        today:
          "eth_getLogs over a large range can time out or hit a provider limit. The client shrinks the range and retries, and there is no range query at all for blocks, transactions or traces.",
        todayCount: "?",
        mip: "Any of the five methods returns a page that ends on a block boundary and says where it stopped. The client asks again from the next block.",
        mipCount: "1 per page",
      },
      countNote:
        "Counts assume each MIP-16 query fits in one page. Today's counts assume eth_getLogs covers the range in one call; many providers cap the range, which adds calls.",
    },
    builder: {
      title: "Build a request",
      subtitle:
        "All five methods take the same request shape. Pick a method, then toggle the filter and the joins. The response is computed from a small sample chain of three blocks.",
      method: "Method",
      filter: "Filter",
      join: "Join",
      order: "Order",
      request: "Request",
      response: "Response",
      referencedBy: "referenced",
      times: "×",
      once: "listed once",
      unsupported: "-32602 Invalid params",
      unsupportedDesc:
        "eth_queryBlocks has no relations. A fields key that names a relation the method doesn't support is rejected.",
      sampleNote:
        "Addresses and the Transfer topic are shown as names, and the calldata is shortened. The cursor fields (fromBlock, toBlock, cursorBlock) are left out here; the next section covers them.",
      normalizedNote:
        "Related objects come back in their own arrays, each one once, and only if a primary object in the response points to it. The spec recommends joining on block number and transaction index, so select those fields on both sides.",
      fieldsNote:
        "A fields value is a list of field names or the string \"all\". Leave fields out and the response has every field of the primary objects and no joins. Unknown keys, empty lists and null filter values are rejected with -32602.",
      filters: {
        blocks: 'miner: "validatorA"',
        transactions: 'to: "usdc"',
        logs: 'address: "usdc", topics: [Transfer]',
        traces: 'to: "usdc"',
        transfers: 'from: "router"',
      },
      notes: {
        blocks: "Blocks can be filtered by miner. That's the only filter.",
        transactions: "Transactions can be filtered by from, to and the 4-byte selector.",
        logs: "Logs are filtered by address and by positional topics, matched the way eth_getLogs matches them. A null entry accepts any topic at that position.",
        traces:
          "This filter also catches the internal call from pool to usdc in block 101. eth_getLogs can't see internal calls, and today there's no standard trace range query. Frames whose state changes were reverted are left out unless the filter sets includeReverted to true.",
        transfers:
          "A transfer is any call frame with value above 0, except DELEGATECALL and CALLCODE frames, which move no value. Both matches here are internal calls made by the router.",
      },
    },
    paging: {
      title: "Pages end on block boundaries",
      subtitle:
        "The spec's example: blocks 10 to 20, target 100. Each bar is one block, sized by how many objects match in it. Step through the pages.",
      target: "Target",
      budget: "Server budget",
      none: "none",
      objects: "objects",
      order: "Order",
      next: "Request next page",
      reset: "Reset",
      done: "Done: cursorBlock equals toBlock.",
      page: "Page",
      returned: "returned",
      cursor: "cursorBlock",
      ends: {
        range: "Range end: the scan reached toBlock.",
        target:
          "Target reached. The whole final block is included, so a page can hold more than the target.",
        budget:
          "Budget reached partway through the next block. That block's partial results are dropped and the page ends one block earlier.",
      },
      error:
        "-32005 Limit exceeded. The budget ran out inside fromBlock, so no block-aligned page exists. Once a server finishes at least one block, it must return the page instead of failing.",
      lessThanTarget:
        "Fewer objects than the target, and the query isn't finished. Only cursorBlock tells you whether more remains.",
      budgetNote:
        "The budget is whatever bound the server puts on one response: time, size or object count. It's modeled here as an object count.",
      rule: "To continue, repeat the request with only fromBlock changed: cursorBlock + 1 going up, cursorBlock - 1 going down. Pages never split a block, so nothing is repeated or skipped.",
    },
    reorg: {
      title: "Spotting a reorg between pages",
      subtitle:
        "Every response carries fromBlock, toBlock and cursorBlock as number, hash and parent hash. A client paging toward the tip compares them.",
      steps: {
        page1: "Earlier pages",
        page2: "Next page",
        recover: "Recover",
      },
      reorgToggle: "Reorg replaces blocks 103 and 104 before the next page",
      stored: "Stored by the client",
      canonical: "Chain (hash, parent)",
      finalized: "finalized",
      height: "Block",
      hash: "hash",
      parent: "parent",
      match: "match",
      mismatch: "mismatch",
      page1Desc:
        "Three pages so far ended at blocks 100, 102 and 104. The client keeps the number and hash of each page's cursorBlock, with at least one at or below the finalized block.",
      page2Ok:
        "The next page's fromBlock (105) has a parentHash equal to the last cursorBlock hash. The chain is unchanged, so the client appends the page.",
      page2Bad:
        "The next page's fromBlock (105) has a parentHash that doesn't equal the last cursorBlock hash. Block 104 or one of its ancestors was replaced. The client stops appending.",
      recoverDesc:
        "The client calls eth_queryBlocks with order desc, fromBlock \"latest\", toBlock set to its oldest stored block, and fields number and hash. Walking newest to oldest, the first block whose hash matches a stored reference at the same number is the recovery point.",
      recoveryPoint: "Recovery point",
      discard: "Discard stored data above block {n} and resume paging from block {m}.",
      noRecover: "No reorg, so there is nothing to recover.",
      finalNote:
        "A finalized block can't be replaced, so a stored reference at or below it always matches. A client with no such reference discards everything and starts over. Within one response, every object comes from the same chain.",
    },
    errors: {
      title: "Which error, when",
      subtitle: "Five codes mark the boundaries. The first two tell a client whether to look for another node.",
      rows: {
        e32601: "The node's software predates MIP-16. This is what Monad's public RPC returns today.",
        e32004:
          "The node knows the method but isn't set up to serve it. A node that doesn't index traces returns this for eth_queryTraces and eth_queryTransfers.",
        e32602:
          "Malformed request: an unknown key in the request, the filter or fields, a null or empty filter value, an unsupported relation or field name, a target of 0x0, or a range that runs the wrong way for the order.",
        e32001:
          "Part of the range is outside what this node holds for this method: pruned, never indexed, or not produced yet. The node must fail instead of returning part of the range.",
        e32005: "The server's budget ran out before it finished fromBlock.",
      },
      names: {
        e32601: "Method not found",
        e32004: "Method not supported",
        e32602: "Invalid params",
        e32001: "Resource not found",
        e32005: "Limit exceeded",
      },
      windowNote:
        "Each method has its own availability window on a node. A node can keep every block back to genesis and only recent traces.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Indexers and data pipelines",
      card1Title: "Fewer calls, simpler backfills",
      card1Desc:
        "Server-side filters cover transactions, traces and native transfers. Joins replace the N+1 lookups, and block-aligned pages with block hashes give a cursor and reorg detection without extra requests.",
      card2Who: "Node operators and RPC providers",
      card2Title: "New indexes and request limits",
      card2Desc:
        "Serving these methods needs indexed history, and a node may offer only some of them. The spec expects limits on response size or execution time plus rate limits and per-key quotas, since joins and field selection change the worst-case cost of a request.",
      card3Who: "App developers",
      card3Title: "Nothing changes until a node serves them",
      card3Desc:
        "These are five new methods in the eth_ namespace. No existing method changes. The spec says nothing in the interface is specific to Monad, so other EVM chains could adopt it. A Monad appendix lists the exact response fields.",
      openQuestion:
        "MIP-16 moved to Review on November 19, 2026 (monad-crypto/MIPs #89) and can still change. On the client side, a monad-bft pull request (#2945) that starts the indexing backend is open.",
    },
  },
  clearSigning: {
    hero: {
      title: "Clear Signing on Monad",
      description:
        "Your wallet should tell you what you are signing in plain language, not a wall of hex. Clear Signing (ERC-7730) does exactly that, and it works on Monad today. Trigger a real signature on Monad mainnet below and see it for yourself.",
    },
    why: {
      title: "Why this matters",
      blindTitle: "Blind signing drains wallets",
      blindDescription:
        "Most phishing losses start with a user approving a malicious transaction or token permit they could not read. Hex hides the spender and the amount.",
      verifyTitle: "You verify the real action",
      verifyDescription:
        "Clear Signing shows the actual intent: who you are approving, which token, how much, on which network, before you sign. No trust in the dApp UI required.",
      trustTitle: "Trust for a new chain",
      trustDescription:
        "For Monad it means day-one signing safety on par with Ethereum mainnet. Lower the odds users get drained, raise the odds they transact with confidence.",
    },
    demo: {
      title: "Try it live",
      description:
        "This signs a Permit2 token-approval message on Monad. It is a signature only: it is generated locally in your browser and never broadcast, no gas is spent, and no funds move.",
      checkWallet: "Check your wallet…",
      signApproval: "Sign a Permit2 approval on Monad",
      note:
        "MetaMask decodes Permit2 itself, so this readable view shows on any chain, Monad included. That is real, but it is the wallet's built-in decoding, not the ERC-7730 registry. To see what the registry produces for a Monad contract no wallet decodes on its own, look just below.",
    },
    status: {
      noWallet:
        "No EVM wallet detected. Install MetaMask (or another browser wallet) and try again.",
      requestingAccount: "Requesting account access…",
      noAccount: "No account returned by the wallet.",
      switchingNetwork: "Switching to Monad mainnet…",
      reviewRequest: "Open your wallet and review the request…",
      signed:
        "Signed. What did your wallet show, raw hex or a readable summary? That readable view is Clear Signing.",
      requestCancelled: "Request cancelled.",
      providerError: "Wallet error:",
      testNoWallet:
        "No EVM wallet detected. Connect a wallet (a Ledger through MetaMask works) and try again.",
      testReview:
        "Read the confirmation screen now (on your Ledger device if it is connected through MetaMask), then reject it. Nothing needs to be sent.",
      testApproved:
        'You approved it, so the 0.001 MON wrap transaction was submitted and gas will be spent. Check your wallet activity; you can unwrap the WMON later if desired. Either way the screen you saw is the answer: "Wrap MON" with an amount means a registry descriptor is rendering on Monad; raw hex means it is not ingested for chain 143 yet.',
      testRejected:
        'Rejected, nothing was sent. That confirmation screen was the test: "Wrap MON" with an amount means a registry descriptor is rendering on Monad; raw hex means it is not ingested for chain 143 yet.',
    },
    registry: {
      eyebrow: "Proof, not a mock",
      title: "What the registry produces for Monad",
      introBeforeDeposit:
        "Permit2 above renders because MetaMask already knows Permit2. Wrapped MON is the honest test: it is a plain wrapper, so no wallet decodes",
      introOr: "or",
      introAfterWithdraw:
        "on its own. The action names and labels below come from our ERC-7730 descriptor in the registry and nowhere else. This is the resolved output of",
      introAfterCommand:
        "on the WMON descriptor, the same payload a Ledger device loads to render it.",
      actions: {
        wrap: "Wrap MON",
        unwrap: "Unwrap WMON",
        approve: "Approve WMON",
        send: "Send WMON",
        transfer: "Transfer WMON",
      },
      fields: {
        amount: "Amount",
        spender: "Spender",
        to: "To",
        from: "From",
        network: "Network",
      },
      fieldNoteBeforeCommand:
        "Field values are illustrative. The action names and field labels are exactly what the descriptor emits for chain 143. Reproduce it with",
      fieldNoteAfterCommand: ".",
      gotLedger: "Got a Ledger?",
      ledgerBeforeWrap:
        "This is the cleanest way to settle it. Connect through MetaMask and confirm a real Wrap MON transaction on Monad, then reject it: nothing needs to be sent. Any wallet works, but Ledger is the one that reads the registry. If the device shows",
      ledgerAfterWrap:
        "with an amount, a descriptor is rendering on Monad. If it shows raw hex or a generic contract interaction, nothing has ingested it for chain 143 yet.",
      reviewWrap: "Review a WMON wrap on Monad",
      screenshotNote:
        "The page cannot see your device screen, so eyeball it or grab a screenshot. That screenshot is exactly the proof the registry render needs.",
    },
    comparison: {
      title: "Hex versus readable",
      before: "Before: blind signing",
      beforeDescription:
        "Sign and hope. You cannot see the spender or the amount.",
      after: "After: clear signing",
      action: "Action",
      approveUsdc: "Approve USDC",
      uniswapRouter: "Uniswap Router",
      afterDescription: "See exactly what you authorize, then sign.",
    },
    liveDemo: {
      title: "Why a live demo",
      description:
        "Existing preview tools only render against Ethereum mainnet, so they cannot show what signing looks like on Monad. This page signs against Monad directly in your own wallet, the only way to see the real render on chain 143.",
    },
    builders: {
      title: "For builders",
      description:
        "Make your Monad contract clear-signable: publish an ERC-7730 descriptor and open a PR to the registry.",
      spec: "ERC-7730 specification",
      registry: "Clear Signing registry",
      permit2: "Permit2 on Monad (PR #2611)",
      networkInfo: "Monad network info (chainId 143)",
    },
  },
  mip19: {
    hero: {
      title: "Turning an EOA into a contract under reserve rules",
      opcodeValue: "0xA7 SETCODEFROM",
      opcodeDesc: "From EIP-8298. Sets the current account's code to that of another deployed account.",
      windowValue: "k = 3 blocks",
      windowDesc: "How long a migrated account stays under the reserve balance check.",
      requiresValue: "MIP-4 + MIP-23",
      requiresDesc: "It builds on reserve balance introspection and configurable reserves.",
      desc: "MIP-19 is a Draft and is not active on any network. It adopts SETCODEFROM and adds rules so an account that swaps its delegation for regular code can't slip out of Monad's reserve balance check.",
    },
    problem: {
      title: "Why Monad needs extra rules",
      subtitle: "EIP-8298 lets an account replace its code. On Monad that collides with how consensus budgets gas.",
      rows: {
        lag: {
          label: "Consensus lags",
          text: "Consensus budgets block n against the state at the end of block n − 3. An account that adopted code in the last three blocks still looks delegated in that state.",
        },
        exempt: {
          label: "Contracts are exempt",
          text: "Accounts holding regular code are exempt from the reserve balance check today. An EOA that adopted code would become exempt and could have its balance drained.",
        },
        inflight: {
          label: "In-flight transactions",
          text: "Consensus can still admit transactions signed by the account's key for 3 blocks. Their gas has to stay payable.",
        },
      },
      note: "k is RESERVE_BALANCE_DELAY_BLOCKS, 3 blocks.",
    },
    rules: {
      title: "Who can adopt code",
      subtitle: "When the current account holds a delegation indicator, SETCODEFROM halts unless one of two conditions holds.",
      rows: {
        sender: {
          label: "It sent the transaction",
          text: "The adopting transaction puts the account in the sender window, so the reserve check keeps covering it for the rest of the 3-block window.",
        },
        zero: {
          label: "Its active reserve is 0",
          text: "Consensus admits no transaction from an account with a zero reserve, so nothing can be in flight. A relayer or bundler runs the migration at least 3 blocks after the account sets its reserve to 0.",
        },
        other: {
          label: "Otherwise",
          text: "SETCODEFROM halts exceptionally, before SETCODEFROM_SOURCE_GAS is charged.",
        },
        create: {
          label: "CREATE in the same frame",
          text: "Monad restricts CREATE and CREATE2 in a frame that started with a delegated account. Adopting code doesn't lift that for the rest of the frame. Frames that start afterwards can create contracts.",
        },
      },
      note: "Accounts without a delegation indicator follow EIP-8298 as written.",
    },
    inflight: {
      title: "What happens to in-flight transactions",
      subtitle: "A transaction signed by the old key can already be sequenced when the account adopts code. Execution includes it and fails it.",
      rows: {
        s1: {
          label: "Still validated",
          text: "Signature, chain id, gas limit, intrinsic gas and the sender's balance are checked as today.",
        },
        s2: {
          label: "Nonce not compared",
          text: "The transaction's nonce is not validated against the sender's. The sender's nonce becomes one above the larger of the two.",
        },
        s3: {
          label: "Fees charged",
          text: "The transaction pays for its full gas limit. The receipt has status 0.",
        },
        s4: {
          label: "Nothing runs",
          text: "No value moves, no code runs, no contract is created and no log is emitted. The authorization list is still processed.",
        },
        s5: {
          label: "One failed frame",
          text: "The trace has one top-level frame that fails with a dedicated status.",
        },
      },
      note: "Consensus must not sequence further transactions from a sender that holds regular code in the state it validates against.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Wallets and smart account teams",
      card1Title: "Two ways to migrate an EOA",
      card1Desc: "Self-sent, which works as in EIP-8298, or through a relayer after setting the reserve to 0 and waiting 3 blocks.",
      card2Who: "Explorers and deployment tools",
      card2Title: "contractAddress on failed creations",
      card2Desc: "For an in-flight creation transaction, interfaces must report the address of its top-level frame, derived from the sender's nonce in execution. The address derived from the transaction's own nonce can hold a live contract.",
      card3Who: "Contracts using MIP-4",
      card3Title: "dippedIntoReserve can be true for a contract",
      card3Desc: "Until now only accounts with empty code or a delegation indicator could dip into reserve. A migrated account can too, in its adopting transaction and for the window after.",
      openQuestion: "The Backwards Compatibility and Security Considerations sections say \"Needs discussion\" and the test cases are TBD. The spec says the design is currently incompatible with MCP and the Cadence consensus architecture, and that another MIP will revise it.",
    },
  },
  mip20: {
    hero: {
      title: "Pay for the code you load",
      flatValue: "10,100 gas",
      flatDesc: "A cold access to any contract today, whether it is 1 byte or 128 KiB.",
      formulaValue: "base + per word",
      formulaDesc: "The proposed charge for a cold code load, by code size.",
      tbdValue: "TBD",
      tbdDesc: "All three new constants. Benchmarking is pending.",
      desc: "MIP-20 is a Draft and is not active on any network. It replaces the flat price for loading contract code with one that grows with code size. The spec has not set the constants yet.",
    },
    ops: {
      title: "What counts as loading code",
      subtitle: "Each of these loads the code of one address. The charge applies when that code hasn't been loaded earlier in the transaction.",
      rows: {
        calls: {
          label: "CALL, CALLCODE, DELEGATECALL, STATICCALL",
          text: "Load the code at the call's address. If it holds an EIP-7702 delegation indicator, the delegation target's code is loaded instead.",
        },
        extcodecopy: {
          label: "EXTCODECOPY",
          text: "Loads code when size is non-zero and the offset is inside the code. It does not follow delegation indicators. A copy that overlaps the code at all is charged for the whole code.",
        },
        to: {
          label: "Transaction to address",
          text: "Its code is charged at the start of execution, from the gas left after intrinsic gas. Nothing is charged for this today.",
        },
        notLoads: {
          label: "EXTCODESIZE, EXTCODEHASH, BALANCE",
          text: "Not code loads. They pay only the account access cost, whatever the code size.",
        },
        empty: {
          label: "Empty code, precompiles",
          text: "No code is loaded, so there is no charge.",
        },
      },
      note: "G_code = CODE_LOAD_BASE_COST + CODE_LOAD_WORD_COST × ceil(code size / 32)",
    },
    warm: {
      title: "A separate warm set for code",
      subtitle: "Warm accounts and warm code are tracked separately. Warm code is keyed by code hash.",
      rows: {
        hash: {
          label: "Keyed by code hash",
          text: "Addresses with identical code share one entry. After the first load, calls to the others pay no code charge. The spec's example is factory-deployed pools called in a multi-hop swap.",
        },
        separate: {
          label: "Separate from accounts",
          text: "If warming an account also warmed its code, a BALANCE followed by a CALL would load the code for free.",
        },
        created: {
          label: "New contracts start warm",
          text: "The creator already has the deployed code in hand.",
        },
        accessList: {
          label: "Access lists don't warm code",
          text: "Their price is fixed at validation and can't depend on code size.",
        },
        revert: {
          label: "Rolled back on revert",
          text: "Entries added in a frame that reverts or halts are removed.",
        },
      },
      note: "The set starts empty in every transaction.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Contract developers",
      card1Title: "Cost follows code size",
      card1Desc: "Cold calls and EXTCODECOPY are charged by the size of the code. The spec says small contracts may get cheaper to load and large ones more expensive, depending on the final constants.",
      card2Who: "Relayers and fixed gas budgets",
      card2Title: "Hard-coded gas can run out",
      card2Desc: "A transaction to a contract pays a new charge at the start of execution. Budgets that cover nested code loads are affected. Gas estimation accounts for the new costs.",
      card3Who: "Data contracts",
      card3Title: "Reads are charged by the whole contract",
      card3Desc: "Contracts that store data as code and read it with EXTCODECOPY pay according to the size of the data contract.",
      openQuestion: "COLD_ACCOUNT_ACCESS_COST, CODE_LOAD_BASE_COST and CODE_LOAD_WORD_COST are all TBD. Test cases and the reference implementation are marked TODO. If a cold call ends up below the 2,300 gas stipend, the spec plans to discuss the effect on contracts that rely on the stipend.",
    },
  },
  mip21: {
    hero: {
      title: "Contracts up to 256 KiB",
      opcodeValue: "0xAE 0x02 CREATEBIG",
      opcodeDesc: "CREATE2 with one more argument: the most the deposit may cost in MON.",
      splitValue: "80 gas + MON",
      splitDesc: "Per byte of code. The other 120 gas' worth is paid in MON at the base fee and burned.",
      limitValue: "256 KiB",
      limitDesc: "Maximum code size, up from 128 KiB. Initcode can be up to 360 KiB.",
      desc: "MIP-21 is a Draft and is not active on any network. Today the 200 gas per byte code deposit has to fit inside one 30M gas transaction. CREATEBIG pays part of it in MON instead.",
    },
    deposit: {
      title: "Split the deposit",
      subtitle: "Pick a code size and a base fee. CREATE2 charges the whole deposit as gas. CREATEBIG charges 80 gas per byte and the rest in MON.",
      size: "Code size",
      baseFee: "Base fee",
      depositGas: "Deposit gas",
      depositMon: "Deposit in MON",
      overLimit: "Over the 128 KiB limit for CREATE2. Above 150,000 bytes the deposit alone would pass the 30M transaction gas limit.",
      allGas: "200 gas per byte, all paid as gas.",
      gasPart: "80 gas per byte, taken from the constructor frame's gas.",
      monPart: "120 × code size × base fee, burned. Capped by max_deposit_value.",
      note: "These figures leave out the 32,000 base cost, initcode hashing and calldata. For a 256 KiB contract sent through a minimal factory, the spec works out about 4.28M gas left for the constructor.",
    },
    flow: {
      title: "What CREATEBIG does",
      subtitle: "It behaves like CREATE2 except for how the deposit is paid.",
      rows: {
        s1: {
          label: "Balance check",
          text: "The deployer's balance must cover value + max_deposit_value. If it doesn't, CREATEBIG pushes 0 without running the constructor.",
        },
        s2: {
          label: "Escrow",
          text: "max_deposit_value is deducted before the constructor runs and held by the CREATEBIG frame. The constructor can't spend it.",
        },
        s3: {
          label: "Gas part",
          text: "When the constructor returns code, 80 gas per byte is charged from the constructor frame's gas.",
        },
        s4: {
          label: "MON part",
          text: "deposit = 120 × code size × block.basefee. If that is more than max_deposit_value, the deployment fails.",
        },
        s5: {
          label: "Settle",
          text: "On success the deposit is burned and the rest of the escrow goes back to the deployer. On any failure the whole escrow goes back.",
        },
      },
      note: "Address derivation, nonce, depth limit and static-context rules are those of CREATE2.",
    },
    growth: {
      title: "Why 80 gas and not 0",
      subtitle: "MON paid as value doesn't count toward block gas, so neither the block gas limit nor the base fee reacts to it.",
      rows: {
        current: {
          label: "Today: 200 gas per byte",
          text: "A 150M gas block can write about 750 KB of code.",
        },
        mip: {
          label: "MIP-21: 80 gas per byte",
          text: "About 1.87 MB per block, 2.5 times today.",
        },
        full: {
          label: "All in MON: 0 gas per byte",
          text: "About 1.01 GiB in one block, 1,450 times today. The spec rejects this design.",
        },
        price: {
          label: "Price per byte",
          text: "Unchanged. 200 gas at the base fee, whether it is paid as gas or as MON.",
        },
      },
      note: "Figures from the spec, at a 150M block gas limit.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Contract developers",
      card1Title: "One contract where three were needed",
      card1Desc: "Proxy and library splits, the Diamond pattern and SSTORE2-style data contracts are ways to get under the size limit. Up to 256 KiB they would no longer be needed for that.",
      card2Who: "Solidity users",
      card2Title: "Compilers can't emit it yet",
      card2Desc: "The two routes are Yul's verbatim_5i_1o or the factory contract specified in MRC-22.",
      card3Who: "Tooling",
      card3Title: "Simulate with a real base fee",
      card3Desc: "eth_call and eth_estimateGas often run with a base fee of zero, where CREATEBIG charges no deposit. Tracers and indexers also need a frame type for CREATEBIG.",
      openQuestion: "MIP-21 requires MIP-7 and MIP-20, and MIP-20's constants are not set. Test cases and the reference implementation are marked TODO. Contracts above 256 KiB are out of scope; the spec expects them to need multi-part uploads.",
    },
  },
  mip23: {
    hero: {
      title: "Set your own reserve balance",
      defaultValue: "10 MON",
      defaultDesc: "The reserve every account has today, and the default if it configures nothing.",
      rangeValue: "0 to 2²⁵⁶ − 1 wei",
      rangeDesc: "Any amount is valid. Zero is a real setting.",
      delayValue: "3 blocks",
      delayDesc: "A change takes effect K blocks after the block that makes it.",
      desc: "MIP-23 is a Draft and is not active on any network. It adds three methods to the reserve balance precompile at 0x1001 so an account can choose its own reserve.",
    },
    schedule: {
      title: "A change waits three blocks",
      subtitle: "An unconfigured account calls setReserveBalance in block 100. Move the block to see what execution applies and what the precompile returns.",
      newReserve: "New reserve",
      block: "Block",
      active: "Active reserve",
      activeBefore: "The old value still applies. A setter call never changes the threshold in its own block.",
      activeAfter: "The new value applies from block 103.",
      queryNote: "(activeReserve, pendingReserve, validFrom). After activation it returns the active value twice and 0.",
      setAgain: "Call it again here",
      succeeds: "succeeds",
      fails: "fails",
      sameBlock: "Same block: the pending value is replaced and validFrom stays 103.",
      locked: "An update from an earlier block can't be replaced or cancelled before it activates.",
      afterActivation: "The earlier update is active, so a new one can be scheduled.",
      note: "Amounts are in MON for readability; the precompile works in wei. The outputs follow test cases R1 to R7 in the spec.",
    },
    methods: {
      title: "Three new methods",
      subtitle: "They extend the precompile from MIP-4. Each must be reached with an ordinary CALL.",
      rows: {
        getK: {
          label: "getK() · 100 gas",
          text: "Returns K, the consensus-execution delay. It is 3.",
        },
        get: {
          label: "getReserveBalance(address) · 25,000 gas",
          text: "Returns the active reserve, any pending value and the block it activates. Anyone can query any address.",
        },
        set: {
          label: "setReserveBalance(uint256) · 150,000 gas",
          text: "Schedules a new reserve for the immediate caller. It never picks the account from tx.origin or from calldata.",
        },
        context: {
          label: "STATICCALL, DELEGATECALL, CALLCODE",
          text: "Fail, and so do calls that send value.",
        },
      },
      note: "The three gas charges are draft values that still need benchmarking.",
    },
    consensus: {
      title: "Reductions apply on time, increases wait longer",
      subtitle: "Consensus budgets an account's gas from a state K blocks old. These rules stop a pending change from creating budget that isn't protected.",
      rows: {
        reduce: {
          label: "Scheduled reduction",
          text: "The remaining budget is capped at the lower value from the block where it activates.",
        },
        increase: {
          label: "Scheduled increase",
          text: "Does not top up the budget by itself. It counts once consensus uses a snapshot at or after activation, ordinarily 2K blocks after the call.",
        },
        execution: {
          label: "Execution check",
          text: "The protected amount is the smaller of the balance before the transaction and the active reserve. The end-of-transaction check is otherwise unchanged.",
        },
        contracts: {
          label: "Ordinary contracts",
          text: "Can record a configuration, but stay exempt from the reserve restriction.",
        },
      },
      note: "From the spec's test cases: Bob's reserve drops from 100 to 10 MON at block 103. A 30 MON fee in block 102 is accepted. A 20 MON fee in block 103 is not.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Sponsored and delegated accounts",
      card1Title: "A zero reserve",
      card1Desc: "An account that only operates through sponsorship can set 0 and move its whole balance. A delegated account at zero generally can't pay for its own transaction to raise the reserve again.",
      card2Who: "High-volume senders",
      card2Title: "A larger reserve",
      card2Desc: "The reserve caps the gas fees of transactions that consensus has accepted and execution hasn't reached. A sender with many in flight can raise it.",
      card3Who: "Wallets",
      card3Title: "Authenticate configuration calls",
      card3Desc: "The precompile trusts the immediate caller. A delegated wallet that lets any module call it can have its reserve set to 0 or very high. Changing delegation doesn't reset the record.",
      openQuestion: "The three gas charges need benchmarking and the activation fork is specified separately. The spec also notes that the reserve check now reads one more storage page, so the account-warming cost or CALL prices may need to change.",
    },
  },
  mip24: {
    hero: {
      title: "A post-quantum signature check",
      addressValue: "0x1002",
      addressDesc: "The precompile address, after staking (0x1000) and reserve balance (0x1001).",
      sizeValue: "7,856 bytes",
      sizeDesc: "One signature. The public key is 32 bytes.",
      gasValue: "36,000 gas",
      gasDesc: "The base cost, 6 times ECRECOVER on Monad.",
      desc: "MIP-24 is a Draft and is not active on any network. It adds a precompile that verifies SLH-DSA-SHA2-128s signatures as FIPS 205 specifies them. It is meant for recovery and key rotation keys.",
    },
    gas: {
      title: "What a verification costs",
      subtitle: "Gas depends only on the input length: 36,000 plus 12 per 32-byte word of message.",
      message: "Message length",
      input: "Input length",
      cost: "Gas",
      costNote: "Charged in full before any verification work.",
      base: "Base",
      baseNote: "An input shorter than 7,888 bytes costs exactly this and returns 0.",
      case: "Case",
      withPrecompile: "Precompile",
      withoutPrecompile: "Contract code",
      ratio: "Ratio",
      cases: {
        avg: "Average, excluding calldata",
        worst: "Worst case, excluding calldata",
        avgCalldata: "Average, including calldata",
        worstCalldata: "Worst case, including calldata",
      },
      note: "The comparison is from the spec. Contract code makes about 2,123 hash calls on average and up to 3,823, each costing at least 208 gas through the SHA-256 precompile.",
    },
    io: {
      title: "Input and output",
      subtitle: "One byte string, with no header and no length fields.",
      rows: {
        pubkey: {
          label: "pubkey · 32 bytes",
          text: "PK.seed followed by PK.root.",
        },
        signature: {
          label: "signature · 7,856 bytes",
          text: "R, then SIG_FORS, then SIG_HT, in the FIPS 205 encoding.",
        },
        message: {
          label: "message · the rest",
          text: "Any length, including zero. There is no pre-hash and the context string is always empty.",
        },
        output: {
          label: "output · 32 bytes",
          text: "1 for a valid signature, 0 otherwise. The precompile never reverts.",
        },
        absent: {
          label: "Missing precompile",
          text: "Before activation the address returns empty data. A result that isn't 32 bytes long means the precompile isn't there.",
        },
      },
      note: "It can be called with CALL, STATICCALL, DELEGATECALL or CALLCODE, and its address is warm at the start of every transaction.",
    },
    why: {
      title: "Why this scheme",
      subtitle: "FIPS 205 defines twelve parameter sets. MIP-24 adopts one.",
      rows: {
        hash: {
          label: "Hash-based",
          text: "Its security rests on SHA-256, with no number-theoretic or lattice assumption.",
        },
        small: {
          label: "The small variant",
          text: "7,856-byte signatures, against 17,088 for the fast variant. Signing is slow, which doesn't matter for a key that signs rarely.",
        },
        sha2: {
          label: "SHA2, not SHAKE",
          text: "Every surveyed validator CPU accelerates SHA-256. A SHAKE variant would be priced at 132,000 gas against 36,000.",
        },
        unmodified: {
          label: "FIPS 205 unmodified",
          text: "Hardware security modules and key management services sign only as the standard specifies. Variants that swap in KECCAK256 change the standardized scheme.",
        },
      },
      note: "The gas price comes from measurements on one Zen 4 machine and an estimate for Zen 5.",
    },
    takeaways: {
      title: "Who this affects",
      card1Who: "Wallet and account teams",
      card1Title: "A recovery key on a different assumption",
      card1Desc: "An account that signs routine transactions with a lattice key can register an SLH-DSA key for recovery and rotation, so a break of the lattice assumption doesn't cost it the account.",
      card2Who: "Contract developers",
      card2Title: "Put replay protection in the message",
      card2Desc: "The precompile checks the bytes it is given under the empty context. Chain, contract and nonce have to be part of the message. Signature bytes should not be used as a unique identifier.",
      card3Who: "Everyone else",
      card3Title: "It doesn't make accounts quantum-resistant",
      card3Desc: "An account stays controlled by its secp256k1 key until the protocol or the account's own code removes that key's authority. MIP-24 doesn't address that.",
      openQuestion: "The gas constants rest on one Zen 4 measurement and a Zen 5 estimate. Also open: whether to add smaller parameter sets once they are standardized, whether a lattice verifier should activate in the same upgrade, and how a future transaction type would use this verifier.",
    },
  },
  footer: {
    readSpec: "Read the spec",
    about: "About",
    madeBy: "made by",
    mip8Note:
      "MIP-8 is Final and activated on Monad mainnet with MONAD_TEN on September 2, 2026 at 14:30 UTC.",
    mip3Note:
      "MIP-3 shipped as part of the MONAD_NINE network upgrade. It replaces the quadratic memory cost model with a linear one and introduces a shared 8 MB memory pool.",
    mip4Note:
      "MIP-4 shipped as part of the MONAD_NINE network upgrade. The precompile at 0x1001 lets contracts detect reserve balance violations mid-execution.",
    mip7Note:
      "MIP-7 aligns with EIP-8163, which reserves 0xAE on Ethereum L1 for non-L1 extension use. No selector is assigned yet. MIP-18 (in Review) proposes 0x00 and 0x01; future MIPs will claim other slots.",
    mip12Note:
      "MIP-12 is Final. Its target vote pace changed from 400ms to 300ms and activated on Monad mainnet at round 89,758,000 (July 23, 2026, about 14:30 UTC). Verified against the pinned specification and official release notes on November 29, 2026. Target cadence does not guarantee observed latency or finality.",
    mip11Note:
      "MIP-11 is a Draft and is not active on any network. Verified against the specification, the official release notes, the staking API reference and the staking precompile on November 29, 2026.",
    mip12ActivationSource: "Official activation evidence (release notes)",
    mip10Note:
      "MIP-10 is in Review. Since v0.16.2, Monad testnet and mainnet publish proposals in the v1 format and still accept v0 (stage 3 of 4). Verified against the specification, the official release notes and monad-bft on November 29, 2026.",
    mip10RolloutSource: "Rollout in the release notes (v0.16.2)",
    mip15Note:
      "MIP-15 is in Review and is not active on any network. Verified against the specification and the official release notes on November 29, 2026.",
    mip16Note:
      "MIP-16 is in Review. No Monad client release serves these methods: rpc.monad.xyz and testnet-rpc.monad.xyz answer -32601. Verified against the specification, the official release notes and the public RPC on November 29, 2026.",
    mip18Note:
      "MIP-18 is in Review and is not active on any network. It needs MIP-7, which is also in Review. Verified against the specification and the official release notes on November 29, 2026.",
    mip19Note: "MIP-19 is a Draft and is not active on any network. Opcode 0xA7 still halts on mainnet and testnet. Verified against the specification and the public RPC on November 29, 2026.",
    mip20Note: "MIP-20 is a Draft and is not active on any network. Its gas constants are not set. Verified against the specification and the official release notes on November 29, 2026.",
    mip21Note: "MIP-21 is a Draft and is not active on any network. The sequence 0xAE 0x02 still halts on mainnet and testnet. Verified against the specification and the public RPC on November 29, 2026.",
    mip23Note: "MIP-23 is a Draft and is not active on any network. The reserve balance precompile answers getK() with \"method not supported\" on mainnet and testnet. Verified against the specification and the public RPC on November 29, 2026.",
    mip24Note: "MIP-24 is a Draft and is not active on any network. Address 0x1002 returns empty data on mainnet and testnet. Verified against the specification and the public RPC on November 29, 2026.",
  },
  specDisclaimer: {
    prefix: "The information on this page should not be quoted. Please refer to ",
    suffix: " for the authoritative spec.",
  },
  suggestions: {
    patternLabel: "Pattern",
    before: "Before",
    after: "After",
    beforeBehavior: "Before: naive contract",
    afterBehavior: "After: MIP-4 aware",
    savings: "Savings",
    verifyOnMonadscan: "Verify on Monadscan",
    viewFailingTx: "View tx on Monadscan",
    pendingDeploy: "Pending mainnet deploy",
    pendingMeasurement: "Pending",
    proofDisclaimer:
      "Each suggestion below is backed by a transaction on Monad mainnet. Click any link to verify the gas cost on-chain.",
  },
  discussion: {
    title: "Continue the discussion on Monad Forum",
    desc: "Questions, feedback, or a better idea? Weigh in on the forum thread.",
    openThread: "Open forum thread",
  },
  notFound: {
    label: "Page not found",
    title: "404",
    desc: "This slot doesn't map to any page. The address space here is empty.",
    back: "Back to MIP Land",
  },
  langSwitch: {
    en: "EN",
    zh: "\u4e2d\u6587",
  },
};

export default en;
