// Generated deterministically from schema.json — do not edit by hand.
window.ATLAS_SCHEMA = {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Unified Computational Atlas",
  "version": "0.29.0",
  "stage": "125-molecules-23-primitives-40-algorithms-rigor",
  "description": "One unified schema, two linked coordinate systems — categorical State Atlas (P × W × R) and quantitative Compute Atlas (A × B × D) — separating Primitives (elements & isotopes), Algorithms (allotropes), and Realizations (measured hardware properties).",
  "mapping": {
    "formula": "M ↦ (P, W, R)_State ⊕ (A, B, D)_Compute",
    "stateTuple": [
      "period",
      "write",
      "read"
    ],
    "computeTuple": [
      "arithmetic",
      "bandwidth",
      "depth"
    ],
    "totalSlots": 140,
    "validSlots": 124,
    "statefulSlots": 120,
    "collapsedSlots": 8,
    "impossibleSlots": 8,
    "periodFiltration": {
      "definition": "Define strictly nested cumulative classes of monotone non-decreasing bit-growth envelopes S̄(n) = max_{m ≤ n} S(m), then partition by pairwise-disjoint successive set differences Pᵢ = Cᵢ \\ Cᵢ₋₁ (with P₀ = C₀).",
      "cumulativeClasses": [
        {
          "id": "C0",
          "set": "{0}",
          "note": "Identically zero cross-token state"
        },
        {
          "id": "C1",
          "set": "O(1)",
          "note": "Constant-bounded bit-length"
        },
        {
          "id": "C2",
          "set": "O(polylog n)",
          "note": "At most (log n)^k bits for some constant k"
        },
        {
          "id": "C3",
          "set": "o(n)",
          "note": "Strictly sublinear (lim S(n)/n = 0)"
        },
        {
          "id": "C4",
          "set": "O(n)",
          "note": "At most linear in n"
        },
        {
          "id": "C5",
          "set": "O(n polylog n)",
          "note": "At most n · (log n)^k bits for some constant k"
        },
        {
          "id": "C6",
          "set": "ℕ^ℕ",
          "note": "All non-negative growth functions (includes n^1.5, n², n^k, 2^n, …)"
        }
      ],
      "partitionRule": "π(M) = min { i ∈ {0..6} : S_M ∈ Cᵢ }, so Pᵢ = Cᵢ \\ Cᵢ₋₁ is pairwise disjoint and exhaustive."
    }
  },
  "abstractionLevels": [
    {
      "id": "primitive",
      "level": 1,
      "title": "Primitive",
      "analogy": "Element (+ Isotope)",
      "plain": "The governing equation, intrinsic (P, W, R) state classification, and structural parameterization variants (isotopes).",
      "fields": [
        "id",
        "symbol",
        "name",
        "mechanism",
        "origin",
        "period",
        "write",
        "read",
        "equation",
        "stateProfile",
        "isotopes"
      ]
    },
    {
      "id": "algorithm",
      "level": 2,
      "title": "Algorithm",
      "analogy": "Allotrope",
      "plain": "An alternative way to compute the exact same primitive — changing arithmetic work (A), data movement / traffic (B), and parallel depth (D) without creating a new element (e.g., naive attention vs. FlashAttention; sequential vs. chunkwise WY).",
      "fields": [
        "id",
        "primitiveId",
        "name",
        "strategy",
        "arithmetic",
        "bandwidth",
        "depth",
        "notes"
      ]
    },
    {
      "id": "realization",
      "level": 3,
      "title": "Realization",
      "analogy": "Measured Properties",
      "plain": "Empirical execution of a specific algorithm on concrete hardware and precision — e.g., RTX 5090, H100, Sapphire, or CPU at FP32/BF16/FP8/NVFP4 — recording measured throughput, latency, memory footprint, and energy.",
      "fields": [
        "id",
        "algorithmId",
        "hardware",
        "precision",
        "throughput",
        "latency",
        "energy",
        "measuredAt",
        "source"
      ]
    }
  ],
  "chemistryAnalogy": [
    {
      "term": "Element",
      "meaning": "Foundational computational primitive",
      "level": "Primitive"
    },
    {
      "term": "Isotope",
      "meaning": "Parameterization or structural variant (e.g., MHA / GQA / MLA)",
      "level": "Primitive"
    },
    {
      "term": "Allotrope",
      "meaning": "Alternative algorithmic realization (e.g., naive vs. FlashAttention)",
      "level": "Algorithm"
    },
    {
      "term": "Molecule",
      "meaning": "Composition of primitives into an architecture",
      "level": "Composition"
    },
    {
      "term": "Measured Properties",
      "meaning": "Empirical throughput, latency, and energy on concrete hardware",
      "level": "Realization"
    }
  ],
  "stateAxes": {
    "periods": [
      {
        "id": "P0",
        "index": 0,
        "name": "Stateless",
        "notation": "O(0)",
        "interval": "P₀ = C₀ = {0}",
        "shortCue": "No memory between tokens",
        "plainSummary": "Each token is processed completely on its own, without remembering anything that came before it.",
        "analogy": "Answering each question with total amnesia about the previous question.",
        "mathDefinition": "P₀ = C₀ = {0}. Output y_t depends only on current input x_t; persistent cross-token state bit-length is identically zero.",
        "losslessRecall": false,
        "curveKey": "zero",
        "separated": true
      },
      {
        "id": "P1",
        "index": 1,
        "name": "Constant",
        "notation": "O(1)",
        "interval": "P₁ = C₁ \\ C₀",
        "shortCue": "Fixed-size notepad",
        "plainSummary": "Memory stays the exact same size no matter how long the sequence gets — old details must be compressed, blended, or forgotten.",
        "analogy": "A single sticky note or whiteboard that never grows bigger; to write something new, you summarize or erase.",
        "mathDefinition": "P₁ = C₁ \\ C₀ = O(1) \\ {0}. Positive persistent state bit-length |s_t| bounded by a constant independent of sequence length n (at fixed bit precision b).",
        "losslessRecall": false,
        "curveKey": "const"
      },
      {
        "id": "P2",
        "index": 2,
        "name": "Logarithmic",
        "notation": "O(log n)",
        "interval": "P₂ = C₂ \\ C₁",
        "shortCue": "Tiny, slow-growing summary",
        "plainSummary": "Memory grows extremely slowly — doubling the input length adds only a tiny fixed amount of extra space.",
        "analogy": "Keeping a page for today, one summary for last week, one for last month, and one for last year.",
        "mathDefinition": "P₂ = C₂ \\ C₁ = O(polylog n) \\ O(1). Strictly disjoint from P₁; captures log log n, log n, and (log n)^k bit growth.",
        "losslessRecall": false,
        "curveKey": "log"
      },
      {
        "id": "P3",
        "index": 3,
        "name": "Sublinear",
        "notation": "O(√n)",
        "interval": "P₃ = C₃ \\ C₂",
        "shortCue": "Grows slower than the input",
        "plainSummary": "Memory grows meaningfully as history lengthens, but always lags strictly behind the total number of tokens.",
        "analogy": "Keeping one index card per chapter instead of copying every sentence in the book.",
        "mathDefinition": "P₃ = C₃ \\ C₂ = o(n) \\ O(polylog n). Strictly disjoint from P₂; captures n^α (0 < α < 1), 2^√(log n), n / log n, and every rate strictly below Ω(n).",
        "losslessRecall": false,
        "curveKey": "sqrt"
      },
      {
        "id": "P4",
        "index": 4,
        "name": "Linear",
        "notation": "O(n)",
        "interval": "P₄ = C₄ \\ C₃",
        "shortCue": "One slot per token",
        "plainSummary": "Memory grows in direct proportion to input length — the minimum tier capable of remembering every arbitrary token verbatim.",
        "analogy": "A full transcript that copies down every word as it is spoken.",
        "mathDefinition": "P₄ = C₄ \\ C₃ = O(n) \\ o(n). Meets the Pigeonhole lower bound Ω(n log |X|) bits for worst-case lossless recall of arbitrary sequences.",
        "losslessRecall": true,
        "curveKey": "linear"
      },
      {
        "id": "P5",
        "index": 5,
        "name": "Quasilinear",
        "notation": "O(n log n)",
        "interval": "P₅ = C₅ \\ C₄",
        "shortCue": "Transcript plus smart indexes",
        "plainSummary": "Memory is slightly larger than raw input — typically because it stores tokens alongside multi-level trees, pointers, or hierarchical indexes.",
        "analogy": "A complete transcript with a layered table of contents and cross-reference index.",
        "mathDefinition": "P₅ = C₅ \\ C₄ = O(n polylog n) \\ O(n). Strictly disjoint from P₄; captures n log log n, n log n, and n (log n)^k bit growth.",
        "losslessRecall": true,
        "curveKey": "nlogn"
      },
      {
        "id": "P6",
        "index": 6,
        "name": "Super-Quasilinear",
        "notation": "ω(n·log^k n)",
        "interval": "P₆ = C₆ \\ C₅",
        "shortCue": "Faster than n polylog n",
        "plainSummary": "Memory grows strictly faster than n times any power of log n — including intermediate rates like n^1.5, quadratic n², higher polynomials n^k, and exponential growth 2^n.",
        "analogy": "More than a transcript plus an index — e.g., storing dense cross-references, every pair of tokens, or exponentially many configurations.",
        "mathDefinition": "P₆ = C₆ \\ C₅ = ℕ^ℕ \\ O(n polylog n) = ω(n polylog n). Covers Θ(n^1.5), Θ(n²), Θ(n^k) (k > 2), and ω(poly n).",
        "losslessRecall": true,
        "curveKey": "quad"
      }
    ],
    "writes": [
      {
        "id": "W0",
        "index": 0,
        "name": "No Mixing",
        "groupLabel": "Raw Item Storage",
        "shortCue": "Just append or slide",
        "plainSummary": "Incoming tokens are saved as-is without blending them together. Older items may simply fall off the end when space runs out.",
        "analogy": "Placing index cards neatly into a box (and tossing the oldest card if the box is full).",
        "mathDefinition": "W₀: Structural shift / append / input-independent drop. s_t = (s_{t-1}, x_t) or FIFO shift with zero value mixing.",
        "associativeScan": true,
        "nonCommutative": false
      },
      {
        "id": "W1",
        "index": 1,
        "name": "Fixed Rule",
        "groupLabel": "Parallelizable Affine Math",
        "shortCue": "Same blend rule every step",
        "plainSummary": "Memory blends old state and new input using a fixed, unchanging mathematical rule independent of what the token says.",
        "analogy": "A metronome-paced echo that fades old sounds by the exact same percentage each beat.",
        "mathDefinition": "W₁: Time-invariant affine (LTI). s_t = A s_{t-1} + b(x_t), where A is independent of x_t and s_{t-1}.",
        "associativeScan": true,
        "nonCommutative": false
      },
      {
        "id": "W2",
        "index": 2,
        "name": "Input-Gated",
        "groupLabel": "Parallelizable Affine Math",
        "shortCue": "Adapts how much to keep",
        "plainSummary": "Each token decides how much old memory to keep or fade per slot, while keeping transition matrices commutative.",
        "analogy": "Individual dimmer switches for each topic: an important update turns down old noise immediately.",
        "mathDefinition": "W₂: Commutative / diagonal LTV affine. s_t = A(x_t) s_{t-1} + b(x_t) with [A(x), A(x')] = 0 for all x, x'.",
        "associativeScan": true,
        "nonCommutative": false
      },
      {
        "id": "W3",
        "index": 3,
        "name": "Non-Commutative",
        "groupLabel": "Parallelizable Affine Math",
        "shortCue": "Order matters, still linear",
        "plainSummary": "Each token applies an order-sensitive linear transformation — necessary (though not by itself sufficient) for tracking non-solvable groups, since the specific generated algebra matters. Updates stay affine so chunks still compose in parallel.",
        "analogy": "Rotating a Rubik's cube: turn A then B differs from B then A, yet sequences of turns still compose cleanly.",
        "mathDefinition": "W₃: Non-abelian LTV affine. s_t = A(x_t) s_{t-1} + b(x_t) with [A(x), A(x')] ≠ 0. Non-commutativity enables non-solvable group tracking but does not guarantee it (e.g., Heisenberg H₃, dihedral D_n remain solvable).",
        "associativeScan": true,
        "nonCommutative": true
      },
      {
        "id": "W4",
        "index": 4,
        "name": "General Nonlinear",
        "groupLabel": "Arbitrary / Sequential",
        "shortCue": "Complex state-dependent rules",
        "plainSummary": "The update depends nonlinearly on what is already inside memory (neural gates, inner optimization, cache eviction, graph rewiring), breaking general parallel shortcuts.",
        "analogy": "Rewriting your notes by reading the whole page first and deciding freely what to cross out or invent.",
        "mathDefinition": "W₄: Complement of W₀–W₃ in all computable maps W: S × X → S. Exact O(log n) associative prefix scan does not hold in general.",
        "associativeScan": false,
        "nonCommutative": true
      }
    ],
    "reads": [
      {
        "id": "R0",
        "index": 0,
        "name": "Linear",
        "shortCue": "Direct weighted readout",
        "plainSummary": "Reads from memory with a single straight-line multiplication or dot product — fast, simple, no competition between items.",
        "analogy": "Shining a flashlight at a blended painting to measure how much of one color is present.",
        "mathDefinition": "R₀: y_t = C(q_t) s_t. Purely linear in the state s_t."
      },
      {
        "id": "R1",
        "index": 1,
        "name": "Normalized / Soft",
        "shortCue": "Smooth focus across items",
        "plainSummary": "Compares a query smoothly against memory and divides by the total so weights behave like gentle percentages summing to 100%.",
        "analogy": "Giving every note a percentage share of your spotlight that adds up to 100%.",
        "mathDefinition": "R₁: Smooth analytic ratio or normalized competition over state (softmax, sparsemax, RBF, ratio normalization, Born rule)."
      },
      {
        "id": "R2",
        "index": 2,
        "name": "Discrete / Lookup",
        "shortCue": "Picks exact items or slots",
        "plainSummary": "Selects specific entries via a hard rule, ranking, hash key, tag match, or search index instead of blending everything together.",
        "analogy": "Pulling the top matching folders out of a filing cabinet and ignoring the rest.",
        "mathDefinition": "R₂: Hard / piecewise-discrete addressing over stored entries (top-k, argmax, hash, exact tag, tree/HNSW lookup)."
      },
      {
        "id": "R3",
        "index": 3,
        "name": "Nonlinear / Multi-Step",
        "shortCue": "Runs computation to read",
        "plainSummary": "Reading memory is itself a nonlinear calculation or multi-step process — like running an MLP stored inside memory or iterating until convergence.",
        "analogy": "Asking a librarian who reasons through several clues before handing you an answer.",
        "mathDefinition": "R₃: All computable readouts outside R₀–R₂ (MLP forward pass over fast weights, iterative Hopfield/equilibrium updates)."
      }
    ]
  },
  "computeAxes": [
    {
      "id": "A",
      "name": "Arithmetic Work",
      "unit": "FLOPs / ops",
      "shortCue": "How much math it runs",
      "plainSummary": "Total scalar arithmetic operations executed by a specific algorithmic realization (allotrope) to process a sequence of length n at width d.",
      "analogy": "The total number of calculator button presses needed to finish the job.",
      "mathDefinition": "A(n, d; alg): Total operational work over sequence length n (e.g., O(nd²) recurrent vs. O(n²d) dense attention prefill).",
      "defaultScale": "log"
    },
    {
      "id": "B",
      "name": "Data Movement",
      "unit": "Bytes moved",
      "shortCue": "How much data moves",
      "plainSummary": "Total bytes read from and written to slow memory (HBM / DRAM / state buffers). Separates algorithms that do the same math very differently — such as naive softmax attention vs. tiled FlashAttention.",
      "analogy": "How many trips you make back and forth to the warehouse to carry parts to your workbench.",
      "mathDefinition": "B(n, d, b; alg): Memory-hierarchy I/O volume at bit-width b (e.g., O(n²) HBM traffic naive vs. O(n²d²/M) tiled FlashAttention, or O(nd²) naive dense state reload).",
      "defaultScale": "log"
    },
    {
      "id": "D",
      "name": "Dependency Depth",
      "unit": "Sequential steps",
      "shortCue": "Longest wait chain",
      "plainSummary": "Length of the longest chain of steps that must run one after another, even with infinitely many parallel processors.",
      "analogy": "The minimum time to bake a cake with a thousand chefs — some steps simply have to wait for the previous step.",
      "mathDefinition": "D(n; alg): Parallel circuit / critical-path depth (e.g., O(1) pointwise, O(log n) associative affine scan / tree reduction, O(n) strictly sequential recurrence).",
      "defaultScale": "log"
    }
  ],
  "boundaries": [
    {
      "id": "lossless-recall",
      "orientation": "horizontal",
      "afterRow": "P3",
      "name": "Lossless Recall Boundary",
      "shortLabel": "Pigeonhole limit — above here, exact worst-case recall is impossible",
      "plainSummary": "Any mechanism strictly above this line stores less memory than there are input tokens. By counting (the Pigeonhole Principle), it cannot guarantee remembering every arbitrary token verbatim.",
      "mathDefinition": "Worst-case exact (or constant-error δ < 1/2) single-index retrieval over alphabet |X| ≥ 2 requires Ω(n log |X|) bits, forcing π(M) ≥ 4."
    },
    {
      "id": "order-matters",
      "orientation": "vertical",
      "afterCol": "W2",
      "name": "Order-Matters Boundary",
      "shortLabel": "Left: commuting updates · Right: order matters",
      "plainSummary": "To the left, transition matrices commute. To the right, order matters — necessary (not sufficient) for tracking non-solvable permutations, depending on the generated algebra.",
      "mathDefinition": "Separates commutative transition semigroups (W₀–W₂) from non-abelian transitions (W₃–W₄). Non-commutativity is necessary, not sufficient, for non-solvable group tracking under Krohn–Rhodes decomposition (e.g., H₃, D_n stay solvable)."
    },
    {
      "id": "parallel-scan",
      "orientation": "vertical",
      "afterCol": "W3",
      "name": "Parallel-Scan Boundary",
      "shortLabel": "Left: exact parallel scan · Right: generally sequential",
      "plainSummary": "To the left, consecutive updates compose associatively — so long sequences can run in parallel in O(log n) depth. To the right, nonlinear dependencies usually force step-by-step execution.",
      "mathDefinition": "Every affine map in W₀–W₃ forms an associative monoid under (A₂, b₂) ∘ (A₁, b₁) = (A₂A₁, A₂b₁ + b₂). General maps in W₄ break exact associativity."
    }
  ],
  "geometryTags": [
    {
      "id": "s",
      "name": "Vector",
      "scaling": "O(d)",
      "plain": "A flat list of numbers or diagonal channels."
    },
    {
      "id": "p",
      "name": "Matrix",
      "scaling": "O(d²)",
      "plain": "A 2D grid linking pairs of features (fast weights)."
    },
    {
      "id": "d",
      "name": "Manifold / Group",
      "scaling": "Structured",
      "plain": "Constrained shapes like rotations or spheres that preserve length."
    },
    {
      "id": "t",
      "name": "Tensor",
      "scaling": "O(d³+)",
      "plain": "Higher-order multi-way tables of feature interactions."
    },
    {
      "id": "f",
      "name": "Item Set / Graph",
      "scaling": "Dynamic",
      "plain": "Stores individual tokens, slots, trees, or edges."
    }
  ],
  "completenessNotes": {
    "proof": [
      "State Rows (P0–P6) are pairwise-disjoint set differences Pᵢ = Cᵢ \\ Cᵢ₋₁ of a strictly nested cumulative filtration C₀ ⊂ … ⊂ C₆ = ℕ^ℕ, assigning every monotone bit-growth envelope to strictly one row.",
      "State Columns (W0–W4) define W4 as the complement of W0–W3 among all computable state maps, assigning each declared mechanism to its first matching column.",
      "Readouts (R0–R3) define R3 as the catch-all outside R0–R2, guaranteeing total, unique (P, W, R) assignment across the 140-slot lattice (124 valid, 8 ≡W0 collapsed, 8 ∅ impossible).",
      "Compute Coordinates (A, B, D) stay strictly continuous and quantitative on the Algorithm (allotrope) level — never artificially discretized into a 6D grid — with empirical hardware numbers isolated on the Realization level."
    ],
    "limits": [
      "Coordinate completeness ≠ 124 irreducible primitives: Total partition guarantees every finite-precision mechanism lands in a unique slot, NOT that all 124 valid cells are distinct, non-redundant, or irreducible.",
      "Asymptotic-in-n grouping & width-d capacity: Cells group by scaling in sequence length n, so O(d) gated cells (LSTM) and O(d²) associative MLP memories (TTT-MLP, Titans-MLP) share P1·W4·R3; width-d differences live in stateProfile & isotopes.",
      "Chronological precedence inside shared cells: Existing canonical IDs remain stable while earlier occupants are credited explicitly (e.g., Linear Attention 2020 inside Wkv4; HiPPO → S4 → S4D → S5 → Hyena → RetNet 2020–2023 inside Wkv5).",
      "Undecidability (Rice's Theorem): Determining minimal (P, W, R) of an arbitrary program is undecidable in general; entries use their declared canonical representation.",
      "Algorithms ≠ new elements: Faster execution strategies (FlashAttention 1–4, Flash-Decoding, Ring Attention, chunkwise WY, SSD) are Level 2 allotropes of the same primitive; hardware measurements live strictly in Level 3 Realizations."
    ]
  },
  "entries": [
    {
      "id": "scaled-dot-product-attention",
      "symbol": "Sda",
      "name": "Scaled Dot-Product Attention",
      "mechanism": "Pairwise query–key softmax attention over stored keys and values",
      "origin": "Vaswani et al. (2017), Attention Is All You Need, §3.2 (arXiv:1706.03762) — KV-compression isotopes: MQA (Shazeer, 2019, arXiv:1911.02150), GQA (Ainslie et al., EMNLP 2023, arXiv:2305.13245), MLA (DeepSeek-V2, 2024, arXiv:2405.04434)",
      "period": 4,
      "write": 0,
      "read": 1,
      "geometry": "f",
      "equation": "Attention(Q, K, V) = softmax(Q Kᵀ / √d_k) V",
      "plainSummary": "Stores every past token's key and value without blending them, then computes a smooth percentage-weighted average of values based on how well each key matches the current query.",
      "analogy": "Keeping every page of a book intact and shining a soft, weighted spotlight across all relevant pages whenever you look something up.",
      "stateProfile": {
        "scaling": "O(n · d) persistent KV state",
        "detail": "Keys and values grow linearly with sequence length n (P4). The n×n attention matrix is transient compute workspace, not persistent state."
      },
      "caveat": "Causal masking restricts reads to j ≤ t while keeping writes pure append (W0). Persistent state is O(n) (P4), NOT O(n²) (P6).",
      "isotopes": [
        "Encoder bidirectional self-attention & decoder causal masked self-attention (Vaswani et al., 2017)",
        "Encoder–decoder cross-attention & Multi-Head Attention (MHA, h = 8, d_k = d_v = 64 in Base)",
        "MQA — Multi-Query Attention (Shazeer, 2019, arXiv:1911.02150): 1 shared KV head across all h query heads (used in Gemma 1 2B)",
        "GQA — Grouped-Query Attention (Ainslie et al., EMNLP 2023, arXiv:2305.13245): g KV groups (1 < g < h); used in Llama 2/3/4, Qwen 2/2.5/3, Gemma 2/3/4 & Muse (16:1)",
        "Cross-layer KV sharing & K=V reuse (Gemma 4, arXiv:2607.02770): shares KV across 20/35 (E2B) or 18/42 (E4B) layers; reuses keys as values on global layers",
        "iRoPE — Interleaved RoPE + NoPE every 4th layer + attn temp scaling (Llama 4, 2025; 10M ctx Scout)",
        "MLA — Multi-head Latent Attention (DeepSeek-V2, 2024, arXiv:2405.04434): low-rank KV latent c_t^{KV} (d_c=512) + decoupled RoPE key (d_R=64) with weight absorption",
        "Gated Attention (Qwen Team, NeurIPS 2025, arXiv:2505.06708): head-specific sigmoid gate SDPA(Q,K,V) ⊙ σ(XW_g) — adds non-linearity, sparsity & removes attention sinks (Qwen3-Next / 3.5)",
        "DeBERTa Disentangled Attention (arXiv:2006.03654): separate content & relative-position projections inside Sda",
        "LongNet Dilated Attention (arXiv:2307.02486): exponentially dilated sparse masks for 1B-token training",
        "Diff Transformer (arXiv:2410.05258): (softmax(Q₁K₁ᵀ) − λ softmax(Q₂K₂ᵀ)) V noise-canceling readout",
        "FlashAttention 1–4 (arXiv:2205.14135, 2307.08691, 2407.08608, 2603.05451): exact IO-aware Level 2 algorithms (0 new primitives) with A100/H100/B200 Level 3 realizations",
        "Ring Attention (Liu et al., 2023, arXiv:2310.01889): distributed multi-device ring overlapping KV-block comm with local tiled attention",
        "Diffusion LLMs / Masked Bidirectional Denoising (arXiv:2107.03006, 2310.16834, 2406.07524, 2502.09992, 2503.09573, 2508.15487, 2512.15745): same Sda (P4·W0·R1) without causal mask, iterated across T denoising steps",
        "Step-3 MFA (arXiv:2507.19427): Multi-Matrix Factorization Attention — low-rank KV compression sibling to MLA"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024",
        "deepseek-v3-r1",
        "qwen-1-2.5",
        "qwen-3-2025",
        "qwen-3.5-hybrid",
        "llama-1-2023",
        "llama-2-2023",
        "llama-3-2024",
        "llama-4-2025",
        "muse-2026",
        "gemma-1-2024",
        "gemma-2-2024",
        "gemma-3-2025",
        "gemma-4-2026",
        "kimi-k1.5-2025",
        "kimi-k2-2025",
        "kimi-k2.5-2026",
        "kimi-linear-2025",
        "glm-4-2024",
        "glm-4.5-2025",
        "nemotron-4-2024",
        "nemotron-h-2025",
        "nemotron-3-nano",
        "nemotron-3-super-ultra",
        "mistral-7b-2023",
        "mixtral-2024",
        "magistral-2025",
        "mistral-3-2025",
        "deberta-2020",
        "longnet-2023",
        "phi-1-2-2023",
        "bitnet-2025",
        "phi-3-2024",
        "yoco-2024",
        "diff-transformer-2024",
        "phi-4-2025",
        "mai-thinking-1-2026",
        "minimax-01-2025",
        "minimax-m1-2025",
        "minimax-m2-series-2026",
        "jamba-1.0-2024",
        "jamba-1.5-2024",
        "jamba-reasoning-3b-2025",
        "jamba-2-2025",
        "zamba-1-2024",
        "zamba2-2024",
        "zamba2-vl-2026",
        "ttt-video-2025",
        "d3pm-2021",
        "diffusion-lm-2022",
        "plaid-2023",
        "sedd-2023",
        "mdlm-2024",
        "llada-2025",
        "bd3-lm-2025",
        "fast-dllm-dkv-2025",
        "mercury-seed-diff-2025",
        "dream-llada2-gemini-2025",
        "granite-3-2024",
        "granite-4-2025",
        "olmo-1-2024",
        "olmoe-2024",
        "molmo-2024",
        "olmo-2-2025",
        "olmo-3-2025",
        "hunyuan-large-2024",
        "hunyuan-turbos-2025",
        "aya-expanse-2024",
        "command-a-2025",
        "grok-1-2024",
        "step-3-2025",
        "step-3.5-flash-2026",
        "ernie-4.5-2025",
        "alphafold2-evoformer-2021",
        "alphafold3-pairformer-2024"
      ],
      "algorithms": [
        {
          "id": "sda-prefill-naive-2017",
          "name": "Sda · Prefill",
          "fullName": "MHA · Materialized Softmax Attention (Parallel Prefill)",
          "strategy": "Parallel matrix multiplication across all n tokens, explicitly materializing the h × n × n score and probability tensors in FP32.",
          "origin": "Vaswani et al. (2017), §3.2.1–3.2.2",
          "arithmetic": {
            "expr": "4n²d + 8nd²",
            "terms": {
              "n2d": 4,
              "nd2": 8
            }
          },
          "bandwidth": {
            "expr": "16nd + 128n² (FP32, h=8: R/W both S & P)",
            "terms": {
              "nd": 16,
              "n2": 128
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Computes Q, K, V, O projections (8nd²) plus QKᵀ and PV (4n²d). Writes+reads BOTH S and P (h=8, FP32 → 4·8·4n² = 128n² B); softmax reduction gives O(log n) depth."
        },
        {
          "id": "sda-decode-kv-2017",
          "name": "MHA · Dec",
          "fullName": "MHA · Autoregressive KV-Cache Decode (h=8, FP32)",
          "strategy": "Generates one token at a time, streaming all h = 8 cached K and V heads from memory at every step t = 1..n in FP32.",
          "origin": "Vaswani et al. (2017), §3.1 autoregressive decoding",
          "arithmetic": {
            "expr": "2n²d + 8nd²",
            "terms": {
              "n2d": 2,
              "nd2": 8
            }
          },
          "bandwidth": {
            "expr": "4n²d + 16nd (FP32)",
            "terms": {
              "n2d": 4,
              "nd": 16
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Baseline full KV cache (2d floats/token): 2.20 TB moved at (n=16k, d=2048), bottlenecked severely by memory bandwidth."
        },
        {
          "id": "gqa-decode-2023",
          "name": "GQA · Dec (g=2)",
          "fullName": "GQA Isotope · Autoregressive Decode (g=2 KV groups, h=8, FP32)",
          "strategy": "Interpolates between MHA and MQA by sharing 1 KV head per group of h/g = 4 query heads (4× smaller KV cache).",
          "origin": "Ainslie et al. (2023), EMNLP 2023 (arXiv:2305.13245)",
          "arithmetic": {
            "expr": "2n²d + 4.5nd² (g=2, h=8)",
            "terms": {
              "n2d": 2,
              "nd2": 4.5
            }
          },
          "bandwidth": {
            "expr": "n²d + 10nd (FP32, 4× smaller KV)",
            "terms": {
              "n2d": 1,
              "nd": 10
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Same P4·W0·R1 element, 4× lower KV data movement than MHA (550 GB vs 2.20 TB at n=16k) while preserving near-MHA quality."
        },
        {
          "id": "mla-decode-2024",
          "name": "MLA · Dec",
          "fullName": "MLA Isotope · Absorbed Latent KV Decode (d_c=512, d_R=64, FP32)",
          "strategy": "DeepSeek-V2 weight absorption: caches only compressed latent c_t^{KV} (d_c=512) + decoupled RoPE key k_t^R (d_R=64) = 576 floats/token instead of 2d = 4096 floats.",
          "origin": "DeepSeek-AI (2024), DeepSeek-V2 (arXiv:2405.04434 §2.1)",
          "arithmetic": {
            "expr": "4160n² + 8nd² (absorbed, h=8, d_c=512, d_R=64)",
            "terms": {
              "n2": 4160,
              "nd2": 8
            }
          },
          "bandwidth": {
            "expr": "1152n² + 16nd (FP32, causal avg 576/2 floats/tok)",
            "terms": {
              "n2": 1152,
              "nd": 16
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Caches d_c + d_R = 576 floats/token (7.1× smaller than MHA at d=2048; 93.3% reduction vs DeepSeek 67B at full width) while keeping multi-head expressivity via low-rank up-projections."
        },
        {
          "id": "mqa-decode-2019",
          "name": "MQA · Dec (g=1)",
          "fullName": "MQA Isotope · Autoregressive Decode (1 shared KV head, h=8, FP32)",
          "strategy": "Shares a single key and value head across all h = 8 query heads (8× smaller KV cache).",
          "origin": "Shazeer (2019), Fast Transformer Decoding (arXiv:1911.02150)",
          "arithmetic": {
            "expr": "2n²d + 4.25nd² (g=1, h=8)",
            "terms": {
              "n2d": 2,
              "nd2": 4.25
            }
          },
          "bandwidth": {
            "expr": "0.5n²d + 9nd (FP32, 8× smaller KV)",
            "terms": {
              "n2d": 0.5,
              "nd": 9
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Same P4·W0·R1 element, 8× lower KV data movement than MHA (275 GB vs 2.20 TB at n=16k) — extreme bandwidth saving with slight quality tradeoff."
        },
        {
          "id": "fa12-tiled-2022",
          "name": "FA-1/2 · Tiled",
          "fullName": "FlashAttention-1/2 · IO-Aware Tiled Online Softmax (FP32 HBM ref)",
          "strategy": "Tiles Q/K/V into on-chip SRAM with online softmax rescaling — zero materialized h×n×n matrix in HBM. FA-2 improves warp partitioning & sequence parallelism.",
          "origin": "Dao et al. (2022), arXiv:2205.14135; Dao (2023), FlashAttention-2, arXiv:2307.08691",
          "arithmetic": {
            "expr": "4n²d + 8nd² + 8n²",
            "terms": {
              "n2d": 4,
              "nd2": 8,
              "n2": 8
            }
          },
          "bandwidth": {
            "expr": "8nd + 0.03125n²d (BF16, B_r=128 HBM)",
            "terms": {
              "nd": 8,
              "n2d": 0.03125
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Exact Sda math with zero n×n HBM materialization. Includes Dao (2022) Thm 2 worst-case K,V re-read term (4/B_r)·n²d (B_r=128, BF16; ideal L2-resident lower bound is 8nd).",
          "realizations": [
            {
              "hardware": "NVIDIA A100",
              "precision": "BF16/FP16",
              "throughput": "225 TFLOPs/s",
              "notes": "50–73% theoretical peak FLOPs/s (~2× over FA-1) in end-to-end GPT training.",
              "source": "arXiv:2307.08691"
            }
          ]
        },
        {
          "id": "fa3-hopper-fp8-2024",
          "name": "FA-3 · FP8",
          "fullName": "FlashAttention-3 · Hopper Async TMA/WGMMA + Incoherent FP8",
          "strategy": "Warp-specialized asynchronous TMA prefetch + WGMMA interleaved with softmax + block-quantized Hadamard FP8 (2.6× lower numerical error vs naive FP8).",
          "origin": "Shah et al. (2024), FlashAttention-3, arXiv:2407.08608",
          "arithmetic": {
            "expr": "4n²d + 8nd² + 8n²",
            "terms": {
              "n2d": 4,
              "nd2": 8,
              "n2": 8
            }
          },
          "bandwidth": {
            "expr": "4nd + 0.0078125n²d (FP8, B_r=256 HBM)",
            "terms": {
              "nd": 4,
              "n2d": 0.0078125
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "FP8 (1 B/elem) Q,K,V,O + worst-case K,V tile re-read (2/B_r)·n²d (B_r=256; ideal L2-resident lower bound is 4nd).",
          "realizations": [
            {
              "hardware": "NVIDIA H100",
              "precision": "BF16",
              "throughput": "740–840 TFLOPs/s",
              "notes": "75–85% theoretical peak (1.5–2.0× over FA-2).",
              "source": "arXiv:2407.08608"
            },
            {
              "hardware": "NVIDIA H100",
              "precision": "FP8",
              "throughput": "1.2–1.3 PFLOPs/s",
              "notes": "2.6× lower numerical error via block quant + incoherent Hadamard processing.",
              "source": "arXiv:2407.08608"
            }
          ]
        },
        {
          "id": "fa4-blackwell-2026",
          "name": "FA-4 · B200",
          "fullName": "FlashAttention-4 · Blackwell TCGEN05 / TMEM / 2-CTA (CuTe-DSL)",
          "strategy": "Co-designed for asymmetric Blackwell scaling: 256 KB TMEM + 2-CTA MMA + software-emulated polynomial exp() + conditional softmax rescaling in Python CuTe-DSL.",
          "origin": "Zadouri et al. (2026), FlashAttention-4, arXiv:2603.05451",
          "arithmetic": {
            "expr": "4n²d + 8nd² + 4n²",
            "terms": {
              "n2d": 4,
              "nd2": 8,
              "n2": 4
            }
          },
          "bandwidth": {
            "expr": "8nd + 0.015625n²d (BF16, 2-CTA B_r=256)",
            "terms": {
              "nd": 8,
              "n2d": 0.015625
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Blackwell 2-CTA + 256 KB TMEM halves SMEM traffic & non-matmul rescaling; includes (4/B_r)·n²d BF16 HBM re-read term (B_r=256).",
          "realizations": [
            {
              "hardware": "NVIDIA B200",
              "precision": "BF16",
              "throughput": "1,613 TFLOPs/s",
              "notes": "~71% theoretical peak (1.3× vs cuDNN 9.13, 2.7× vs Triton).",
              "source": "arXiv:2603.05451"
            }
          ]
        },
        {
          "id": "flash-decoding-2023",
          "name": "Flash · Dec",
          "fullName": "Flash-Decoding · Split-KV Parallel Decode Reduction (FP32)",
          "strategy": "Splits the KV cache into parallel chunks across SMs during autoregressive decode, then combines partial online-softmax outputs with a log-depth reduction.",
          "origin": "Dao et al. (2023 public release, Together AI / Stanford CRFM — no standalone arXiv ID asserted)",
          "arithmetic": {
            "expr": "2n²d + 8nd²",
            "terms": {
              "n2d": 2,
              "nd2": 8
            }
          },
          "bandwidth": {
            "expr": "4n²d + 16nd (FP32, same KV reads as MHA · Dec)",
            "terms": {
              "n2d": 4,
              "nd": 16
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Identical A and B to MHA · Dec — drops critical-path depth D from O(n) down to O(log n) (up to 8× decode speedup at long context)."
        },
        {
          "id": "dllm-iter-32-2025",
          "name": "dLLM · T=32",
          "fullName": "Masked Diffusion LLM · T=32 Parallel Bidirectional Denoising Steps (Tiled, FP32)",
          "strategy": "Executes T=32 full non-causal tiled Sda passes over all n tokens in parallel, refining masked tokens iteratively rather than left-to-right token-by-token.",
          "origin": "Nie et al. (2025), LLaDA (arXiv:2502.09992); Ye et al. (2025), Dream 7B (arXiv:2508.15487)",
          "arithmetic": {
            "expr": "128n²d + 256nd² (T=32 passes)",
            "terms": {
              "n2d": 128,
              "nd2": 256
            }
          },
          "bandwidth": {
            "expr": "256nd + 0.5n²d (T=32, BF16 B_r=256)",
            "terms": {
              "nd": 256,
              "n2d": 0.5
            }
          },
          "depth": {
            "expr": "O(T log n)",
            "kind": "t_log2n",
            "steps": 32
          },
          "notes": "32× FA-4-class bidirectional tiled passes (no AR KV cache) — trades T× parallel FLOPs & HBM traffic for O(T log n) depth (~36× shallower than O(n) AR decode at n=16k)."
        }
      ]
    },
    {
      "id": "positionwise-relu-ffn",
      "symbol": "Ffn",
      "name": "Position-wise ReLU FFN",
      "mechanism": "Two-layer pointwise MLP with ReLU activation (d → 4d → d)",
      "origin": "Vaswani et al. (2017), Attention Is All You Need, §3.3 (arXiv:1706.03762)",
      "period": 0,
      "write": 0,
      "read": 3,
      "geometry": "s",
      "equation": "FFN(x) = max(0, x W₁ + b₁) W₂ + b₂",
      "plainSummary": "Processes every token completely independently with a small two-layer neural network — widening its features 4×, zeroing negative values (ReLU), then projecting back down.",
      "analogy": "Giving every word its own isolated calculator to think privately before joining the next group meeting.",
      "stateProfile": {
        "scaling": "O(0) cross-token state",
        "detail": "No information passes between tokens inside the FFN (stateless, P0). Weights are fixed parameters, not sequence state."
      },
      "caveat": "On the zero-bit terminal state space S = {•}, every map is vacuously constant in s_t. Inside P0, R0–R3 classify the pointwise input-to-output operator itself (here R3: nonlinear MLP).",
      "isotopes": [
        "Base model: d_model = 512, d_ff = 2048; Big model: d_model = 1024, d_ff = 4096 (Vaswani et al., 2017)",
        "GeGLU FFN (Shazeer, 2020) — used in Gemma 1–4; SwiGLU FFN — used in T5.1.1/GQA, Llama, Qwen & DeepSeek",
        "DeepSeekMoE (V2 2024; V3 aux-loss-free balancing, arXiv:2412.19437) & Gemma 4 26B-A4B MoE (~4B active)",
        "LatentMoE (Nemotron 3 Super/Ultra, arXiv:2604.12374 / 2606.15007): projects tokens into a shared low-rank latent space before expert routing to activate more experts at fixed bandwidth",
        "SiLU multiplicative gating branch x ⊙ SiLU(z) — Mamba-1/2/3; logit soft-capping tanh(x/c)·c — Gemma 2",
        "ReLU² Channel Mixing — used in RWKV-4 through RWKV-8 and Nemotron-4 / H / 3"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024",
        "deepseek-v3-r1",
        "deepseek-v3.2-2025",
        "deepseek-v4-2026",
        "deepseek-v4.1-2026",
        "mamba-1-2023",
        "mamba-2-2024",
        "mamba-3-2026",
        "qwen-1-2.5",
        "qwen-3-2025",
        "qwen-3.5-hybrid",
        "qwen-4-2026",
        "llama-1-2023",
        "llama-2-2023",
        "llama-3-2024",
        "llama-4-2025",
        "muse-2026",
        "gemma-1-2024",
        "gemma-2-2024",
        "gemma-3-2025",
        "gemma-4-2026",
        "rwkv-4-2023",
        "rwkv-5-2024",
        "rwkv-6-2024",
        "rwkv-7-2025",
        "rwkv-8-2026",
        "kimi-k1.5-2025",
        "kimi-k2-2025",
        "kimi-k2.5-2026",
        "kimi-linear-2025",
        "glm-4-2024",
        "glm-4.5-2025",
        "glm-5-2026",
        "nemotron-4-2024",
        "nemotron-h-2025",
        "nemotron-3-nano",
        "nemotron-3-super-ultra",
        "mistral-7b-2023",
        "mixtral-2024",
        "codestral-mamba-2024",
        "magistral-2025",
        "mistral-3-2025",
        "deberta-2020",
        "retnet-2023",
        "longnet-2023",
        "phi-1-2-2023",
        "bitnet-2025",
        "phi-3-2024",
        "yoco-2024",
        "samba-2024",
        "diff-transformer-2024",
        "phi-4-2025",
        "mai-thinking-1-2026",
        "lightning-attn-2-2024",
        "minimax-01-2025",
        "minimax-m1-2025",
        "minimax-m2-series-2026",
        "minimax-m4-2026",
        "jamba-1.0-2024",
        "jamba-1.5-2024",
        "jamba-reasoning-3b-2025",
        "jamba-2-2025",
        "zamba-1-2024",
        "zamba2-2024",
        "zamba2-vl-2026",
        "xlstm-2024",
        "xlstm-7b-2025",
        "ttt-2024",
        "ttt-video-2025",
        "lact-2025",
        "ttt-e2e-2025",
        "titans-2025",
        "miras-2025",
        "atlas-behrouz-2025",
        "nested-learning-hope-2025",
        "katharopoulos-la-2020",
        "gla-2024",
        "based-2024",
        "hgrn2-2024",
        "deltanet-2024",
        "gsa-2024",
        "nsa-moba-2025",
        "fox-2025",
        "path-attn-2025",
        "log-linear-attn-2025",
        "comba-mesanet-2025",
        "d3pm-2021",
        "diffusion-lm-2022",
        "plaid-2023",
        "sedd-2023",
        "mdlm-2024",
        "llada-2025",
        "bd3-lm-2025",
        "fast-dllm-dkv-2025",
        "mercury-seed-diff-2025",
        "dream-llada2-gemini-2025",
        "granite-3-2024",
        "granite-4-2025",
        "olmo-1-2024",
        "olmoe-2024",
        "molmo-2024",
        "olmo-2-2025",
        "olmo-3-2025",
        "hunyuan-large-2024",
        "hunyuan-turbos-2025",
        "aya-expanse-2024",
        "command-a-2025",
        "grok-1-2024",
        "step-3-2025",
        "step-3.5-flash-2026",
        "ernie-4.5-2025",
        "alphafold2-evoformer-2021",
        "alphafold3-pairformer-2024",
        "memorizing-transformers-2022",
        "s4-2021",
        "s4d-2022",
        "s5-2022",
        "hyena-2023"
      ],
      "algorithms": [
        {
          "id": "ffn-dense-2017",
          "name": "Ffn",
          "fullName": "Dense Two-Layer ReLU MLP (d_ff = 4d)",
          "strategy": "Two dense matrix multiplies per token with pointwise ReLU in FP32.",
          "origin": "Vaswani et al. (2017), §3.3",
          "arithmetic": {
            "expr": "16nd² + 4nd",
            "terms": {
              "nd2": 16,
              "nd": 4
            }
          },
          "bandwidth": {
            "expr": "24nd + 32d² (FP32)",
            "terms": {
              "nd": 24,
              "d2": 32
            }
          },
          "depth": {
            "expr": "O(1)",
            "kind": "const"
          },
          "notes": "Extremely high arithmetic intensity (math-heavy / compute-bound) and zero sequence dependency."
        }
      ]
    },
    {
      "id": "layer-normalization",
      "symbol": "Ln",
      "name": "Layer Normalization",
      "mechanism": "Per-token zero-mean, unit-variance feature normalization (Post-LN)",
      "origin": "Ba, Kiros & Hinton (2016), arXiv:1607.06450; used in Vaswani et al. (2017), §3.1",
      "period": 0,
      "write": 0,
      "read": 1,
      "geometry": "s",
      "equation": "LN(x) = γ ⊙ (x − μ) / √(σ² + ε) + β",
      "plainSummary": "Rescales the numbers inside each single token so they stay balanced and well-behaved before entering the next sublayer.",
      "analogy": "Adjusting the brightness and contrast of each photograph individually so none are washed out or pitch black.",
      "stateProfile": {
        "scaling": "O(0) cross-token state",
        "detail": "Computes mean μ and variance σ² strictly across the feature width d of a single token — zero cross-token memory."
      },
      "caveat": "Inside P0, R1 marks smooth normalization over a single token's features. Vaswani 2017 also uses a per-token output Softmax over the vocabulary (noted below as a companion stateless normalization).",
      "isotopes": [
        "Post-LN placement: LayerNorm(x + Sublayer(x)) (Vaswani et al., 2017)",
        "RMSNorm (Zhang & Sennrich, 2019) — drops mean-centering; used in T5/GQA, DeepSeek-V2–V4, Mamba-1/2/3 & Qwen 1–4",
        "QK-Norm (per-head Q/K RMSNorm) — used in Qwen3, Qwen3.5 & Qwen4 for training stability",
        "Companion stateless normalization: final output vocabulary Softmax(z)"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024",
        "deepseek-v3-r1",
        "deepseek-v3.2-2025",
        "deepseek-v4-2026",
        "deepseek-v4.1-2026",
        "mamba-1-2023",
        "mamba-2-2024",
        "mamba-3-2026",
        "qwen-1-2.5",
        "qwen-3-2025",
        "qwen-3.5-hybrid",
        "qwen-4-2026",
        "llama-1-2023",
        "llama-2-2023",
        "llama-3-2024",
        "llama-4-2025",
        "muse-2026",
        "gemma-1-2024",
        "gemma-2-2024",
        "gemma-3-2025",
        "gemma-4-2026",
        "rwkv-4-2023",
        "rwkv-5-2024",
        "rwkv-6-2024",
        "rwkv-7-2025",
        "rwkv-8-2026",
        "kimi-k1.5-2025",
        "kimi-k2-2025",
        "kimi-k2.5-2026",
        "kimi-linear-2025",
        "glm-4-2024",
        "glm-4.5-2025",
        "glm-5-2026",
        "nemotron-4-2024",
        "nemotron-h-2025",
        "nemotron-3-nano",
        "nemotron-3-super-ultra",
        "mistral-7b-2023",
        "mixtral-2024",
        "codestral-mamba-2024",
        "magistral-2025",
        "mistral-3-2025",
        "deberta-2020",
        "retnet-2023",
        "longnet-2023",
        "phi-1-2-2023",
        "bitnet-2025",
        "phi-3-2024",
        "yoco-2024",
        "samba-2024",
        "diff-transformer-2024",
        "phi-4-2025",
        "mai-thinking-1-2026",
        "lightning-attn-2-2024",
        "minimax-01-2025",
        "minimax-m1-2025",
        "minimax-m2-series-2026",
        "minimax-m4-2026",
        "jamba-1.0-2024",
        "jamba-1.5-2024",
        "jamba-reasoning-3b-2025",
        "jamba-2-2025",
        "zamba-1-2024",
        "zamba2-2024",
        "zamba2-vl-2026",
        "xlstm-2024",
        "xlstm-7b-2025",
        "ttt-2024",
        "ttt-video-2025",
        "lact-2025",
        "ttt-e2e-2025",
        "titans-2025",
        "miras-2025",
        "atlas-behrouz-2025",
        "nested-learning-hope-2025",
        "katharopoulos-la-2020",
        "gla-2024",
        "based-2024",
        "hgrn2-2024",
        "deltanet-2024",
        "gsa-2024",
        "nsa-moba-2025",
        "fox-2025",
        "path-attn-2025",
        "log-linear-attn-2025",
        "comba-mesanet-2025",
        "d3pm-2021",
        "diffusion-lm-2022",
        "plaid-2023",
        "sedd-2023",
        "mdlm-2024",
        "llada-2025",
        "bd3-lm-2025",
        "fast-dllm-dkv-2025",
        "mercury-seed-diff-2025",
        "dream-llada2-gemini-2025",
        "granite-3-2024",
        "granite-4-2025",
        "olmo-1-2024",
        "olmoe-2024",
        "molmo-2024",
        "olmo-2-2025",
        "olmo-3-2025",
        "hunyuan-large-2024",
        "hunyuan-turbos-2025",
        "aya-expanse-2024",
        "command-a-2025",
        "grok-1-2024",
        "step-3-2025",
        "step-3.5-flash-2026",
        "ernie-4.5-2025",
        "alphafold2-evoformer-2021",
        "alphafold3-pairformer-2024",
        "memorizing-transformers-2022",
        "s4-2021",
        "s4d-2022",
        "s5-2022",
        "hyena-2023"
      ],
      "algorithms": [
        {
          "id": "ln-post-2017",
          "name": "Ln",
          "fullName": "Token-wise LayerNorm Reduction (FP32)",
          "strategy": "Per-token mean/variance reduction across d followed by affine scale/shift.",
          "origin": "Ba et al. (2016); Vaswani et al. (2017), §3.1",
          "arithmetic": {
            "expr": "8nd",
            "terms": {
              "nd": 8
            }
          },
          "bandwidth": {
            "expr": "8nd + 8d (FP32)",
            "terms": {
              "nd": 8,
              "d": 8
            }
          },
          "depth": {
            "expr": "O(1) in n",
            "kind": "const"
          },
          "notes": "Memory-bound (~1 op/byte in FP32). Sequence-length depth is O(1); intra-token reduction across width d takes O(log d)."
        }
      ]
    },
    {
      "id": "token-embedding-lookup",
      "symbol": "Emb",
      "name": "Token Embedding Lookup",
      "mechanism": "Discrete table gather indexed by token ID, scaled by √d_model",
      "origin": "Vaswani et al. (2017), Attention Is All You Need, §3.4 (arXiv:1706.03762)",
      "period": 0,
      "write": 0,
      "read": 2,
      "geometry": "f",
      "equation": "Emb(id_t) = E[id_t] · √d_model",
      "plainSummary": "Looks up each discrete token ID in a learned dictionary table to turn it into a vector of numbers, scaled up by √d.",
      "analogy": "Looking up a word in a dictionary to pull out its exact card of numerical traits.",
      "stateProfile": {
        "scaling": "O(0) cross-token state",
        "detail": "Static lookup table shared across positions; zero cross-token state carried forward."
      },
      "caveat": "Table weights are shared (tied) with the pre-softmax linear output projection in §3.4.",
      "isotopes": [
        "Input source & target embeddings (weight-tied, WMT14 ~37k BPE; Gemma 1–4: 256k SentencePiece vocab)",
        "Pre-softmax linear output projection (tied weights Eᵀ)",
        "Per-Layer Embeddings (PLE, Gemma 4 E2B/E4B, arXiv:2607.02770): single-token layer-specific embedding slices gated by hidden state (unlike Qwen 4 n-gram hash PLE in Eng P1·W0·R2!)"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024",
        "deepseek-v3-r1",
        "deepseek-v3.2-2025",
        "deepseek-v4-2026",
        "deepseek-v4.1-2026",
        "mamba-1-2023",
        "mamba-2-2024",
        "mamba-3-2026",
        "qwen-1-2.5",
        "qwen-3-2025",
        "qwen-3.5-hybrid",
        "qwen-4-2026",
        "llama-1-2023",
        "llama-2-2023",
        "llama-3-2024",
        "llama-4-2025",
        "muse-2026",
        "gemma-1-2024",
        "gemma-2-2024",
        "gemma-3-2025",
        "gemma-4-2026",
        "rwkv-4-2023",
        "rwkv-5-2024",
        "rwkv-6-2024",
        "rwkv-7-2025",
        "rwkv-8-2026",
        "kimi-k1.5-2025",
        "kimi-k2-2025",
        "kimi-k2.5-2026",
        "kimi-linear-2025",
        "glm-4-2024",
        "glm-4.5-2025",
        "glm-5-2026",
        "nemotron-4-2024",
        "nemotron-h-2025",
        "nemotron-3-nano",
        "nemotron-3-super-ultra",
        "mistral-7b-2023",
        "mixtral-2024",
        "codestral-mamba-2024",
        "magistral-2025",
        "mistral-3-2025",
        "deberta-2020",
        "retnet-2023",
        "longnet-2023",
        "phi-1-2-2023",
        "bitnet-2025",
        "phi-3-2024",
        "yoco-2024",
        "samba-2024",
        "diff-transformer-2024",
        "phi-4-2025",
        "mai-thinking-1-2026",
        "lightning-attn-2-2024",
        "minimax-01-2025",
        "minimax-m1-2025",
        "minimax-m2-series-2026",
        "minimax-m4-2026",
        "jamba-1.0-2024",
        "jamba-1.5-2024",
        "jamba-reasoning-3b-2025",
        "jamba-2-2025",
        "zamba-1-2024",
        "zamba2-2024",
        "zamba2-vl-2026",
        "lstm-1997",
        "gru-2014",
        "xlstm-2024",
        "min-rnn-2024",
        "xlstm-7b-2025",
        "ttt-2024",
        "ttt-video-2025",
        "lact-2025",
        "ttt-e2e-2025",
        "titans-2025",
        "miras-2025",
        "atlas-behrouz-2025",
        "nested-learning-hope-2025",
        "katharopoulos-la-2020",
        "gla-2024",
        "based-2024",
        "hgrn2-2024",
        "deltanet-2024",
        "gsa-2024",
        "nsa-moba-2025",
        "fox-2025",
        "path-attn-2025",
        "log-linear-attn-2025",
        "comba-mesanet-2025",
        "d3pm-2021",
        "diffusion-lm-2022",
        "plaid-2023",
        "sedd-2023",
        "mdlm-2024",
        "llada-2025",
        "bd3-lm-2025",
        "fast-dllm-dkv-2025",
        "mercury-seed-diff-2025",
        "dream-llada2-gemini-2025",
        "granite-3-2024",
        "granite-4-2025",
        "olmo-1-2024",
        "olmoe-2024",
        "molmo-2024",
        "olmo-2-2025",
        "olmo-3-2025",
        "hunyuan-large-2024",
        "hunyuan-turbos-2025",
        "aya-expanse-2024",
        "command-a-2025",
        "grok-1-2024",
        "step-3-2025",
        "step-3.5-flash-2026",
        "ernie-4.5-2025",
        "alphafold2-evoformer-2021",
        "alphafold3-pairformer-2024",
        "memorizing-transformers-2022",
        "hippo-2020",
        "s4-2021",
        "s4d-2022",
        "s5-2022",
        "hyena-2023"
      ],
      "algorithms": [
        {
          "id": "emb-gather-2017",
          "name": "Emb",
          "fullName": "Dense Embedding Gather + Scale (FP32)",
          "strategy": "Direct row gather by integer token ID followed by scalar √d multiplication.",
          "origin": "Vaswani et al. (2017), §3.4",
          "arithmetic": {
            "expr": "nd",
            "terms": {
              "nd": 1
            }
          },
          "bandwidth": {
            "expr": "8nd (FP32)",
            "terms": {
              "nd": 8
            }
          },
          "depth": {
            "expr": "O(1)",
            "kind": "const"
          },
          "notes": "Lowest arithmetic intensity in the model (~0.125 ops/byte) — pure memory gather independent across tokens."
        }
      ]
    },
    {
      "id": "residual-linear-projection",
      "symbol": "Lin",
      "name": "Residual & Linear Projection",
      "mechanism": "Affine d×d feature projection and residual skip addition (x + sublayer(x))",
      "origin": "He et al. (2016) skip; Vaswani et al. (2017), §3.1, §3.4 & §3.5 (arXiv:1706.03762)",
      "period": 0,
      "write": 0,
      "read": 0,
      "geometry": "p",
      "equation": "y_t = x_t W + b   |   y_t = x_t + Sublayer(x_t)",
      "plainSummary": "Straight-line mixing of a single token's features (no interaction across tokens), plus adding the input directly back around each sublayer so gradients flow smoothly.",
      "analogy": "Passing a memo straight through unchanged while adding a neat handwritten update beside it.",
      "stateProfile": {
        "scaling": "O(0) cross-token state",
        "detail": "Purely pointwise linear map or skip addition with zero cross-token state."
      },
      "caveat": "Sinusoidal Positional Encoding PE(pos, 2i) = sin(pos / 10000^(2i/d)) (§3.5) is also stateless (P0): it adds a deterministic precomputed position basis vector at each index pos without carrying state between tokens.",
      "isotopes": [
        "Residual skip connection: x + Sublayer(x) (§3.1)",
        "Output logit linear head: h W_vocab (tied with E, §3.4)",
        "Companion stateless position basis: Sinusoidal PE(pos) (Vaswani 2017 §3.5), RoPE (Su et al., 2021) & p-RoPE (partial p=0.25, Gemma 4 global layers)",
        "mHC — Manifold-Constrained Hyper-Connections (DeepSeek-AI, 2025, arXiv:2512.24880; V4 & Single-Pass mHC in V4.1-Flash): multi-stream depth-axis residual constrained to the Birkhoff polytope (doubly stochastic mixing, zero cross-token state)"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024",
        "deepseek-v3-r1",
        "deepseek-v3.2-2025",
        "deepseek-v4-2026",
        "deepseek-v4.1-2026",
        "mamba-1-2023",
        "mamba-2-2024",
        "mamba-3-2026",
        "qwen-1-2.5",
        "qwen-3-2025",
        "qwen-3.5-hybrid",
        "qwen-4-2026",
        "llama-1-2023",
        "llama-2-2023",
        "llama-3-2024",
        "llama-4-2025",
        "muse-2026",
        "gemma-1-2024",
        "gemma-2-2024",
        "gemma-3-2025",
        "gemma-4-2026",
        "rwkv-4-2023",
        "rwkv-5-2024",
        "rwkv-6-2024",
        "rwkv-7-2025",
        "rwkv-8-2026",
        "kimi-k1.5-2025",
        "kimi-k2-2025",
        "kimi-k2.5-2026",
        "kimi-linear-2025",
        "glm-4-2024",
        "glm-4.5-2025",
        "glm-5-2026",
        "nemotron-4-2024",
        "nemotron-h-2025",
        "nemotron-3-nano",
        "nemotron-3-super-ultra",
        "mistral-7b-2023",
        "mixtral-2024",
        "codestral-mamba-2024",
        "magistral-2025",
        "mistral-3-2025",
        "deberta-2020",
        "retnet-2023",
        "longnet-2023",
        "phi-1-2-2023",
        "bitnet-2025",
        "phi-3-2024",
        "yoco-2024",
        "samba-2024",
        "diff-transformer-2024",
        "phi-4-2025",
        "mai-thinking-1-2026",
        "lightning-attn-2-2024",
        "minimax-01-2025",
        "minimax-m1-2025",
        "minimax-m2-series-2026",
        "minimax-m4-2026",
        "jamba-1.0-2024",
        "jamba-1.5-2024",
        "jamba-reasoning-3b-2025",
        "jamba-2-2025",
        "zamba-1-2024",
        "zamba2-2024",
        "zamba2-vl-2026",
        "lstm-1997",
        "gru-2014",
        "xlstm-2024",
        "min-rnn-2024",
        "xlstm-7b-2025",
        "ttt-2024",
        "ttt-video-2025",
        "lact-2025",
        "ttt-e2e-2025",
        "titans-2025",
        "miras-2025",
        "atlas-behrouz-2025",
        "nested-learning-hope-2025",
        "katharopoulos-la-2020",
        "gla-2024",
        "based-2024",
        "hgrn2-2024",
        "deltanet-2024",
        "gsa-2024",
        "nsa-moba-2025",
        "fox-2025",
        "path-attn-2025",
        "log-linear-attn-2025",
        "comba-mesanet-2025",
        "d3pm-2021",
        "diffusion-lm-2022",
        "plaid-2023",
        "sedd-2023",
        "mdlm-2024",
        "llada-2025",
        "bd3-lm-2025",
        "fast-dllm-dkv-2025",
        "mercury-seed-diff-2025",
        "dream-llada2-gemini-2025",
        "granite-3-2024",
        "granite-4-2025",
        "olmo-1-2024",
        "olmoe-2024",
        "molmo-2024",
        "olmo-2-2025",
        "olmo-3-2025",
        "hunyuan-large-2024",
        "hunyuan-turbos-2025",
        "aya-expanse-2024",
        "command-a-2025",
        "grok-1-2024",
        "step-3-2025",
        "step-3.5-flash-2026",
        "ernie-4.5-2025",
        "alphafold2-evoformer-2021",
        "alphafold3-pairformer-2024",
        "memorizing-transformers-2022",
        "hippo-2020",
        "s4-2021",
        "s4d-2022",
        "s5-2022",
        "hyena-2023"
      ],
      "algorithms": [
        {
          "id": "lin-gemm-2017",
          "name": "Lin",
          "fullName": "Single d×d Projection + Skip Add (FP32)",
          "strategy": "Dense matrix multiply for one d×d linear map plus pointwise residual addition.",
          "origin": "Vaswani et al. (2017), §3.1",
          "arithmetic": {
            "expr": "2nd² + nd",
            "terms": {
              "nd2": 2,
              "nd": 1
            }
          },
          "bandwidth": {
            "expr": "12nd + 4d² (FP32)",
            "terms": {
              "nd": 12,
              "d2": 4
            }
          },
          "depth": {
            "expr": "O(1)",
            "kind": "const"
          },
          "notes": "Compute-bound linear building block with O(1) sequence-length depth."
        }
      ]
    },
    {
      "id": "gated-deltanet",
      "symbol": "Gdn",
      "name": "Gated DeltaNet",
      "mechanism": "Gated non-commutative rank-1 delta recurrence (generalized as Gated DeltaProduct for n_h > 1)",
      "origin": "Yang, Kautz & Hatamizadeh (2025), Gated Delta Networks: Improving Mamba2 with Delta Rule, ICLR 2025 (arXiv:2412.06464) — ancestors: DeltaNet (Schlag et al., ICML 2021, arXiv:2102.11174; Yang et al., NeurIPS 2024, arXiv:2406.06484); rank-n_h isotope: DeltaProduct (Siems et al., NeurIPS 2025, arXiv:2502.10297)",
      "period": 1,
      "write": 3,
      "read": 0,
      "geometry": "p",
      "equation": "S_t = S_{t−1} · (α_t (I − β_t k_t k_tᵀ)) + β_t v_t k_tᵀ;   o_t = S_t q_t",
      "plainSummary": "Keeps a fixed-size matrix notepad independent of sequence length. When a new token arrives, it combines rapid global fading (forget gate α_t, like Mamba-2) with a targeted erase-and-rewrite step (delta rule β_t), then reads out with a simple linear dot product.",
      "analogy": "Like updating a whiteboard with both a dimmer dial (fade everything fast when context shifts) and a precision eraser-pen (overwrite one specific key without smearing the rest).",
      "stateProfile": {
        "scaling": "O(d²) per layer / O(1) in n",
        "detail": "Fixed-size matrix state S_t ∈ ℝ^{d_h × d_h} per head (2.1 MB total in FP32 at d=2048, h=8 — constant regardless of sequence length n)."
      },
      "caveat": "Both Gated DeltaNet (n_h=1) and Gated DeltaProduct (n_h>1) occupy the EXACT same P1·W3·R0 cell — Gated DeltaProduct is a higher-rank Householder-product isotope of this family, NOT a new element. Non-commutativity (W3) is necessary, not sufficient, for non-solvable group tracking; β ∈ (0, 2] and n_h > 1 add negative eigenvalues for richer permutation/dihedral tracking. Sits above the Lossless Recall Boundary (P1 < P4).",
      "isotopes": [
        "DeltaNet (Schlag et al., 2021; Yang et al., 2024): α_t = 1, n_h = 1 (un-gated ancestor)",
        "Gated DeltaNet (Yang, Kautz & Hatamizadeh, ICLR 2025): α_t ∈ (0, 1), n_h = 1 (canonical entry)",
        "DeltaProduct (Siems et al., NeurIPS 2025): α_t = 1, n_h > 1 Householder reflections/token",
        "Gated DeltaProduct (Siems et al., NeurIPS 2025): α_t ∈ (0, 1), n_h > 1 Householder reflections/token",
        "RWKV-7 Goose (Peng et al., 2025, arXiv:2503.14456): generalized delta rule with vector-valued decay diag(w_t) + relaxed value replacement (−κ̂_tᵀ (a_t ⊙ κ̂_t))",
        "KDA — Kimi Delta Attention (Moonshot AI, 2025, arXiv:2510.26692): fine-grained per-channel diagonal gating diag(α_t) + DPLR chunkwise WY; Complex KDA (CKDA, 2026) adds 2D rotations",
        "β_t ∈ [0, 1] (contractive / PSD) vs. β_t ∈ [0, 2] (negative eigenvalues / reflections)",
        "TTT-Linear (Sun et al., 2024, arXiv:2407.04620): f(k)=Wk with L2 loss → exact Delta Rule gradient 2(Wk−v)kᵀ",
        "Titans-Linear / Momentum (arXiv:2501.00663): linear memory + surprise momentum (S_t, M_t) stays affine in W3",
        "Comba & MesaNet (2025, arXiv:2506.02475 / 2506.05233): SPLR closed-loop feedback & CG locally-optimal RLS"
      ],
      "molecules": [
        "qwen-3.5-hybrid",
        "qwen-4-2026",
        "rwkv-7-2025",
        "rwkv-8-2026",
        "kimi-linear-2025",
        "ttt-2024",
        "titans-2025",
        "miras-2025",
        "atlas-behrouz-2025",
        "nested-learning-hope-2025",
        "deltanet-2024",
        "comba-mesanet-2025"
      ],
      "algorithms": [
        {
          "id": "gdn-seq-2025",
          "name": "Gdn · Seq",
          "fullName": "Gated DeltaNet · Naive Sequential Recurrence (n_h=1, h=8, FP32)",
          "strategy": "Applies the single gated rank-1 delta update token-by-token, reloading and writing back the dense d_h × d_h state matrix from HBM every step.",
          "origin": "Yang, Kautz & Hatamizadeh (2025), arXiv:2412.06464 §2",
          "arithmetic": {
            "expr": "8.5nd² (n_h=1, h=8)",
            "terms": {
              "nd2": 8.5
            }
          },
          "bandwidth": {
            "expr": "nd² + 32nd (FP32 state reload)",
            "terms": {
              "nd2": 1,
              "nd": 32
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Linear O(n) arithmetic and constant state size, yet naive per-token state reload burns 69.8 GB at (n=16k, d=2048) and runs sequentially in n steps."
        },
        {
          "id": "gdn-chunk-wy-2025",
          "name": "Gdn · WY",
          "fullName": "Gated DeltaNet · Chunkwise Parallel WY (C=64, n_h=1, h=8, FP32)",
          "strategy": "Uses an extended WY matrix representation over chunks of C = 64 tokens so intra-chunk gated delta updates run as Tensor-Core GEMMs while state moves only across chunk boundaries.",
          "origin": "Yang, Kautz & Hatamizadeh (2025), arXiv:2412.06464 §3.2",
          "arithmetic": {
            "expr": "8.5nd² + 384nd (C=64)",
            "terms": {
              "nd2": 8.5,
              "nd": 384
            }
          },
          "bandwidth": {
            "expr": "0.015625nd² + 32nd (C=64, FP32)",
            "terms": {
              "nd2": 0.015625,
              "nd": 32
            }
          },
          "depth": {
            "expr": "O(n/C)",
            "kind": "n_over_c",
            "chunk": 64
          },
          "notes": "Same Gdn primitive, ~32× less data movement (2.15 GB vs 69.8 GB at n=16k) and 64× shorter depth (256 sequential chunks; full O(log n) scan also possible via affine monoid composition)."
        },
        {
          "id": "gdp-chunk-wy-2025",
          "name": "Gdp · WY (nₕ=2)",
          "fullName": "Gated DeltaProduct Isotope · Chunkwise WY (C=64, n_h=2, h=8, FP32)",
          "strategy": "Higher-rank isotope (Siems et al., NeurIPS 2025): packs n_h = 2 generalized Householder reflections per token into the same chunkwise WY framework.",
          "origin": "Siems et al. (2025), arXiv:2502.10297 §3.2",
          "arithmetic": {
            "expr": "13nd² + 768nd (C=64, n_h=2)",
            "terms": {
              "nd2": 13,
              "nd": 768
            }
          },
          "bandwidth": {
            "expr": "0.03125nd² + 32nd (C=64, n_h=2, FP32)",
            "terms": {
              "nd2": 0.03125,
              "nd": 32
            }
          },
          "depth": {
            "expr": "O(n/C)",
            "kind": "n_over_c",
            "chunk": 64
          },
          "notes": "Isotope sharing P1·W3·R0: ~1.54× more math and ~1.50× more data movement than Gdn·WY (n_h=1) in exchange for richer diagonal-plus-rank-2 state-tracking expressivity."
        }
      ]
    },
    {
      "id": "selective-state-space-s6",
      "symbol": "S6",
      "name": "Selective State Space",
      "mechanism": "Input-gated commutative linear recurrence (Mamba-1 S6, Mamba-2 SSD, Mamba-3 complex-RoPE/MIMO)",
      "origin": "Gu & Dao (Dec 1, 2023, COLM 2024), Mamba (arXiv:2312.00752); Yang et al. (Dec 11, 2023, ICML 2024), GLA (arXiv:2312.06635); Dao & Gu (ICML 2024), Mamba-2 / SSD (arXiv:2405.21060); Lahoti et al. (2026), Mamba-3 (arXiv:2603.15569)",
      "period": 1,
      "write": 2,
      "read": 0,
      "geometry": "s",
      "equation": "h_t = Ā(x_t) h_{t−1} + B̄(x_t) x_t;   y_t = C(x_t) h_t   (Ā commutative: diagonal, scalar·I, or block 2×2 SO(2))",
      "plainSummary": "Keeps a fixed-size notepad where each incoming token dials how much of every memory slot to keep or fade — using rules whose order commutes, so long sequences can be computed in parallel without losing speed.",
      "analogy": "A bank of dimmer switches: each word turns down irrelevant channels immediately and lets important facts glow forward, yet applying fades in any order gives the same total dimming.",
      "stateProfile": {
        "scaling": "O(N · d) / O(1) in n",
        "detail": "Constant state size independent of sequence length n: ~262 KB FP32 in Mamba-1 (N=16) and ~1.05 MB FP32 in Mamba-2/3 (N=128) at d=2048."
      },
      "caveat": "All three Mamba generations and GLA (posted 10 days after Mamba-1) stay in W2 (commutative affine LTV): Mamba-1/GLA are diagonal, Mamba-2 narrows Ā to scalar·I (SSD), and Mamba-3 introduces complex-valued 2×2 rotations implemented via data-dependent RoPE on B, C. Because 2×2 planar rotations commute, Mamba-3 solves parity and cyclic tracking RIGHT inside W2 — before Gated DeltaNet crosses into non-commutative W3! Above the Lossless Recall Boundary (P1 < P4).",
      "isotopes": [
        "Mamba-1 S6 (Gu & Dao, 2023/COLM 2024, arXiv:2312.00752): real diagonal Ā_t, N=16, ZOH discretization",
        "Mamba-2 SSD (Dao & Gu, ICML 2024, arXiv:2405.21060): scalar-times-identity Ā_t = a_t I, multi-head N=64–128 (Structured State Space Duality)",
        "Mamba-3 (Lahoti et al., 2026, arXiv:2603.15569): exponential-trapezoidal rule (2nd-order) + complex/SO(2) data-dependent RoPE + MIMO rank-r formulation",
        "RWKV-6 Finch (Peng et al., 2024, arXiv:2404.05892): matrix-valued state with data-dependent LoRA decay w_t = exp(−exp(LoRA(x_t)))",
        "minLSTM / minGRU (Feng et al., 2024, arXiv:2410.01201): classic LSTM/GRU stripped of h_{t−1} gate deps & tanh — collapses W4 → P1·W2·R0",
        "GLA (Yang et al., 2024, arXiv:2312.06635): data-dependent diagonal decay launching FLA chunkwise kernels",
        "HGRN2 (Qin et al., 2024, arXiv:2404.07904): outer-product state expansion on hierarchically gated linear RNN"
      ],
      "molecules": [
        "mamba-1-2023",
        "mamba-2-2024",
        "mamba-3-2026",
        "rwkv-6-2024",
        "nemotron-h-2025",
        "nemotron-3-nano",
        "nemotron-3-super-ultra",
        "codestral-mamba-2024",
        "samba-2024",
        "jamba-1.0-2024",
        "jamba-1.5-2024",
        "jamba-reasoning-3b-2025",
        "jamba-2-2025",
        "zamba-1-2024",
        "zamba2-2024",
        "zamba2-vl-2026",
        "min-rnn-2024",
        "gla-2024",
        "hgrn2-2024",
        "granite-4-2025",
        "hunyuan-turbos-2025"
      ],
      "algorithms": [
        {
          "id": "mamba1-scan-2023",
          "name": "M1 · Scan",
          "fullName": "Mamba-1 S6 · SRAM-Fused Parallel Associative Scan (N=16, FP32)",
          "strategy": "Recomputes discretization in fast on-chip SRAM and executes a Blelloch parallel prefix scan so the expanded (n, d, N) state never hits HBM.",
          "origin": "Gu & Dao (2023), arXiv:2312.00752 §3.3.2",
          "arithmetic": {
            "expr": "8nd² + 64nd (N=16)",
            "terms": {
              "nd2": 8,
              "nd": 64
            }
          },
          "bandwidth": {
            "expr": "16nd + 128d (FP32, fused)",
            "terms": {
              "nd": 16,
              "d": 128
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Lowest bandwidth of the three Mamba allotropes (537 MB at 16k) and true O(log n) scan depth (14 steps), though scan ops under-utilize Tensor Cores compared to SSD."
        },
        {
          "id": "mamba2-ssd-2024",
          "name": "M2 · SSD",
          "fullName": "Mamba-2 SSD · Chunkwise Tensor-Core Duality (N=128, C=64, FP32)",
          "strategy": "Exploits scalar·I duality to partition the sequence into chunks of C=64, running intra-chunk semiseparable matmuls on Tensor Cores and passing state across chunks.",
          "origin": "Dao & Gu (2024), ICML 2024 (arXiv:2405.21060 §6)",
          "arithmetic": {
            "expr": "8nd² + 512nd (N=128, C=64)",
            "terms": {
              "nd2": 8,
              "nd": 512
            }
          },
          "bandwidth": {
            "expr": "32nd (FP32, chunked state)",
            "terms": {
              "nd": 32
            }
          },
          "depth": {
            "expr": "O(n/C)",
            "kind": "n_over_c",
            "chunk": 64
          },
          "notes": "Supports 8× larger state (N=128) than Mamba-1 and runs 2–8× faster wall-clock on GPU Tensor Cores (Level 3 realization) despite ~2× higher HBM traffic than M1's fused scan."
        },
        {
          "id": "mamba3-mimo-2026",
          "name": "M3 · MIMO",
          "fullName": "Mamba-3 · Trapezoidal + Complex-RoPE + MIMO (r=4, N=128, C=64, FP32)",
          "strategy": "Applies 2nd-order exponential-trapezoidal discretization, complex 2×2 rotations via data-dependent RoPE (no custom complex kernels), and MIMO rank-4 structure to raise arithmetic intensity at fixed state traffic.",
          "origin": "Lahoti et al. (2026), arXiv:2603.15569 §3",
          "arithmetic": {
            "expr": "8nd² + 1024nd (MIMO r=4)",
            "terms": {
              "nd2": 8,
              "nd": 1024
            }
          },
          "bandwidth": {
            "expr": "32nd (FP32, same state I/O)",
            "terms": {
              "nd": 32
            }
          },
          "depth": {
            "expr": "O(n/C)",
            "kind": "n_over_c",
            "chunk": 64
          },
          "notes": "Inference-first upgrade: boosts arithmetic intensity and state-tracking accuracy (100% parity via complex/SO(2) rotations) with virtually zero extra HBM state traffic vs Mamba-2."
        }
      ]
    },
    {
      "id": "causal-depthwise-conv1d",
      "symbol": "Conv",
      "name": "Causal Depthwise Conv1d",
      "mechanism": "Short fixed-window FIFO shift buffer with linear FIR readout (d_conv = 4)",
      "origin": "Gu & Dao (2023), Mamba (arXiv:2312.00752 §3.4); retained in Mamba-2 & Mamba-3",
      "period": 1,
      "write": 0,
      "read": 0,
      "geometry": "s",
      "equation": "s_t = (x_{t−k+1}, …, x_t);   y_t = ∑_{j=0}^{k−1} w_j ⊙ x_{t−j}   (k = 4)",
      "plainSummary": "Keeps a tiny fixed-length sliding window of the last 3 tokens without blending them, then takes a simple weighted sum with the current token to capture local word patterns.",
      "analogy": "Looking through a tiny 4-word peephole that slides forward one word at a time — forgetting older words completely without summarizing them.",
      "stateProfile": {
        "scaling": "O(k · d) / O(1) in n",
        "detail": "Constant sliding window of k − 1 = 3 prior token vectors (24 KB FP32 at d=2048) with zero mixing inside the buffer (W0)."
      },
      "caveat": "Unlike S6 (W2) and Gdn (W3), the stored state itself is never mixed — tokens simply shift through a FIFO queue (W0) and are blended linearly on readout (R0). Paired with pointwise SiLU inside Mamba blocks.",
      "isotopes": [
        "Mamba-1 / Mamba-2 / Mamba-3 short local Conv1d (d_conv = 4, depthwise per channel)",
        "RWKV Token Shift (k = 2): lerp(x_{t−1}, x_t; μ) / ddlerp — 2-tap FIFO shift with zero buffer mixing (RWKV-4 through RWKV-8)",
        "Longer fixed-kernel causal FIR / depthwise conv (still P1·W0·R0 for constant k)"
      ],
      "molecules": [
        "mamba-1-2023",
        "mamba-2-2024",
        "mamba-3-2026",
        "qwen-3.5-hybrid",
        "qwen-4-2026",
        "rwkv-4-2023",
        "rwkv-5-2024",
        "rwkv-6-2024",
        "rwkv-7-2025",
        "rwkv-8-2026",
        "nemotron-h-2025",
        "nemotron-3-nano",
        "nemotron-3-super-ultra",
        "codestral-mamba-2024",
        "samba-2024",
        "jamba-1.0-2024",
        "jamba-1.5-2024",
        "jamba-reasoning-3b-2025",
        "jamba-2-2025",
        "zamba-1-2024",
        "zamba2-2024",
        "zamba2-vl-2026",
        "xlstm-2024",
        "ttt-2024",
        "titans-2025",
        "deltanet-2024",
        "comba-mesanet-2025",
        "granite-4-2025",
        "hunyuan-turbos-2025"
      ],
      "algorithms": [
        {
          "id": "conv1d-k4-2023",
          "name": "Conv (k=4)",
          "fullName": "Causal Depthwise Conv1d (k=4, FP32)",
          "strategy": "Fully parallel 4-tap depthwise FIR convolution over the sequence (no sequential dependency across tokens).",
          "origin": "Gu & Dao (2023), arXiv:2312.00752 §3.4",
          "arithmetic": {
            "expr": "8nd (k=4)",
            "terms": {
              "nd": 8
            }
          },
          "bandwidth": {
            "expr": "8nd + 16d (FP32)",
            "terms": {
              "nd": 8,
              "d": 16
            }
          },
          "depth": {
            "expr": "O(1)",
            "kind": "const"
          },
          "notes": "Tiny memory-bound local token mixer (~1 op/byte in FP32, 268 MB at 16k) with O(1) sequence depth."
        }
      ]
    },
    {
      "id": "deepseek-sparse-attention",
      "symbol": "Dsa",
      "name": "Dynamic Sparse Attention",
      "mechanism": "Top-K sparse retrieval over a linear KV cache via a learned Lightning Indexer (DSA, CSA/HCA, CSA2)",
      "origin": "DeepSeek-AI (2025), DeepSeek-V3.2 (arXiv:2512.02556); evolved in DeepSeek-V4 (arXiv:2606.19348) & DeepSeek-V4.1-Flash (arXiv:2609.19969)",
      "period": 4,
      "write": 0,
      "read": 2,
      "geometry": "f",
      "equation": "I_{t,s} = Indexer(h_t, h_s);   S_t = TopK_k(I_{t, 1..t});   y_t = Attn(q_t, K[S_t], V[S_t])",
      "plainSummary": "Still stores the full sequence history, but instead of reading every single past word carefully, a tiny fast scout (the Lightning Indexer) scores all past tokens and hands only the top-k most relevant entries (e.g., k = 2048) to full attention.",
      "analogy": "Using a fast table-of-contents skimmer to pick the top 2,000 relevant lines out of a 1,000,000-line book before reading them carefully.",
      "stateProfile": {
        "scaling": "O(n) persistent KV cache (compressed)",
        "detail": "Retains linear O(n) context history (P4), compressed aggressively in DeepSeek-V4.1-Flash (CSA2 cross-layer reuse + FP4 KV caching) down to 890 bytes/token globally."
      },
      "caveat": "Unlike dense Sda (R1: smooth weights over all n keys), DSA introduces a hard discrete Top-K selection stage (R2). At 1M context, selecting k=2048 slashes attention core compute by ~500× while preserving long-range retrieval.",
      "isotopes": [
        "DSA — DeepSeek-V3.2 (arXiv:2512.02556): Lightning Indexer + Top-K (k=2048) over MLA cache (128k ctx)",
        "CSA & HCA — DeepSeek-V4 (arXiv:2606.19348): Compressed Sparse Attention + Heavily Compressed Attention hybrid (1M ctx)",
        "CSA2 — DeepSeek-V4.1-Flash (arXiv:2609.19969): cross-layer KV reuse (Full/Reindex/Reuse) + FP4 KV cache (890 B/tok global) + SWA Bounded Replay",
        "QSA — Qwen Sparse Attention (Qwen4, 2026): groups history into 4-token chunks, scores via lightweight indexer, selects top-512 chunks (2,048 tokens) every 4th layer",
        "MiniMax-M4 MSA2 (arXiv:2612.11484): 4-to-1 pooled indexer selecting 128×16-token blocks over shared-KV MQA + MFlashKV SSD offload",
        "NSA & MoBA (2025, arXiv:2502.11089 / 2502.13189): trainable hierarchical & block-routed sparse attention"
      ],
      "molecules": [
        "deepseek-v3.2-2025",
        "deepseek-v4-2026",
        "deepseek-v4.1-2026",
        "qwen-4-2026",
        "glm-5-2026",
        "minimax-m4-2026",
        "nsa-moba-2025"
      ],
      "algorithms": [
        {
          "id": "dsa-v32-decode-2025",
          "name": "DSA · V3.2",
          "fullName": "DeepSeek-V3.2 DSA Decode (k=2048, MLA latent, FP32)",
          "strategy": "Lightning Indexer scans cached tokens, selects Top-K (k=2048), and runs absorbed MLA attention strictly on those k entries.",
          "origin": "DeepSeek-AI (2025), arXiv:2512.02556",
          "arithmetic": {
            "expr": "8nd² + 4096nd + 64n² (k=2048)",
            "terms": {
              "nd2": 8,
              "nd": 4096,
              "n2": 64
            }
          },
          "bandwidth": {
            "expr": "4718592n + 16nd (FP32, k=2048, 576 floats/tok)",
            "terms": {
              "nd": 16,
              "n": 4718592
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Cuts decode traffic vs full MLA dramatically at long contexts (1M tokens: ~4.7 TB vs >1 PB for absorbed dense MLA at FP32) and drops attention core math from O(n²) to O(n·k)."
        },
        {
          "id": "csa2-v41-fp4-2026",
          "name": "CSA2 · FP4",
          "fullName": "DeepSeek-V4.1-Flash CSA2 Decode (k=2048, FP4 890 B/tok global)",
          "strategy": "Cross-layer KV cache reuse (Full/Reindex/Reuse) + FP4 main KV quantization (890 bytes/token global HBM footprint — Level 3 precision + Level 2 sparsity).",
          "origin": "DeepSeek-AI (2026), arXiv:2609.19969",
          "arithmetic": {
            "expr": "8nd² + 4096nd + 64n² (k=2048)",
            "terms": {
              "nd2": 8,
              "nd": 4096,
              "n2": 64
            }
          },
          "bandwidth": {
            "expr": "1822720n + 4nd (FP4 global, 890 B×k, 1/4 V4-Flash)",
            "terms": {
              "n": 1822720,
              "nd": 4
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "At 1M tokens, reduces fetched KV traffic to ~1.8 TB (vs ~9 PB MHA FP32 — ~5,000× lower!) by combining discrete sparsity (CSA2) with FP4 KV caching."
        }
      ]
    },
    {
      "id": "engram-ngram-lookup",
      "symbol": "Eng",
      "name": "Engram N-gram Lookup",
      "mechanism": "O(1) deterministic multi-gram hash table gather from off-chip conditional memory",
      "origin": "DeepSeek-AI (2026), Conditional Memory via Scalable Lookup (arXiv:2601.07372); DeepSeek-V4.1-Flash (196B sparse, arXiv:2609.19969)",
      "period": 1,
      "write": 0,
      "read": 2,
      "geometry": "f",
      "equation": "h = hash(x_{t−m+1}, …, x_t);   e_t = T[h];   y_t = x_t + Gate(x_t, e_t) ⊙ e_t",
      "plainSummary": "Keeps only a tiny fixed window of the last few token IDs, hashes them directly to an address in a massive learned memory table (hosted in DRAM/NVMe), and blends the fetched fact straight into the model.",
      "analogy": "Keeping a pocket index of the last 3 words so you can jump straight to the exact shelf in a giant library in one step — zero searching.",
      "stateProfile": {
        "scaling": "O(m) token-ID window / O(1) in n",
        "detail": "Growing cross-token sequence state is O(1) (tiny fixed n-gram ID window). The 196B-parameter table in V4.1-Flash is static learned memory prefetched deterministically from host DRAM/NVMe."
      },
      "caveat": "Unlike Conv (P1·W0·R0, linear FIR dot product) and Emb (P0·W0·R2, single-token lookup), Engram tracks a tiny fixed n-gram ID buffer (P1·W0) and performs a discrete hash lookup (R2).",
      "isotopes": [
        "Engram 27B scaling-law study (arXiv:2601.07372): U-shaped optimal MoE vs. static memory allocation",
        "DeepSeek-V4.1-Flash (arXiv:2609.19969): 196B sparse Engram conditional memory parameters",
        "PLE — Per-Layer N-gram Embedding (Qwen4, 2026): offloadable memory-mapped n-gram lookup tables per layer (~20.5B auxiliary params in Qwen4-35B-A3B)"
      ],
      "molecules": [
        "deepseek-v4.1-2026",
        "qwen-4-2026"
      ],
      "algorithms": [
        {
          "id": "engram-prefetch-2026",
          "name": "Engram",
          "fullName": "Deterministic O(1) N-gram Hash Lookup + Prefetch",
          "strategy": "Because token hashes are deterministic, host-DRAM/NVMe rows are prefetched ahead of the layer and gated directly into the residual stream.",
          "origin": "DeepSeek-AI (2026), arXiv:2601.07372 §3",
          "arithmetic": {
            "expr": "4nd (hash + gate)",
            "terms": {
              "nd": 4
            }
          },
          "bandwidth": {
            "expr": "8nd (FP32 row gather)",
            "terms": {
              "nd": 8
            }
          },
          "depth": {
            "expr": "O(1)",
            "kind": "const"
          },
          "notes": "Near-zero FLOPs and O(1) sequence depth — offloads static factual recall out of early Transformer/MoE layers."
        }
      ]
    },
    {
      "id": "sliding-window-attention",
      "symbol": "Swa",
      "name": "Sliding Window Attention",
      "mechanism": "Fixed-window local KV ring buffer with softmax-normalized attention readout",
      "origin": "Beltagy, Peters & Cohan (2020), Longformer (arXiv:2004.05150); local window also in Child et al. (2019), Sparse Transformer — deployed in 3:1 hybrid in Meta Muse Glimmer 1.5 (2026)",
      "period": 1,
      "write": 0,
      "read": 1,
      "geometry": "f",
      "equation": "s_t = (k, v)_{t−w+1..t};   y_t = softmax(q_t K_{t−w+1..t}ᵀ / √d_k) V_{t−w+1..t}",
      "plainSummary": "Stores only the last w tokens in a fixed-size ring buffer without blending them (dropping older tokens as new ones arrive), then applies standard smooth softmax attention inside that window.",
      "analogy": "Keeping only the last few pages on your desk and spotlighting the most relevant lines on those pages — older pages drop off the edge unless a separate global layer keeps them.",
      "stateProfile": {
        "scaling": "O(w · d) / O(1) in n",
        "detail": "Constant KV ring buffer of fixed window w (e.g., w = 2048 in Muse Glimmer 1.5; independent of sequence length n once n ≥ w)."
      },
      "caveat": "Completes the P1·W0 triad: Conv (R0 linear FIR) · Swa (R1 softmax local window) · Eng (R2 discrete hash lookup). Sits above the Lossless Recall Boundary (P1 < P4), so modern models like Muse interleave 3× Swa with 1× global Sda.",
      "isotopes": [
        "Longformer local & dilated sliding window (Beltagy et al., 2020, arXiv:2004.05150)",
        "Gemma 2 (1:1 local:global), Gemma 3 (5:1 local:global), Gemma 4 (4:1 E2B / 5:1 larger) & Muse Glimmer 1.5 (3:1, w=2048)",
        "Mistral SWA (w = 4096) & SWA Bounded Replay (DeepSeek-V4.1-Flash deployment optimization)"
      ],
      "molecules": [
        "muse-2026",
        "gemma-2-2024",
        "gemma-3-2025",
        "gemma-4-2026",
        "mistral-7b-2023",
        "mixtral-2024",
        "yoco-2024",
        "samba-2024",
        "lact-2025",
        "ttt-e2e-2025",
        "titans-2025",
        "miras-2025",
        "atlas-behrouz-2025",
        "nested-learning-hope-2025",
        "based-2024",
        "command-a-2025",
        "step-3.5-flash-2026",
        "memorizing-transformers-2022"
      ],
      "algorithms": [
        {
          "id": "swa-decode-2020",
          "name": "SWA · Dec (w=2k)",
          "fullName": "Sliding Window Attention Decode (w=2048, GQA 8:1, FP32)",
          "strategy": "Streams only the fixed w = 2048-token KV ring buffer at every autoregressive decode step — constant per-token work and traffic once n ≥ w.",
          "origin": "Beltagy et al. (2020), arXiv:2004.05150; Muse Glimmer 1.5 (2026)",
          "arithmetic": {
            "expr": "8nd² + 8192nd (w=2048, 4nwd)",
            "terms": {
              "nd2": 8,
              "nd": 8192
            }
          },
          "bandwidth": {
            "expr": "2048nd + 16nd (FP32, w=2048, GQA 8:1: 4·2·w/8 = 2048)",
            "terms": {
              "nd": 2064
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Linear O(n) total decode traffic (68.7 GB at 16k, 4.3 TB at 1M vs 9 PB dense MHA). Note: Muse Glimmer 1.5 uses an even leaner 16:1 GQA ratio (32 Q : 2 KV heads)."
        }
      ]
    },
    {
      "id": "rwkv-4-wkv",
      "symbol": "Wkv4",
      "name": "LTI Normalized Memory (LinAttn / RWKV-4)",
      "mechanism": "Time-invariant exponential decay vector state with ratio-normalized readout",
      "origin": "Katharopoulos et al. (2020), Linear Attention (ICML 2020, arXiv:2006.16236, prior P1·W1·R1); Peng et al. (2023, EMNLP 2023), RWKV-4 (arXiv:2305.13048)",
      "period": 1,
      "write": 1,
      "read": 1,
      "geometry": "s",
      "equation": "a_t = e^{−w} a_{t−1} + e^{k_t} v_t;   b_t = e^{−w} b_{t−1} + e^{k_t};   wkv_t = a_t / b_t",
      "plainSummary": "Keeps a fixed-size pair of running totals (numerator and denominator) that fade by the exact same learned percentage every step, then divides them so readout weights behave like smooth percentages.",
      "analogy": "A metronome-paced echo chamber that keeps both a running weighted sum and total weight, dividing them at each beat to take a faded moving average.",
      "stateProfile": {
        "scaling": "O(d) / O(1) in n",
        "detail": "Constant vector state (numerator a_t, denominator b_t): 16 KB FP32 per layer at d=2048."
      },
      "caveat": "Time-invariant normalized recurrence (W1·R1). Note width-d difference: Linear Attention (2020, arXiv:2006.16236, prior occupant) uses O(d²) matrix state, whereas RWKV-4 (2023, arXiv:2305.13048) uses O(d) vector state. Both stay O(1) in n (P1).",
      "isotopes": [
        "RWKV-4 WKV with current-token bonus u (EMNLP 2023, arXiv:2305.13048)",
        "Classic exponential moving average (EMA) / linear attention with fixed decay",
        "Linear Attention (Katharopoulos et al., 2020, arXiv:2006.16236): undecayed kernel features + running denominator normalizer",
        "BASED Taylor branch (Arora et al., 2024, arXiv:2402.18668): 2nd-order Taylor exp approximation + local Swa"
      ],
      "molecules": [
        "rwkv-4-2023",
        "katharopoulos-la-2020",
        "based-2024"
      ],
      "algorithms": [
        {
          "id": "rwkv4-wkv-2023",
          "name": "RWKV-4",
          "fullName": "RWKV-4 WKV Vector Recurrence (LTI, FP32)",
          "strategy": "Fixed-decay LTI exponential accumulator fused into a linear-time CUDA kernel (or O(log n) associative prefix scan).",
          "origin": "Peng et al. (2023), arXiv:2305.13048 §3",
          "arithmetic": {
            "expr": "8nd² + 12nd",
            "terms": {
              "nd2": 8,
              "nd": 12
            }
          },
          "bandwidth": {
            "expr": "16nd + 16d (FP32)",
            "terms": {
              "nd": 16,
              "d": 16
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "First non-Transformer LLM scaled to 14B params matching Transformers with tiny O(d) vector state."
        }
      ]
    },
    {
      "id": "rwkv-5-eagle-wkv",
      "symbol": "Wkv5",
      "name": "LTI Linear SSM / Retention (S4 / RetNet / WKV5)",
      "mechanism": "Time-invariant exponential decay over multi-head matrix-valued state with linear readout",
      "origin": "Gu et al. (2020), HiPPO (arXiv:2008.07669) → S4 (arXiv:2111.00396) → S4D (arXiv:2206.11893) → S5 (arXiv:2208.04933) → Hyena (arXiv:2302.10866) → RetNet (arXiv:2307.08621) → Lightning Attn-2 (arXiv:2401.04658) → RWKV-5 Eagle (arXiv:2404.05892)",
      "period": 1,
      "write": 1,
      "read": 0,
      "geometry": "p",
      "equation": "S_t = diag(e^{−w}) S_{t−1} + k_t v_tᵀ;   y_t = r_tᵀ (S_t + diag(u) k_t v_tᵀ)",
      "plainSummary": "Upgrades RWKV-4 from a flat vector to a grid (matrix) per head while keeping the fade rate fixed per channel — and drops the denominator division so readout is purely linear.",
      "analogy": "Replacing a single tally strip with a multi-head filing grid that fades at a steady rhythm, read out directly with a single flashlight sweep.",
      "stateProfile": {
        "scaling": "O(d²) / O(1) in n",
        "detail": "Multi-head matrix state S_t ∈ ℝ^{d_h × d_h} per head (2.1 MB FP32 at d=2048, h=8 — constant in n)."
      },
      "caveat": "Time-invariant linear state-space / retention family (W1·R0, P1: O(1) in n). Chronologically: HiPPO-LegS (2020; time-varying ODE until fixed-Δ discretization) → S4/S4D/S5 (2021–22) → Hyena (2023; fixed filter, O(n) FFT activation history) → RetNet (Jul 2023) → Lightning Attn-2 (Jan 2024) → RWKV-5 Eagle (Apr 2024). Making A/B/C input-dependent crosses into S6 (P1·W2·R0).",
      "isotopes": [
        "HiPPO (Gu et al., NeurIPS 2020, arXiv:2008.07669): orthogonal polynomial projection ODE defining optimal fixed state matrix A",
        "S4D (Gu et al., NeurIPS 2022, arXiv:2206.11893): purely diagonal complex SSM with HiPPO-approximating initializations (LegS/Inv/Lin)",
        "S5 (Smith et al., ICLR 2023, arXiv:2208.04933): unified MIMO diagonal SSM replacing FFT with O(log n) parallel prefix scan",
        "Hyena (Poli et al., ICML 2023, arXiv:2302.10866): implicitly parameterized global FFT convolutions interleaved with data-controlled gating",
        "RetNet Multi-Scale Retention (July 2023, arXiv:2307.08621): prior P1·W1·R0 occupant — S_n = γ S_{n−1} + K_nᵀ V_n, y_n = Q_n S_n (parallel / recurrent / chunkwise duality)",
        "RWKV-5 Eagle (arXiv:2404.05892): matrix-valued state + fixed learned decay + SiLU receptance gate",
        "Lightning Attention-2 (arXiv:2401.04658): block-tiled intra+inter-block fixed-decay linear attention (no cumsum)"
      ],
      "molecules": [
        "rwkv-5-2024",
        "retnet-2023",
        "yoco-2024",
        "lightning-attn-2-2024",
        "minimax-01-2025",
        "minimax-m1-2025",
        "hippo-2020",
        "s4-2021",
        "s4d-2022",
        "s5-2022",
        "hyena-2023"
      ],
      "algorithms": [
        {
          "id": "rwkv5-eagle-2024",
          "name": "RWKV-5",
          "fullName": "RWKV-5 Eagle Matrix WKV (Chunked LTI, C=64, FP32)",
          "strategy": "Multi-head matrix state update with fixed learned decay, chunked across C=64 tokens for Tensor-Core throughput.",
          "origin": "Peng et al. (2024), arXiv:2404.05892 §2",
          "arithmetic": {
            "expr": "8.5nd² + 256nd",
            "terms": {
              "nd2": 8.5,
              "nd": 256
            }
          },
          "bandwidth": {
            "expr": "0.015625nd² + 24nd (C=64, FP32)",
            "terms": {
              "nd2": 0.015625,
              "nd": 24
            }
          },
          "depth": {
            "expr": "O(n/C)",
            "kind": "n_over_c",
            "chunk": 64
          },
          "notes": "Matrix state boosts capacity sharply over RWKV-4 while keeping fixed W1 decay (before Finch adds LoRA dynamic decay in W2)."
        },
        {
          "id": "s4-fft-conv-2021",
          "name": "S4 · FFT",
          "fullName": "S4 / Hyena · Long Global FFT Convolution (O(n log n · d), FP32)",
          "strategy": "Converts the time-invariant linear SSM (or Hyena implicit filter) into a length-n global causal convolution evaluated via 2× FFT/IFFT in O(n log n) time.",
          "origin": "Gu et al. (2021), S4, arXiv:2111.00396 §3; Poli et al. (2023), Hyena, arXiv:2302.10866",
          "arithmetic": {
            "expr": "10 n log₂(n) · d + 2nd²",
            "terms": {
              "nlognd": 10,
              "nd2": 2
            }
          },
          "bandwidth": {
            "expr": "16nd + 128d (FP32, FFT butterfly fused)",
            "terms": {
              "nd": 16,
              "d": 128
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Classic W1 Level 2 execution strategy: exact equivalence between LTI recurrence and global FFT convolution yields O(log n) depth!"
        },
        {
          "id": "s5-mimo-scan-2022",
          "name": "S5 · Scan",
          "fullName": "S5 · Unified MIMO Diagonal Parallel Prefix Scan (FP32)",
          "strategy": "Applies a single associative parallel prefix scan over a unified MIMO diagonal complex state — eliminating FFT padding and directly inspiring Mamba-1.",
          "origin": "Smith, Warrington & Linderman (2022), S5, arXiv:2208.04933 §3",
          "arithmetic": {
            "expr": "2nd² + 64nd (MIMO diagonal scan)",
            "terms": {
              "nd2": 2,
              "nd": 64
            }
          },
          "bandwidth": {
            "expr": "16nd + 128d (FP32)",
            "terms": {
              "nd": 16,
              "d": 128
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Direct predecessor to Mamba-1 (M1 · Scan) — swaps S4 FFT for an associative scan inside W1 before Mamba adds input selectivity (W2)."
        }
      ]
    },
    {
      "id": "rwkv-8-rosa",
      "symbol": "Rosa",
      "name": "ROSA Suffix Automaton",
      "mechanism": "Parameter-free online Suffix Automaton (SAM) exact longest-suffix matching",
      "origin": "Bo Peng (2025), RWKV-8 Heron / ROSA; ROSA-Tuning (arXiv:2602.02499, Feb 2026)",
      "period": 4,
      "write": 4,
      "read": 2,
      "geometry": "f",
      "equation": "SAM_t = Extend(SAM_{t−1}, x_t);   j* = argmax_j |lcs(x_{1..j}, x_{1..t})|;   y_t = x_{j*+1}",
      "plainSummary": "Builds a compact exact-matching dictionary graph (a suffix automaton) on the fly as tokens arrive, then instantly looks up the longest previous match and returns the exact token that followed it — with zero dot products or softmax.",
      "analogy": "Keeping a live, perfectly cross-indexed autocomplete map of every phrase you've ever heard so you can immediately recall what came after the longest matching snippet.",
      "stateProfile": {
        "scaling": "O(n) graph (≤ 2n−1 states)",
        "detail": "Classical suffix automaton stores at most 2n−1 nodes and 3n−4 edges (~10–40 bytes/token — strictly linear P4, meeting the Lossless Recall Boundary)."
      },
      "caveat": "First W4 cell on the atlas! Online SAM extension (state cloning, suffix-link rewiring) is a state-dependent graph mutation that breaks exact affine parallel-scan associativity (sequential-only W4). Runs asynchronously on CPU alongside GPU neural layers.",
      "isotopes": [
        "RWKV-8 ROSA (Bo Peng, 2025): neurosymbolic internal discrete vocabulary / exact lossless retrieval",
        "ROSA-Tuning (arXiv:2602.02499, Feb 2026): binary discretization + counterfactual gradients attaching CPU ROSA to windowed LLMs"
      ],
      "molecules": [
        "rwkv-8-2026"
      ],
      "algorithms": [
        {
          "id": "rosa-sam-2025",
          "name": "ROSA · SAM",
          "fullName": "Online Suffix Automaton Exact Retrieval (CPU, amortized O(n))",
          "strategy": "Amortized O(1) integer state-graph extension and suffix-link lookup per token on host CPU — zero floating-point attention, zero KV matrix.",
          "origin": "Bo Peng (2025); ROSA-Tuning (arXiv:2602.02499)",
          "arithmetic": {
            "expr": "16n (integer ops)",
            "terms": {
              "n": 16
            }
          },
          "bandwidth": {
            "expr": "40n (bytes, CPU graph)",
            "terms": {
              "n": 40
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Radical outlier on the Compute Atlas: ~262k integer ops and ~655 KB at n=16k — orders of magnitude smaller in FLOPs and bytes than every neural attention dot, while running strictly sequentially (D=n)."
        }
      ]
    },
    {
      "id": "gru-cell",
      "symbol": "Gru",
      "name": "Gated Recurrent Unit (GRU)",
      "mechanism": "Hidden-state-dependent reset & update gates over fixed vector state with direct linear readout",
      "origin": "Cho et al. (2014), Learning Phrase Representations using RNN Encoder-Decoder for Statistical Machine Translation (EMNLP 2014, arXiv:1406.1078)",
      "period": 1,
      "write": 4,
      "read": 0,
      "geometry": "p",
      "equation": "z_t = σ(W_z x_t + U_z h_{t−1});  r_t = σ(W_r x_t + U_r h_{t−1});  h̃_t = tanh(W x_t + U(r_t ⊙ h_{t−1}));  h_t = (1 − z_t) ⊙ h_{t−1} + z_t ⊙ h̃_t",
      "plainSummary": "Maintains a single fixed-size summary vector updated through nonlinear reset and update gates that look at the previous hidden state, then outputs that hidden state directly.",
      "analogy": "A single whiteboard you erase and overwrite using rules that depend on what is already written on it — then hand straight to the next layer.",
      "stateProfile": {
        "scaling": "O(d) / O(1) in n",
        "detail": "Vector hidden state h_t ∈ ℝ^d (8 KB FP32 at d=2048 — constant in n)."
      },
      "caveat": "Because gates depend on h_{t−1}, GRU sits in W4 (strictly sequential D = O(n)). Stripping h_{t−1} from gates and dropping tanh (minGRU, arXiv:2410.01201) collapses it left into S6 (P1·W2·R0) for parallel scan.",
      "isotopes": [
        "GRU (Cho et al., 2014, arXiv:1406.1078): reset + update gates, direct state readout (R0)",
        "minGRU (Feng et al., 2024, arXiv:2410.01201): strips h_{t−1} gate deps & tanh — collapses to P1·W2·R0"
      ],
      "molecules": [
        "gru-2014"
      ],
      "algorithms": [
        {
          "id": "gru-seq-2014",
          "name": "GRU · Seq",
          "fullName": "GRU · Sequential Step-by-Step Recurrence (FP32)",
          "strategy": "Strict step-by-step evaluation across t = 1..n (no parallel scan because gates read h_{t−1}).",
          "origin": "Cho et al. (2014), arXiv:1406.1078 §2.2",
          "arithmetic": {
            "expr": "6nd² + 12nd",
            "terms": {
              "nd2": 6,
              "nd": 12
            }
          },
          "bandwidth": {
            "expr": "12nd + 12d² (FP32, weights reused)",
            "terms": {
              "nd": 12,
              "d2": 12
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Weights (3×d×d) are reused per step at batch/cache; critical-path depth is strictly O(n) in W4."
        }
      ]
    },
    {
      "id": "lstm-cell",
      "symbol": "Lstm",
      "name": "Nonlinear State Cell (LSTM / MLP-TTT)",
      "mechanism": "Hidden-state-dependent input/forget/output gates over constant error carousel with nonlinear tanh readout",
      "origin": "Hochreiter & Schmidhuber (1997), Neural Computation 9(8):1735–1780 (doi:10.1162/neco.1997.9.8.1735); forget gate: Gers et al. (2000), doi:10.1162/089976600300015015",
      "period": 1,
      "write": 4,
      "read": 3,
      "geometry": "p",
      "equation": "c_t = f_t ⊙ c_{t−1} + i_t ⊙ tanh(W_c x_t + U_c h_{t−1});   h_t = o_t ⊙ tanh(c_t)",
      "plainSummary": "Stores a fixed-size memory cell updated with nonlinear gates that inspect the previous hidden state, then passes the cell through an output-gated tanh curve before emitting the answer.",
      "analogy": "A guarded safe with a viewing filter: gates decide what stays or enters based on current contents, and a nonlinear lens (o_t ⊙ tanh) shapes what gets read out.",
      "stateProfile": {
        "scaling": "O(d) / O(1) in n",
        "detail": "Cell + hidden vectors (c_t, h_t) ∈ ℝ^{2d} (16 KB FP32 at d=2048 — constant in n)."
      },
      "caveat": "Asymptotically in sequence length n, P1·W4·R3 groups classic O(d) gated-vector cells (LSTM, forget-gate LSTM, sLSTM) alongside O(d²) associative test-time learners (TTT-MLP, Titans-MLP, LaCT, MIRAS, ATLAS, Hope) — differing sharply in width-d capacity (see stateProfile). Stripping h_{t−1} gate deps and tanh (minLSTM, arXiv:2410.01201) collapses classic LSTM left into S6 (P1·W2·R0).",
      "isotopes": [
        "Classic LSTM (1997, doi:10.1162/neco.1997.9.8.1735): constant error carousel + input/output gates",
        "Forget-Gate LSTM (Gers et al., 2000, doi:10.1162/089976600300015015): adaptive cell forgetting f_t",
        "sLSTM (Beck et al., 2024, arXiv:2405.04517): exponential gating + normalizer + multi-head memory mixing",
        "TTT-MLP (Sun et al., 2024, arXiv:2407.04620): 2-layer MLP hidden state updated via online GD (O(d²) associative isotope of P1·W4·R3)",
        "Titans-MLP (Behrouz et al., 2025, arXiv:2501.00663): deep MLP memory + surprise momentum + forgetting gate",
        "LaCT (Zhang et al., 2025, arXiv:2505.23884): 2K–1M-token large-chunk TTT with Muon online updates",
        "MIRAS / ATLAS / Hope (2025, arXiv:2504.13173 / 2505.23735 / 2512.24695): generalized attentional bias, Omega rule & continuum multi-timescale memories"
      ],
      "molecules": [
        "lstm-1997",
        "xlstm-2024",
        "ttt-2024",
        "ttt-video-2025",
        "lact-2025",
        "ttt-e2e-2025",
        "titans-2025",
        "miras-2025",
        "atlas-behrouz-2025",
        "nested-learning-hope-2025"
      ],
      "algorithms": [
        {
          "id": "lstm-seq-1997",
          "name": "LSTM · Seq",
          "fullName": "LSTM · Sequential Cell Recurrence (4 gates, FP32)",
          "strategy": "Strict step-by-step recurrence across t = 1..n (no parallel scan due to hidden-state gate mixing).",
          "origin": "Hochreiter & Schmidhuber (1997) / Gers et al. (2000)",
          "arithmetic": {
            "expr": "8nd² + 16nd",
            "terms": {
              "nd2": 8,
              "nd": 16
            }
          },
          "bandwidth": {
            "expr": "16nd + 16d² (FP32)",
            "terms": {
              "nd": 16,
              "d2": 16
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "4 projections (i, f, o, g) give 8nd² FLOPs; non-parallelizable W4 keeps depth at O(n)."
        }
      ]
    },
    {
      "id": "xlstm-mlstm",
      "symbol": "mLstm",
      "name": "mLSTM (Matrix LSTM)",
      "mechanism": "Input-gated exponential-decay outer-product matrix memory with stabilized normalizer-ratio readout",
      "origin": "Beck et al. (2024), xLSTM: Extended Long Short-Term Memory (arXiv:2405.04517)",
      "period": 1,
      "write": 2,
      "read": 1,
      "geometry": "p",
      "equation": "C_t = f_t C_{t−1} + i_t v_t k_tᵀ;   n_t = f_t n_{t−1} + i_t k_t;   h_t = o_t ⊙ (C_t q_t) / max(|n_tᵀ q_t|, 1)",
      "plainSummary": "Replaces LSTM scalar cells with a matrix memory and drops hidden-to-hidden gate mixing — unlocking fast parallel/chunkwise training (W2) while dividing by a running normalizer state for stable exponential gating (R1).",
      "analogy": "Upgrading a locked ledger (LSTM) to a parallelizable filing matrix with an automatic volume dial (normalizer n_t) so big exponential updates never blow up.",
      "stateProfile": {
        "scaling": "O(d²) / O(1) in n",
        "detail": "Matrix state C_t ∈ ℝ^{d_h×d_h} + normalizer n_t ∈ ℝ^{d_h} per head (2.1 MB FP32 at d=2048, h=8 — constant in n)."
      },
      "caveat": "Collapses out of W4 (sequential-only) into W2 (input-gated affine, chunkwise-parallel!) while R1 keeps its denominator-normalized readout distinct from S6 (P1·W2·R0).",
      "isotopes": [
        "mLSTM (Beck et al., 2024, arXiv:2405.04517): covariance update + exponential gating + normalizer",
        "xLSTM-7B mLSTM (arXiv:2503.13427): optimized output-gated chunkwise-parallel kernels over 2.3T tokens",
        "Gated Slot Attention / GSA (Zhang et al., 2024, arXiv:2409.07146): gated bounded slots + softmax readout (P1·W2·R1)"
      ],
      "molecules": [
        "xlstm-2024",
        "xlstm-7b-2025",
        "gsa-2024"
      ],
      "algorithms": [
        {
          "id": "mlstm-chunk-2024",
          "name": "mLSTM · Chk",
          "fullName": "xLSTM mLSTM · Chunkwise-Parallel Kernel (C=64, h=8, FP32)",
          "strategy": "Chunkwise-parallel intra-chunk matrix formulation + inter-chunk C_t/n_t state recurrence (analogous to FlashLinearAttention).",
          "origin": "Beck et al. (2024) / arXiv:2503.13427 (mlstm_kernels)",
          "arithmetic": {
            "expr": "8.5nd² + 320nd",
            "terms": {
              "nd2": 8.5,
              "nd": 320
            }
          },
          "bandwidth": {
            "expr": "0.015625nd² + 28nd (C=64, FP32)",
            "terms": {
              "nd2": 0.015625,
              "nd": 28
            }
          },
          "depth": {
            "expr": "O(n/C)",
            "kind": "n_over_c",
            "chunk": 64
          },
          "notes": "Moving from W4 (sLSTM/LSTM) to W2 (mLSTM) collapses depth from O(n) to O(n/C) and enables Tensor-Core chunk throughput."
        }
      ]
    },
    {
      "id": "log-linear-attention",
      "symbol": "LogLa",
      "name": "Log-Linear Attention",
      "mechanism": "Fenwick-tree / H-matrix hierarchy of O(log n) gated linear states with linear readout",
      "origin": "Guo et al. (2025), Log-Linear Attention (arXiv:2506.04761, MIT / Princeton / Together AI)",
      "period": 2,
      "write": 2,
      "read": 0,
      "geometry": "p",
      "equation": "y_t = Σ_{ℓ=0}^{⌈log₂ t⌉} q_tᵀ S_{t,ℓ}   (Fenwick-tree buckets of size 2^ℓ, gated linear update)",
      "plainSummary": "Bridges fixed-size linear attention (P1) and full KV caches (P4) by maintaining a tiny, logarithmically growing stack of O(log n) gated memory buckets — giving finer recent memory and coarser ancient memory in P2.",
      "analogy": "Keeping today's notes individually, last week's notes summarized by day, last year's by month — only log₂(n) folders ever needed.",
      "stateProfile": {
        "scaling": "O(log n · d²) / P2 Logarithmic",
        "detail": "⌈log₂ n⌉ matrix buckets in ℝ^{d_h×d_h} per head — grows strictly logarithmically with sequence length n (first occupant of row P2!)."
      },
      "caveat": "First canonical occupant of the entire P2 (Logarithmic) row! Trades O(log n) state & O(n log n) compute for far stronger long-range recall than fixed P1 states.",
      "isotopes": [
        "Log-Linear Attention (Guo et al., 2025, arXiv:2506.04761): Fenwick-tree H-matrix decomposition atop Mamba-2 / GDN"
      ],
      "molecules": [
        "log-linear-attn-2025"
      ],
      "algorithms": [
        {
          "id": "logla-chunk-2025",
          "name": "LogLA · Chk",
          "fullName": "Log-Linear Attention · Hierarchical Chunk Kernel (C=64, FP32)",
          "strategy": "Chunkwise Tensor-Core intra-chunk attention + Fenwick-tree O(log n) bucket aggregation across chunks.",
          "origin": "Guo et al. (2025), arXiv:2506.04761 §3",
          "arithmetic": {
            "expr": "8nd² + 64 n log₂(n) · d",
            "terms": {
              "nd2": 8,
              "nlognd": 64
            }
          },
          "bandwidth": {
            "expr": "0.015625nd² + 16 n log₂(n) · d + 16nd (FP32, Fenwick)",
            "terms": {
              "nd2": 0.015625,
              "nlognd": 16,
              "nd": 16
            }
          },
          "depth": {
            "expr": "O(n/C)",
            "kind": "n_over_c",
            "chunk": 64
          },
          "notes": "Explicitly plots O(n log₂(n)·d) Fenwick-bucket HBM traffic alongside O(nd²/C) chunk-state R/W. Chunk depth O(n/C) dominates O(log n) bucket-merge depth at typical n."
        }
      ]
    },
    {
      "id": "forgetting-attention",
      "symbol": "Fox",
      "name": "Forgetting Transformer (FoX)",
      "mechanism": "Full KV-cache softmax attention modulated by a data-dependent scalar forget gate",
      "origin": "Lin et al. (2025), Forgetting Transformer: Softmax Attention with a Forget Gate (ICLR 2025, arXiv:2503.02130)",
      "period": 4,
      "write": 2,
      "read": 1,
      "geometry": "p",
      "equation": "logit_{i,j} = q_iᵀ k_j / √d_k + Σ_{t=j+1}^{i} log f_t;   y_i = softmax(logit_i) V",
      "plainSummary": "Keeps the full token-by-token KV cache of standard attention (P4) and softmax readout (R1), but adds a learned input-gated forget knob (W2) so the model can smoothly decay stale tokens without needing RoPE.",
      "analogy": "A full open notebook (attention) where every page gradually dims at a speed decided by what you just read.",
      "stateProfile": {
        "scaling": "O(n · d) / P4 Linear",
        "detail": "Same full KV cache as Sda plus scalar cumulative log-decay log F_i per token/head."
      },
      "caveat": "First canonical occupant of P4·W2·R1 — upgrades Sda from W0 (no forgetting) to W2 (input-gated forgetting) while keeping full O(n) KV storage.",
      "isotopes": [
        "FoX (Lin et al., 2025, arXiv:2503.02130): data-dependent forget gate inside FlashAttention-style online softmax"
      ],
      "molecules": [
        "fox-2025"
      ],
      "algorithms": [
        {
          "id": "fox-tiled-2025",
          "name": "FoX · Tiled",
          "fullName": "Forgetting Transformer · Tiled Online-Softmax + Forget Bias (FP32)",
          "strategy": "FlashAttention-style SRAM tiling adding prefix-sum log-forget bias F_i − F_j directly inside the online softmax loop.",
          "origin": "Lin et al. (2025), arXiv:2503.02130 §2.2 (fla.ops.forgetting_attn)",
          "arithmetic": {
            "expr": "4n²d + 8nd² + 12n²",
            "terms": {
              "n2d": 4,
              "nd2": 8,
              "n2": 12
            }
          },
          "bandwidth": {
            "expr": "20nd (FP32 Q,K,V,O + log-forget prefix)",
            "terms": {
              "nd": 20
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Sits right next to FA-1/2 on B while adding input-gated W2 forgetting to full P4 attention."
        }
      ]
    },
    {
      "id": "path-attention",
      "symbol": "PaTH",
      "name": "PaTH Attention",
      "mechanism": "Full KV-cache softmax attention with accumulated data-dependent Householder key/query transforms",
      "origin": "Yang et al. (2025), PaTH Attention: Position Encoding via Accumulating Householder Transformations (NeurIPS 2025, arXiv:2505.16381)",
      "period": 4,
      "write": 3,
      "read": 1,
      "geometry": "p",
      "equation": "logit_{i,j} = q_iᵀ (∏_{t=j+1}^{i} (I − β_t w_t w_tᵀ)) k_j / √d_k;   y_i = softmax(logit_i) V",
      "plainSummary": "Replaces fixed RoPE rotations with a chain of content-dependent Householder reflections between every query and key — giving full O(n) softmax attention (P4·R1) noncommutative state-tracking algebra (W3).",
      "analogy": "Instead of measuring distance on a fixed ruler (RoPE), every token between j and i tilts a mirror — so order matters deeply along the path.",
      "stateProfile": {
        "scaling": "O(n · d) / P4 Linear",
        "detail": "Full KV cache plus per-token reflection vectors w_t and scalars β_t (parallelized via compact WY representation)."
      },
      "caveat": "First canonical occupant of P4·W3·R1 — pairs full P4 lossless recall with noncommutative W3 Householder products (generalizing RoPE and enabling exact path-dependent tracking).",
      "isotopes": [
        "PaTH Attention (Yang et al., 2025, arXiv:2505.16381): cumulative Householder relative position encoding"
      ],
      "molecules": [
        "path-attn-2025"
      ],
      "algorithms": [
        {
          "id": "path-wy-2025",
          "name": "PaTH · WY",
          "fullName": "PaTH Attention · Flash/WY-Fused Householder Attention (FP32)",
          "strategy": "Represents products of Householder reflections across chunks via compact WY factorization fused into FlashAttention tiling.",
          "origin": "Yang et al. (2025), arXiv:2505.16381 §3 (fla.ops.path_attn)",
          "arithmetic": {
            "expr": "4n²d + 10nd² + 256nd",
            "terms": {
              "n2d": 4,
              "nd2": 10,
              "nd": 256
            }
          },
          "bandwidth": {
            "expr": "28nd (FP32 Q,K,V,O + w_t, β_t, WY tiles)",
            "terms": {
              "nd": 28
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Sits just above FA-1/2 in A/B while unlocking full noncommutative W3 dynamics over P4 KV caches."
        }
      ]
    },
    {
      "id": "pair-triangle-update",
      "symbol": "Tri",
      "name": "Triangle Pair Update",
      "mechanism": "Persistent O(n²) pair-tensor state updated via gated O(n³) triangular multiplication & attention",
      "origin": "Jumper et al. (2021, Nature 596:583–589), AlphaFold 2 (doi:10.1038/s41586-021-03819-2); Abramson et al. (2024, Nature), AlphaFold 3 (doi:10.1038/s41586-024-07487-w)",
      "period": 6,
      "write": 4,
      "read": 3,
      "geometry": "p",
      "equation": "Z'_{ij} = Z_{ij} + g_{ij} ⊙ LN(W_o Σ_{k=1}^{n} a_{ik} ⊙ b_{jk});   Z_{ij} ∈ ℝ^{c_z} (persistent across all 48 blocks)",
      "plainSummary": "Instead of throwing away the n×n pairwise table after each attention layer, Evoformer and Pairformer keep the entire n×n grid of residue-pair relationships alive across all 48 blocks — updating every edge (i, j) by reasoning over every third residue k (triangles!).",
      "analogy": "A living city-to-city mileage and geometry table updated over 48 rounds using the triangle inequality: checking every city k between i and j.",
      "stateProfile": {
        "scaling": "O(n² · c_z) / P6 Super-Quasilinear",
        "detail": "Persistent pair tensor Z ∈ ℝ^{n×n×c_z} (c_z = 128 → 512·n² bytes FP32; ~137 GB at n=16k, 8.8 TB at n=128k!)."
      },
      "caveat": "First canonical occupant of row P6 (Super-Quasilinear) AND the maximum-complexity corner P6·W4·R3! Distinct from Sda (P4): in Sda the n×n score matrix is transient workspace, whereas in Tri the n×n pair tensor IS the persistent state updated across layers.",
      "isotopes": [
        "AlphaFold 2 Evoformer (Nature 2021, doi:10.1038/s41586-021-03819-2): MSA track + persistent pair tensor + outgoing/incoming triangle mult & attention",
        "AlphaFold 3 Pairformer (Nature 2024, doi:10.1038/s41586-024-07487-w): streamlined 48-block single+pair trunk feeding all-atom diffusion denoiser"
      ],
      "molecules": [
        "alphafold2-evoformer-2021",
        "alphafold3-pairformer-2024"
      ],
      "algorithms": [
        {
          "id": "tri-pair-update-2021",
          "name": "Tri · Mult",
          "fullName": "Triangle Multiplicative Update · Persistent Pair Tensor (c_z=128, FP32)",
          "strategy": "Dense O(n³) 3-index contraction over all residue triangles (i, k, j) updating the persistent n×n×c_z pair state in parallel.",
          "origin": "Jumper et al. (2021), Supplementary §1.6.5–1.6.7 (doi:10.1038/s41586-021-03819-2)",
          "arithmetic": {
            "expr": "256n³ + 131072n² (c_z=128)",
            "terms": {
              "n3": 256,
              "n2": 131072
            }
          },
          "bandwidth": {
            "expr": "1536n² (FP32, c_z=128 pair R/W)",
            "terms": {
              "n2": 1536
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Literally occupies the extreme P6·W4·R3 corner — cubic O(n³) compute explains why protein trunks crop n ≤ ~768–2048 residues!"
        },
        {
          "id": "tri-attn-2021",
          "name": "Tri · Attn",
          "fullName": "Triangle Self-Attention (Row/Col) · Persistent Pair Tensor (c_z=128, FP32)",
          "strategy": "Applies n independent length-n self-attention layers across rows and columns of the pair tensor Z ∈ ℝ^{n×n×c_z} with pair bias (tiled over k).",
          "origin": "Jumper et al. (2021), Supplementary §1.6.3–1.6.4 (doi:10.1038/s41586-021-03819-2)",
          "arithmetic": {
            "expr": "512n³ + 131072n² (c_z=128, 4c_z n³ + 8c_z² n²)",
            "terms": {
              "n3": 512,
              "n2": 131072
            }
          },
          "bandwidth": {
            "expr": "2048n² (FP32, tiled row/col Q,K,V,O)",
            "terms": {
              "n2": 2048
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Completes AlphaFold 2/3 pair-track compute profile alongside Tri · Mult — explains why both triangle modules scale cubically O(n³)."
        }
      ]
    },
    {
      "id": "ams-fk-sketch",
      "symbol": "Ams",
      "name": "AMS F_k Frequency-Moment Sketch",
      "mechanism": "Sublinear Õ(n^{1−1/k}) reservoir/coordinate sampling sketch with median-of-means k-th moment readout",
      "origin": "Alon, Matias & Szegedy (1999, JCSS 58:137–147, STOC 1996, Gödel Prize 2005), The Space Complexity of Approximating the Frequency Moments (doi:10.1006/jcss.1997.1545)",
      "period": 3,
      "write": 4,
      "read": 3,
      "geometry": "p",
      "equation": "F_k = Σ_i m_i^k;   X_j = m · (r_j^k − (r_j − 1)^k);   F̂_k = median(mean(X))   using Õ(n^{1−1/k}) bits (k ≥ 3)",
      "plainSummary": "Estimates heavy-tailed frequency moments F_k (k ≥ 3) in a single streaming pass using strictly sublinear memory — bigger than log n, yet strictly smaller than storing the whole stream n.",
      "analogy": "Instead of keeping every ticket stub or just a single tally, you sample n^{1−1/k} random spots along the stream, track how often each repeats, and take a median-of-means estimate.",
      "stateProfile": {
        "scaling": "Õ(n^{1−1/k}) bits / P3 Sublinear",
        "detail": "Provably inside o(n) \\ O(polylog n) for k ≥ 3 (original 1999 upper bound Õ(n^{1−1/k}), lower bound Ω(n^{1−5/k}) for k ≥ 6; later tightened to Θ̃(n^{1−2/k}))."
      },
      "caveat": "First canonical occupant of row P3 (Sublinear)! Strictly above P2 (polylog n) and strictly below P4 (linear n) by proven streaming communication-complexity lower bounds.",
      "isotopes": [
        "AMS F_k sampling sketch (JCSS 1999, doi:10.1006/jcss.1997.1545): provably sublinear P3 state for k ≥ 3"
      ],
      "molecules": [
        "ams-streaming-1999"
      ],
      "algorithms": [
        {
          "id": "ams-fk-stream-1999",
          "name": "AMS · Fₖ",
          "fullName": "AMS Frequency-Moment Sketch · Single-Pass Streaming Estimator (k=3)",
          "strategy": "Maintains s = O(n^{2/3}) uniform reservoir samples with per-sample repeat counters; outputs median-of-means estimator F̂_k.",
          "origin": "Alon, Matias & Szegedy (1999), §2 (doi:10.1006/jcss.1997.1545)",
          "arithmetic": {
            "expr": "32n (pre-scheduled samples)",
            "terms": {
              "n": 32
            }
          },
          "bandwidth": {
            "expr": "64n (FP32/int, pre-scheduled)",
            "terms": {
              "n": 64
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Amortized O(n) assumes pre-scheduled uniform random sample positions (e.g., geometric jumps); a naive per-element scan across all s = Õ(n^{1−1/k}) counters costs O(n·n^{1−1/k}). Provably establishes P3 Sublinear state."
        }
      ]
    },
    {
      "id": "hnsw-knn-memory",
      "symbol": "Hnsw",
      "name": "HNSW-Indexed kNN Memory",
      "mechanism": "External KV store indexed by a multi-layer Hierarchical Navigable Small World (HNSW) graph with top-k ANN retrieval",
      "origin": "Malkov & Yashunin (2016), HNSW (arXiv:1603.09320); Wu et al. (ICLR 2022), Memorizing Transformers (arXiv:2203.08913)",
      "period": 5,
      "write": 4,
      "read": 2,
      "geometry": "p",
      "equation": "G_t = Insert_{HNSW}(G_{t−1}, (k_t, v_t));   R_k(q_t) = TopK_{ANN}(G_t, q_t)   (O(n log n) index + pointer bits)",
      "plainSummary": "Stores every past key-value vector plus a multi-layer shortcut graph pointing across neighbors so you can jump to the nearest k memories in O(log n) hops — taking O(n log n) total bits for the graph pointers.",
      "analogy": "A full library of cards cross-linked by express highway maps across levels, so finding the closest k cards takes log(n) hops instead of scanning every shelf.",
      "stateProfile": {
        "scaling": "O(n · d + n log n bits) / P5 Quasilinear",
        "detail": "Variable-width O(log n)-bit node pointers across multi-layer navigable graph edges strictly place the exact index structure in P5 Quasilinear."
      },
      "caveat": "First canonical occupant of row P5 (Quasilinear)! Unlike raw append-only KV storage (Sda, P4), HNSW performs state-dependent graph rewiring on insert (W4) and discrete top-k ANN lookup (R2) with O(n log n) pointer-bit overhead.",
      "isotopes": [
        "HNSW graph index (Malkov & Yashunin, 2016, arXiv:1603.09320): multi-layer navigable small-world ANN graph",
        "Memorizing Transformers (Wu et al., ICLR 2022, arXiv:2203.08913): local attention augmented with external kNN KV bank (262K ctx)"
      ],
      "molecules": [
        "hnsw-2016",
        "memorizing-transformers-2022"
      ],
      "algorithms": [
        {
          "id": "hnsw-knn-2016",
          "name": "HNSW · kNN",
          "fullName": "HNSW Multi-Layer Graph Insert + Top-k ANN Search (O(n log n · d), FP32)",
          "strategy": "Hierarchical greedy graph search + neighbor-list insertion per token in O(log n · d) average work (O(n log n · d) over stream).",
          "origin": "Malkov & Yashunin (2016), arXiv:1603.09320 §4",
          "arithmetic": {
            "expr": "32 n log₂(n) · d (avg insert+kNN)",
            "terms": {
              "nlognd": 32
            }
          },
          "bandwidth": {
            "expr": "64 n log₂(n) · d (avg irregular hops)",
            "terms": {
              "nlognd": 64
            }
          },
          "depth": {
            "expr": "O(n)",
            "kind": "n"
          },
          "notes": "Average-case empirical O(n log₂(n)·d) scaling on navigable small-world graphs; worst-case greedy search has no strict O(log n) upper bound."
        }
      ]
    }
  ],
  "molecules": [
    {
      "id": "transformer-2017",
      "name": "Transformer (2017)",
      "origin": "Vaswani et al. (2017), Attention Is All You Need (NeurIPS 2017, arXiv:1706.03762)",
      "summary": "The original encoder–decoder Transformer assembled solely from Scaled Dot-Product Attention (P4·W0·R1) plus four stateless building blocks (P0): Position-wise ReLU FFN, LayerNorm, Token Embedding Lookup, and Residual/Linear Projections (with deterministic Sinusoidal PE).",
      "specs": "Base: N = 6 enc + 6 dec layers, d_model = 512, d_ff = 2048, h = 8, d_k = d_v = 64, P_drop = 0.1, ~37k shared BPE vocab, FP32.",
      "trainingNote": "Original paper training hardware (Level 3 molecule context, not isolated kernel benchmark): 8 × NVIDIA P100 GPUs — ~12 h (100k steps) Base, ~3.5 days (300k steps) Big.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "All post-2017 additions (RMSNorm, SwiGLU, RoPE, GQA, FlashAttention, KV-cache paged memory) are intentionally excluded."
    },
    {
      "id": "deepseek-v2-2024",
      "name": "DeepSeek-V2 (2024)",
      "origin": "DeepSeek-AI (2024), DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model (arXiv:2405.04434)",
      "summary": "Carries zero new (P, W, R) cells: MLA is a low-rank KV-compressed isotope of Sda (P4·W0·R1), DeepSeekMoE (sparse routed + shared SwiGLU experts) is a stateless isotope of Ffn (P0·W0·R3), RMSNorm is an isotope of Ln (P0·W0·R1), and decoupled RoPE is a stateless rotation companion inside P0·W0·R0.",
      "specs": "236B total / 21B active MoE params, d_c = 512 latent KV dim, d_R = 64 decoupled RoPE dim (576 floats/token/layer, 93.3% KV cache reduction vs DeepSeek 67B), 128k context.",
      "trainingNote": "Notice how MLA shifts Data Movement (B) down by >7× vs MHA on the Compute Atlas without moving out of P4·W0·R1 on the State Atlas.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "MQA (Shazeer, 2019, arXiv:1911.02150) and GQA (Ainslie et al., EMNLP 2023, arXiv:2305.13245) likewise introduce zero new (P, W, R) cells — all three live inside Sda (P4·W0·R1) and separate cleanly on the Compute Atlas's Data Movement (B) axis."
    },
    {
      "id": "mamba-1-2023",
      "name": "Mamba-1 (2023)",
      "origin": "Gu & Dao (2023, COLM 2024), Mamba: Linear-Time Sequence Modeling with Selective State Spaces (arXiv:2312.00752)",
      "summary": "Replaces quadratic attention with S6 (P1·W2·R0, real diagonal input-gated SSM) + short causal Conv1d (P1·W0·R0, k=4) inside a gated SiLU block, removing separate MLP blocks.",
      "specs": "Real diagonal Ā_t, state dim N = 16, ZOH discretization, d_conv = 4, expansion E = 2, SRAM-fused Blelloch parallel scan, O(1) decode latency.",
      "trainingNote": "First selective SSM matching Transformers at 3B scale while achieving up to 5× higher inference throughput and linear scaling to 1M tokens.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "SiLU gating branch is tracked as a stateless isotope inside P0·W0·R3 (Ffn); RMSNorm inside P0·W0·R1 (Ln)."
    },
    {
      "id": "mamba-2-2024",
      "name": "Mamba-2 (2024)",
      "origin": "Dao & Gu (2024), Transformers are SSMs: Structured State Space Duality, ICML 2024 (arXiv:2405.21060)",
      "summary": "Simplifies S6's diagonal transition to scalar-times-identity (Ā_t = a_t I) inside the exact same P1·W2·R0 cell — unlocking Structured State Space Duality (SSD) for chunkwise Tensor-Core training.",
      "specs": "Scalar·I transition, head_dim = 64, state dim N = 64–128 (8× larger than Mamba-1), chunk size C = 64, parallel in-projection block layout, d_conv = 4.",
      "trainingNote": "2–8× faster training wall-clock than Mamba-1 via Tensor-Core matmuls (Level 3 realization change on the same P1·W2·R0 element).",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Demonstrates the classic trade-off: narrowing W2 algebra unlocks huge Tensor-Core parallelism while staying inside P1·W2·R0."
    },
    {
      "id": "mamba-3-2026",
      "name": "Mamba-3 (2026)",
      "origin": "Lahoti, Li, Chen, Wang, Bick, Kolter, Dao & Gu (2026), Mamba-3: Improved Sequence Modeling using State Space Principles (arXiv:2603.15569)",
      "summary": "Inference-first upgrade staying inside P1·W2·R0: exponential-trapezoidal discretization (2nd-order), complex-valued transitions via data-dependent RoPE (commutative 2×2 SO(2) rotations solving parity!), and MIMO rank-r formulation.",
      "specs": "Exponential-trapezoidal rule, complex/SO(2) block-diagonal transitions via RoPE on B & C, MIMO rank r, N = 128, d_conv = 4, fixed decode latency.",
      "trainingNote": "Shifts from training-first (Mamba-2) to inference-first: boosts arithmetic intensity and state-tracking accuracy (100% parity) without inflating decode state traffic.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Even with complex/SO(2) rotations, planar 2×2 rotations commute — so Mamba-3 remains in W2, cleanly distinct from non-commutative W3 (Gated DeltaNet / DeltaProduct)."
    },
    {
      "id": "deepseek-v3-r1",
      "name": "DeepSeek-V3 / R1",
      "origin": "DeepSeek-V3 (arXiv:2412.19437, Dec 2024) & DeepSeek-R1 (arXiv:2501.12948, Jan 2025)",
      "summary": "Shares DeepSeek-V2's exact (P, W, R) primitives — adding auxiliary-loss-free MoE balancing, Multi-Token Prediction (MTP) heads, FP8 block-wise training, DualPipe overlap, and (in R1) GRPO reinforcement learning for long Chain-of-Thought reasoning.",
      "specs": "671B total / 37B active MoE params, 14.8T pretraining tokens, MLA + aux-loss-free DeepSeekMoE + MTP, FP8 training on H800 cluster.",
      "trainingNote": "GRPO (R1) is a post-training RL objective, while FP8 & DualPipe are Level 3 realization primitives — zero new inference sequence-state elements.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "R1 is built directly on V3-Base; neither adds a new cell in (P, W, R)."
    },
    {
      "id": "deepseek-v3.2-2025",
      "name": "DeepSeek-V3.2 (2025)",
      "origin": "DeepSeek-AI (2025), DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models (arXiv:2512.02556)",
      "summary": "Opens the new Dsa cell (P4·W0·R2) via DeepSeek Sparse Attention (DSA): a lightweight Lightning Indexer dynamically selects the top-k (k = 2048) KV entries per query, dropping long-context attention from O(n²) to O(n·k).",
      "specs": "MLA + Lightning Indexer Top-K sparse attention (k = 2048), dense warm-up then joint sparse training, 128k context, custom DeepGEMM / FlashMLA kernels.",
      "trainingNote": "Moves attention from R1 (smooth dense softmax over all n tokens) to R2 (hard discrete Top-K selection over the KV cache).",
      "components": [
        "deepseek-sparse-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Follows DeepSeek-V3.2-Exp (Sep 2025)."
    },
    {
      "id": "deepseek-v4-2026",
      "name": "DeepSeek-V4 (2026)",
      "origin": "DeepSeek-AI (2026), DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence (arXiv:2606.19348)",
      "summary": "Scales sparse attention to 1M-token context via hybrid Compressed Sparse Attention (CSA) + Heavily Compressed Attention (HCA), introduces Manifold-Constrained Hyper-Connections (mHC, arXiv:2512.24880) on the residual stream, and trains with the Muon optimizer.",
      "specs": "Pro: 1.6T total / 49B active; Flash: 284B total / 13B active; 1M context window; CSA + HCA + mHC + Muon.",
      "trainingNote": "mHC constrains multi-stream depth-axis residual mixing to the Birkhoff polytope (zero cross-token state, companion inside P0·W0·R0).",
      "components": [
        "deepseek-sparse-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Muon is a training optimizer (outside inference state-space classification)."
    },
    {
      "id": "deepseek-v4.1-2026",
      "name": "DeepSeek-V4.1-Flash",
      "origin": "DeepSeek-AI (2026), DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression (arXiv:2609.19969)",
      "summary": "Combines CSA2 (cross-layer KV reuse + FP4 KV cache, 890 B/tok global) + SWA Bounded Replay + Single-Pass mHC + Causal Encoder-Decoder (20E+20D, 8B prefill / 16B decode active) + Engram conditional memory (196B sparse, P1·W0·R2) + DSpark speculative decoding.",
      "specs": "552B backbone (+196B sparse Engram), 8B prefill / 16B decode active (CED), 890 B/tok global HBM KV cache (FP4), 1M context.",
      "trainingNote": "Opens P1·W0·R2 (Engram O(1) n-gram hash lookup) and compresses P4·W0·R2 (CSA2+FP4) to ~1/4 of V4-Flash KV footprint.",
      "components": [
        "deepseek-sparse-attention",
        "engram-ngram-lookup",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "SWA Bounded Replay minimizes persistent host/SSD KV footprint (~1/8 baseline) during long-horizon agent loops."
    },
    {
      "id": "qwen-1-2.5",
      "name": "Qwen 1 / 2 / 2.5",
      "origin": "Qwen (arXiv:2309.16609, Sep 2023), Qwen2 (arXiv:2407.10671, Jul 2024), Qwen2.5 (arXiv:2412.15115, Dec 2024)",
      "summary": "Zero new (P, W, R) cells: classic Llama-lineage decoder evolving from MHA (Qwen 1) to GQA + MoE variants (Qwen 2) and 18T-token scaling (Qwen 2.5), all using SwiGLU, RMSNorm, RoPE, and ~152k BPE vocab.",
      "specs": "Qwen 1: MHA + SwiGLU + RMSNorm + RoPE; Qwen 2: 0.5B–72B + MoE, GQA, 7T tokens; Qwen 2.5: 0.5B–72B, 18T tokens.",
      "trainingNote": "Pure data, scaling, and GQA KV-cache progression across existing primitives.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Qwen 2 shifts Sda from MHA down to GQA along the Data Movement (B) axis without changing (P, W, R)."
    },
    {
      "id": "qwen-3-2025",
      "name": "Qwen 3 (2025)",
      "origin": "Qwen3 Technical Report (arXiv:2505.09388, May 2025)",
      "summary": "Zero new (P, W, R) cells: dense & MoE models (0.6B–235B) with QK-Norm (RMSNorm isotope inside Ln) and unified thinking/non-thinking modes with dynamic inference-time token budgets.",
      "specs": "0.6B–235B (dense + MoE), 36T pretraining tokens, 119 languages/dialects, QK-Norm + GQA + SwiGLU, Apache 2.0.",
      "trainingNote": "Unified thinking/non-thinking budget is an inference-time reasoning control policy rather than a new sequence-state cell.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Gated Attention was released separately alongside Qwen3 (arXiv:2505.06708, NeurIPS 2025) and integrated into Qwen3-Next / 3.5."
    },
    {
      "id": "qwen-3.5-hybrid",
      "name": "Qwen 3.5 (3:1 Hybrid)",
      "origin": "Gated Attention (NeurIPS 2025, arXiv:2505.06708) + Qwen3-Next / Qwen3.5 public releases",
      "summary": "Zero new (P, W, R) cells — landmark 3:1 hybrid recurrent–attention decoder pairing 3 Gated DeltaNet layers (Gdn, P1·W3·R0) with 1 Gated Attention layer (Sda isotope, P4·W0·R1: SDPA ⊙ σ(XW_g)) for attention-sink-free long contexts.",
      "specs": "3:1 repeating pattern (75% Gdn + 25% Gated GQA/SDPA), short Conv1d inside GDN blocks, QK-Norm, SwiGLU/MoE.",
      "trainingNote": "Formal hybrid expressivity: pairs fixed-state non-commutative recurrence (W3) with sparse-gated global retrieval (P4·R1).",
      "components": [
        "gated-deltanet",
        "scaled-dot-product-attention",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Gated Attention adds a head-specific sigmoid gate after SDPA without changing P4·W0·R1."
    },
    {
      "id": "qwen-4-2026",
      "name": "Qwen 4 (2026)",
      "origin": "Qwen4 public model releases (Qwen4-35B-A3B, Qwen4-Max; previewed as Qwen3.8-Flash-Next, 2026)",
      "summary": "Zero new (P, W, R) cells — converges on the exact same sparse + recurrent + conditional-memory triad: 3× Gdn (P1·W3·R0) + 1× Qwen Sparse Attention (QSA, Dsa isotope P4·W0·R2) + Per-Layer N-gram Embeddings (PLE, Eng isotope P1·W0·R2) + MoE (Ffn) + MTP head.",
      "specs": "Qwen4-35B-A3B: ~35B main (~3.8B active across 256 MoE experts) + ~20.5B PLE n-gram tables + ~2B MTP head; QSA top-512 4-token blocks (2,048 tokens); 1M native multimodal context.",
      "trainingNote": "Remarkable convergence: Qwen 4 independently lands on the exact same (Gdn, Dsa, Eng) primitives as Gated DeltaNet + DeepSeek-V3.2/V4.1.",
      "components": [
        "gated-deltanet",
        "deepseek-sparse-attention",
        "engram-ngram-lookup",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Citations reflect public Qwen4 model cards and release documentation (no standalone arXiv ID asserted)."
    },
    {
      "id": "llama-1-2023",
      "name": "Llama 1 (2023)",
      "origin": "Touvron et al. (2023), LLaMA: Open and Efficient Foundation Language Models (arXiv:2302.13971)",
      "summary": "Zero new (P, W, R) cells: popularized the modern dense decoder recipe — MHA (Sda, P4·W0·R1) + SwiGLU (Ffn, P0·W0·R3) + Pre-RMSNorm (Ln, P0·W0·R1) + RoPE (Lin companion, P0·W0·R0) + 32k vocab (Emb, P0·W0·R2).",
      "specs": "7B / 13B / 33B / 65B dense, MHA, SwiGLU, Pre-RMSNorm, RoPE, 2k ctx, 1T–1.4T tokens.",
      "trainingNote": "Established the canonical open-weight baseline reused by Qwen 1, Mistral, and Gemma 1.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Every component maps cleanly to existing (P0·W0) and (P4·W0·R1) primitives."
    },
    {
      "id": "llama-2-2023",
      "name": "Llama 2 (2023)",
      "origin": "Touvron et al. (2023), Llama 2: Open Foundation and Fine-Tuned Chat Models (arXiv:2307.09288)",
      "summary": "Zero new (P, W, R) cells: adopts GQA (Sda isotope, P4·W0·R1) in 34B/70B to cut KV-cache data movement (B), doubles context to 4k, and scales training to 2T tokens with RLHF.",
      "specs": "7B / 13B (MHA) / 34B / 70B (GQA), 4k context, 2T tokens, 32k vocab.",
      "trainingNote": "GQA moves 34B/70B down in Data Movement (B) on the Compute Atlas without leaving P4·W0·R1.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 5 canonical primitives as Llama 1."
    },
    {
      "id": "llama-3-2024",
      "name": "Llama 3 (2024)",
      "origin": "Meta Llama Team (2024), The Llama 3 Herd of Models (arXiv:2407.21783)",
      "summary": "Zero new (P, W, R) cells: standardizes GQA across all scales (8B / 70B / 405B), expands vocabulary to 128k (Emb), extends context to 128k, and scales pretraining to 15T tokens.",
      "specs": "8B / 70B / 405B dense, GQA across all sizes, 128k vocab, 128k context, ~15T tokens.",
      "trainingNote": "Pure scaling & GQA standardization across the exact same 5 primitives.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "405B remains one of the largest open-weight dense Transformers."
    },
    {
      "id": "llama-4-2025",
      "name": "Llama 4 (2025)",
      "origin": "Meta AI (April 2025 public release), Llama 4 Scout & Maverick",
      "summary": "Zero new (P, W, R) cells: introduces MoE with a shared expert (Ffn isotope, P0·W0·R3), iRoPE (interleaved RoPE + NoPE every 4th layer + attention temp scaling inside Sda/Lin), and native early-fusion multimodality up to 10M context.",
      "specs": "Scout: 109B/17B active (16 experts, 10M ctx); Maverick: 400B/17B active (128 experts, 1M ctx); iRoPE + shared expert.",
      "trainingNote": "iRoPE + NoPE stay inside P4·W0·R1 / P0·W0·R0; MoE + shared expert stays inside P0·W0·R3.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Public release model cards (no standalone arXiv ID asserted)."
    },
    {
      "id": "muse-2026",
      "name": "Muse (2026)",
      "origin": "Meta Superintelligence Labs (2026), Muse Spark & Muse Glimmer 1.5 (succeeding Llama)",
      "summary": "Opens the Swa cell (P1·W0·R1): dense causal decoder using a 3:1 local–global hybrid (3× Sliding Window Attention w=2048 + 1× global GQA 16:1), SwiGLU (~3× ratio), native ViT-G/14 (~1.8B) vision encoder, and DFlash block-diffusion speculative decoding.",
      "specs": "Glimmer 1.5 (30B): 3:1 SWA (w=2048, RoPE θ=500k) + global GQA (32 Q : 2 KV, 16:1), d=6656, d_ff=19968, 1M+ ctx, 4-bit QAT / DFlash speculative decode.",
      "trainingNote": "Note: Meta's Muse LLM family (2026) is distinct from Google's masked text-to-image Muse paper (arXiv:2301.00704).",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Public release documentation (no standalone arXiv ID asserted). DFlash speculative decoding and multi-agent context compaction are Level 3 / inference-control primitives."
    },
    {
      "id": "gemma-1-2024",
      "name": "Gemma 1 (2024)",
      "origin": "Gemma Team, Google DeepMind (2024), Gemma: Open Models Based on Gemini Research and Technology (arXiv:2403.08295)",
      "summary": "Zero new (P, W, R) cells: lightweight Gemini-derived dense decoder using MQA (2B) / MHA (7B) inside Sda, GeGLU (Ffn), RMSNorm (Ln), RoPE (Lin), and a large 256k SentencePiece vocab (Emb).",
      "specs": "2B (MQA) / 7B (MHA), GeGLU, RMSNorm, RoPE, 256k vocab (weight-tied), 8k ctx, up to 6T tokens.",
      "trainingNote": "Shares the exact 5 primitives of Transformer (2017) & Llama 1.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Pure dense baseline before Gemma 2 introduced interleaved SWA."
    },
    {
      "id": "gemma-2-2024",
      "name": "Gemma 2 (2024)",
      "origin": "Gemma Team, Google DeepMind (2024), Gemma 2: Improving Open Language Models at a Practical Size (arXiv:2408.00118)",
      "summary": "Zero new (P, W, R) cells: introduces 1:1 interleaved local SWA (P1·W0·R1) + global GQA (P4·W0·R1), logit soft-capping (tanh(x/c)·c inside R3), Pre+Post RMSNorm, and teacher knowledge distillation.",
      "specs": "2B / 9B / 27B dense, 1:1 SWA + GQA, logit soft-capping, Pre+Post RMSNorm, knowledge distillation.",
      "trainingNote": "Pioneered the interleaved SWA + global GQA recipe later widened by Gemma 3/4 and Meta Muse.",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Knowledge distillation is a training objective rather than a new sequence-state primitive."
    },
    {
      "id": "gemma-3-2025",
      "name": "Gemma 3 (2025)",
      "origin": "Gemma Team, Google DeepMind (2025), Gemma 3 Technical Report (arXiv:2503.19786)",
      "summary": "Zero new (P, W, R) cells: shifts local:global ratio to 5:1 (5× Swa + 1× global GQA Sda) to curb 128k KV-cache memory, adds QK-Norm (Ln isotope), and introduces native multimodal vision input.",
      "specs": "1B / 4B / 12B / 27B, 5:1 SWA + global GQA, QK-Norm, 128k ctx, multimodal SigLIP vision encoder.",
      "trainingNote": "Moves KV growth down significantly by making 83% of attention layers fixed-window Swa (P1·W0·R1).",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 6 primitives as Gemma 2 with a 5:1 ratio shift."
    },
    {
      "id": "gemma-4-2026",
      "name": "Gemma 4 (2026)",
      "origin": "Gemma Team, Google DeepMind (2026), Gemma 4 Technical Report (arXiv:2607.02770)",
      "summary": "Zero new (P, W, R) cells: adds single-token Per-Layer Embeddings (PLE, Emb isotope P0·W0·R2 on E2B/E4B), cross-layer KV sharing & global K=V reuse (Sda), p-RoPE (p=0.25, Lin), 4:1 / 5:1 SWA + GQA, MoE (26B-A4B, Ffn), and an encoder-free 12B multimodal variant.",
      "specs": "E2B (2.3B eff / 5.1B tot), E4B (4.5B eff / 8B tot), 12B (encoder-free), 31B dense, 26B-A4B MoE (~4B active); p-RoPE + KV sharing + QAT + MTP.",
      "trainingNote": "Subtle distinction: Gemma 4's single-token PLE lives in Emb (P0·W0·R2), whereas Qwen 4's n-gram hash PLE & DeepSeek Engram live in Eng (P1·W0·R2).",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "QAT & MTP drafters are Level 3 / speculative-decoding optimizations."
    },
    {
      "id": "rwkv-4-2023",
      "name": "RWKV-4 (2023)",
      "origin": "Peng et al. (2023, EMNLP 2023), RWKV: Reinventing RNNs for the Transformer Era (arXiv:2305.13048)",
      "summary": "Opens P1·W1·R1 (Wkv4): fixed time-decay vector state with ratio normalization, paired with 2-tap Token Shift (Conv isotope) and ReLU² Channel Mix (Ffn isotope). First linear-time RNN scaled to 14B.",
      "specs": "Vector state (a_t, b_t) O(d), static learned decay e^{−w}, token shift (k=2), ReLU² FFN, up to 14B params.",
      "trainingNote": "Proved parallelizable training + O(1) RNN decode at LLM scale.",
      "components": [
        "rwkv-4-wkv",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Classic LTI fixed-rule anchor inside column W1."
    },
    {
      "id": "rwkv-5-2024",
      "name": "RWKV-5 Eagle",
      "origin": "Peng et al. (2024), Eagle and Finch: RWKV with Matrix-Valued States and Dynamic Recurrence (arXiv:2404.05892)",
      "summary": "Opens P1·W1·R0 (Wkv5): upgrades RWKV-4 vector state to multi-head matrix-valued state and drops denominator normalization (R1 → R0) while keeping static decay (W1).",
      "specs": "Multi-head matrix state, static learned decay w, linear readout + GroupNorm, SiLU receptance gate, RWKV World tokenizer.",
      "trainingNote": "Illustrates moving strictly from R1 (ratio norm) to R0 (linear) inside W1.",
      "components": [
        "rwkv-5-eagle-wkv",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Co-published with RWKV-6 Finch in the same paper."
    },
    {
      "id": "rwkv-6-2024",
      "name": "RWKV-6 Finch",
      "origin": "Peng et al. (2024), Eagle and Finch: RWKV with Matrix-Valued States and Dynamic Recurrence (arXiv:2404.05892)",
      "summary": "Zero new cells vs Mamba: adds LoRA data-dependent dynamic decay w_t and ddlerp token shift, moving RWKV one column right from W1 into S6 (P1·W2·R0)!",
      "specs": "Matrix state, data-dependent diagonal LoRA decay w_t, ddlerp token shift, 1.12T-token World v2 corpus.",
      "trainingNote": "Shares P1·W2·R0 directly with Mamba-1/2/3.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Bridges RWKV-5 (W1) directly to RWKV-7 (W3)."
    },
    {
      "id": "rwkv-7-2025",
      "name": "RWKV-7 Goose",
      "origin": "Peng et al. (2025), RWKV-7 \"Goose\" with Expressive Dynamic State Evolution (arXiv:2503.14456)",
      "summary": "Moves RWKV into W3 (Gdn family, P1·W3·R0): generalized delta rule with vector-valued decay diag(w_t) and relaxed value replacement — recognizing all regular languages while staying parallelizable.",
      "specs": "0.19B–2.9B params, 3.1T multilingual corpus, vector-valued gating + generalized delta rule, O(1) decode state.",
      "trainingNote": "Completes RWKV's march across W1 (4/5) → W2 (6) → W3 (7)!",
      "components": [
        "gated-deltanet",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Shares P1·W3·R0 with Gated DeltaNet and DeltaProduct."
    },
    {
      "id": "rwkv-8-2026",
      "name": "RWKV-8 ROSA",
      "origin": "Bo Peng (2025), RWKV-8 Heron / ROSA; ROSA-Tuning (arXiv:2602.02499, Feb 2026)",
      "summary": "Opens the atlas's first W4 cell (Rosa, P4·W4·R2): neurosymbolic fusion of RWKV-7 (P1·W3·R0) with a parameter-free online Suffix Automaton (≤ 2n−1 states, ~10–40 B/tok) for exact lossless symbolic retrieval.",
      "specs": "Online SAM (exact longest-suffix match, zero dot products/softmax), asynchronous CPU-GPU execution, paired with RWKV-7.",
      "trainingNote": "Crosses the Parallel-Scan Boundary (W3 | W4) into general nonlinear graph mutation.",
      "components": [
        "rwkv-8-rosa",
        "gated-deltanet",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Dramatic Compute Atlas outlier: integer ops & bytes orders of magnitude below neural attention at D=O(n)."
    },
    {
      "id": "kimi-k1.5-2025",
      "name": "Kimi k1.5 (2025)",
      "origin": "Kimi Team, Moonshot AI (2025), Kimi k1.5: Scaling Reinforcement Learning with LLMs (arXiv:2501.12599)",
      "summary": "Zero new (P, W, R) cells: joint text+vision Transformer (Sda, Ffn, Ln, Emb, Lin) scaling long-CoT RL to 128k context without MCTS/value models, paired with long2short distillation.",
      "specs": "Multimodal Transformer, 128k RL rollouts, partial rollout infra, long2short DPO/rejection distillation.",
      "trainingNote": "RL scaling and long2short are post-training policies rather than new sequence-state elements.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Shares exact base primitives with Transformer (2017)."
    },
    {
      "id": "kimi-k2-2025",
      "name": "Kimi K2 (2025)",
      "origin": "Kimi Team, Moonshot AI (2025), Kimi K2: Open Agentic Intelligence (arXiv:2507.20534)",
      "summary": "Zero new (P, W, R) cells: 1T total / 32B active MoE (Ffn) paired with MLA (Sda isotope), trained spike-free on 15.5T tokens using the MuonClip optimizer (QK-clip).",
      "specs": "1T total / 32B active MoE, MLA, MuonClip optimizer, 15.5T tokens, agentic RL post-training.",
      "trainingNote": "MuonClip (QK-clip) is a training optimizer stabilizing attention logits.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 5 canonical primitives as DeepSeek-V2/V3."
    },
    {
      "id": "kimi-k2.5-2026",
      "name": "Kimi K2.5 (2026)",
      "origin": "Kimi Team, Moonshot AI (2026), Kimi K2.5: Visual Agentic Intelligence (arXiv:2602.02276)",
      "summary": "Zero new (P, W, R) cells: jointly pretrained text+vision evolution of Kimi K2 (MLA + MoE) with parallel sub-agent Agent Swarm orchestration (up to 4.5× latency reduction).",
      "specs": "Native text+vision MoE + MLA, zero-vision SFT + joint RL, parallel Agent Swarm orchestration.",
      "trainingNote": "Agent Swarm is an inference orchestration primitive rather than a new layer cell.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 5 canonical primitives as Kimi K2."
    },
    {
      "id": "kimi-linear-2025",
      "name": "Kimi Linear / KDA",
      "origin": "Kimi Team, Moonshot AI (2025), Kimi Linear: An Expressive, Efficient Attention Architecture (arXiv:2510.26692)",
      "summary": "Zero new (P, W, R) cells — 3:1 hybrid pairing 3× Kimi Delta Attention (KDA, Gdn isotope P1·W3·R0 with per-channel diagonal gating & DPLR chunkwise WY) + 1× MLA (Sda isotope P4·W0·R1). Extended by Complex KDA (CKDA, 2026).",
      "specs": "3:1 KDA + MLA hybrid, DPLR chunkwise WY algorithm, 75% KV reduction, up to 6× decode throughput at 1M ctx.",
      "trainingNote": "Mirrors Qwen 3.5's 3:1 hybrid pattern, swapping GQA for MLA as the global layer.",
      "components": [
        "gated-deltanet",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "KDA shares P1·W3·R0 directly with Gated DeltaNet, DeltaProduct, and RWKV-7 Goose."
    },
    {
      "id": "glm-4-2024",
      "name": "GLM-130B / GLM-4",
      "origin": "GLM Team, Zhipu AI (2024), ChatGLM: A Family of Large Language Models from GLM-130B to GLM-4 All Tools (arXiv:2406.12793)",
      "summary": "Zero new (P, W, R) cells: classic dense Transformer backbone (Sda, SwiGLU Ffn, RMSNorm Ln, RoPE Lin, Emb) paired with multi-stage alignment and native All Tools orchestration.",
      "specs": "GLM-130B through GLM-4 dense lineup, All Tools (browsing, code, vision) agentic wrapper.",
      "trainingNote": "All 5 layer components match the Transformer / Llama baseline.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Foundation leading into GLM-4.5 MoE and GLM-5 sparse attention."
    },
    {
      "id": "glm-4.5-2025",
      "name": "GLM-4.5 (2025)",
      "origin": "GLM Team, Zhipu AI (2025), GLM-4.5: Agentic, Reasoning, and Coding Foundation Models (arXiv:2508.06471)",
      "summary": "Zero new (P, W, R) cells: deeper-yet-narrower MoE (355B total / 32B active, Ffn isotope) + Sda + hybrid thinking/non-thinking modes trained on 23T tokens with slime async RL.",
      "specs": "355B / 32B active MoE (+ Air variant), 23T tokens, slime async RL infrastructure, hybrid thinking.",
      "trainingNote": "Also paired with GLM-4.5V (arXiv:2507.01006) multimodal RLCS reasoning.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 5 canonical primitives before GLM-5 adopts DSA."
    },
    {
      "id": "glm-5-2026",
      "name": "GLM-5 (2026)",
      "origin": "GLM Team, Zhipu AI (2026), GLM-5: from Vibe Coding to Agentic Engineering (arXiv:2602.15763)",
      "summary": "Zero new (P, W, R) cells: adopts DeepSeek Sparse Attention (Dsa, P4·W0·R2) alongside MoE (Ffn) and async RL for long-horizon agentic engineering.",
      "specs": "DSA sparse attention (P4·W0·R2) + MoE + async RL pipeline for long-context coding agents.",
      "trainingNote": "Third independent frontier family converging on Dsa (P4·W0·R2) after DeepSeek-V3.2/V4 and Qwen 4!",
      "components": [
        "deepseek-sparse-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Independent cross-lab convergence on sparse indexed linear-KV attention."
    },
    {
      "id": "nemotron-4-2024",
      "name": "Nemotron-4 340B",
      "origin": "NVIDIA (2024), Nemotron-4 340B Technical Report (arXiv:2406.11704)",
      "summary": "Zero new (P, W, R) cells: dense GQA Transformer (Sda, ReLU² Ffn, Ln, RoPE Lin, Emb) featuring ~98% synthetic alignment data and reward-model distillation.",
      "specs": "340B dense (Base, Instruct, Reward), GQA, ReLU², RoPE, ~98% synthetic post-training data.",
      "trainingNote": "Same 5 canonical primitives as Llama 2/3.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Foundation before Nemotron-H shifted to Mamba-2 hybrids."
    },
    {
      "id": "nemotron-h-2025",
      "name": "Nemotron-H (2025)",
      "origin": "NVIDIA (2025), Nemotron-H: A Family of Accurate and Efficient Hybrid Mamba-Transformer Models (arXiv:2504.03624)",
      "summary": "Zero new (P, W, R) cells: replaces most self-attention layers with Mamba-2 SSD (S6, P1·W2·R0) + Conv (P1·W0·R0) while keeping a small fraction of GQA attention (Sda, P4·W0·R1), trained in FP8 with MiniPuzzle pruning.",
      "specs": "8B / 47B / 56B hybrid Mamba-2 + GQA, FP8 training, MiniPuzzle compression (56B → 47B), up to 3× faster inference.",
      "trainingNote": "First major production hybrid pairing S6 (Mamba-2) directly with sparse Sda (GQA).",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "FP8 and MiniPuzzle are Level 3 / compression primitives."
    },
    {
      "id": "nemotron-3-nano",
      "name": "Nemotron 3 Nano",
      "origin": "NVIDIA (Dec 2025), Nemotron 3 Nano (arXiv:2512.20848; family overview arXiv:2512.20856)",
      "summary": "Zero new (P, W, R) cells: hybrid Mamba-2 (S6) + sparse GQA (Sda) + MoE (Ffn) + Conv1d supporting 1M context, tuned with NeMo Gym multi-environment RL.",
      "specs": "Hybrid Mamba-2 + MoE + GQA, 1M context, enable_thinking budget control, NeMo Gym RL.",
      "trainingNote": "Reuses the exact 7 primitives of Nemotron-H, adding MoE sparsity inside Ffn (P0·W0·R3).",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 7 canonical primitives as Nemotron-H."
    },
    {
      "id": "nemotron-3-super-ultra",
      "name": "Nemotron 3 Super/Ultra",
      "origin": "NVIDIA (2026), Nemotron 3 Super (arXiv:2604.12374) & Ultra (arXiv:2606.15007)",
      "summary": "Zero new (P, W, R) cells: adds LatentMoE (projects tokens into a low-rank latent space before routing — Ffn isotope P0·W0·R3), Multi-Token Prediction (MTP), and native NVFP4 pretraining (Level 3!) atop the Mamba-2 + GQA hybrid.",
      "specs": "Mamba-2 (S6) + LatentMoE (Ffn) + sparse GQA (Sda), MTP heads, native NVFP4 pretraining on Blackwell, 1M context.",
      "trainingNote": "NVFP4 native pretraining is a pure Level 3 Realization milestone; LatentMoE stays inside P0·W0·R3.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Matches Nemotron 3 Nano's 7 canonical (P, W, R) primitives."
    },
    {
      "id": "mistral-7b-2023",
      "name": "Mistral 7B (2023)",
      "origin": "Jiang et al. (2023), Mistral 7B (arXiv:2310.06825)",
      "summary": "Zero new (P, W, R) cells: popularized rolling-buffer Sliding Window Attention (Swa, w=4096, P1·W0·R1) paired with GQA (Sda, P4·W0·R1), SwiGLU, RMSNorm, and RoPE.",
      "specs": "7.3B dense, SWA (w=4096, rolling buffer KV cache) + GQA, SwiGLU, RMSNorm, RoPE.",
      "trainingNote": "Beat Llama 2 13B and Llama 1 34B via SWA + GQA efficiency.",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Foundation for Mixtral."
    },
    {
      "id": "mixtral-2024",
      "name": "Mixtral 8×7B / 8×22B",
      "origin": "Jiang et al. (2024), Mixtral of Experts (arXiv:2401.04088)",
      "summary": "Zero new (P, W, R) cells: replaces Mistral 7B's dense FFN with Sparse MoE (8 experts, top-2 routed per token — Ffn isotope P0·W0·R3).",
      "specs": "8×7B: 46.7B total / 12.9B active; 8×22B: 141B / 39B active; GQA + SWA + top-2 MoE.",
      "trainingNote": "Landmark open-weight Sparse MoE model proving top-2 routing at high throughput.",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 6 canonical primitives as Mistral 7B."
    },
    {
      "id": "codestral-mamba-2024",
      "name": "Codestral Mamba",
      "origin": "Mistral AI (2024 public release, co-designed with Gu & Dao)",
      "summary": "Zero new (P, W, R) cells: pure Mamba-2 SSD (S6, P1·W2·R0) + short Conv1d (P1·W0·R0) 7.3B linear-time code model supporting 256k context.",
      "specs": "7.3B pure Mamba-2 SSD, 256k ctx, O(1) decode state, Apache 2.0.",
      "trainingNote": "Matches Mamba-2's exact 6 canonical primitives.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Public release model card (no standalone arXiv ID asserted)."
    },
    {
      "id": "magistral-2025",
      "name": "Magistral (2025)",
      "origin": "Mistral AI (2025 public release), Magistral Small & Medium",
      "summary": "Zero new (P, W, R) cells: reasoning model built on Mistral Small/Medium 3 using pure ground-up RLVR (no external distillation traces).",
      "specs": "Dense Sda + Ffn + Ln + Emb + Lin, trained with asynchronous pure text RLVR.",
      "trainingNote": "RLVR is a post-training policy rather than a new sequence-state cell.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Public release documentation (no standalone arXiv ID asserted)."
    },
    {
      "id": "mistral-3-2025",
      "name": "Mistral 3 (Large 3 / Ministral)",
      "origin": "Mistral AI (2025 public release), Mistral Large 3 & Ministral 3",
      "summary": "Zero new (P, W, R) cells: Mistral Large 3 returns to Sparse MoE (675B / 41B active, native multimodal, 256k ctx); Ministral 3 (3B/8B/14B) uses Cascade Distillation.",
      "specs": "Large 3: 675B / 41B active MoE, 256k ctx, Apache 2.0; Ministral 3: 3B/8B/14B dense via Cascade Distillation.",
      "trainingNote": "Cascade Distillation is a pruning + logit-distillation training recipe.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Public release model cards (no standalone arXiv ID asserted)."
    },
    {
      "id": "deberta-2020",
      "name": "DeBERTa (2020)",
      "origin": "He et al. (2020), DeBERTa: Decoding-enhanced BERT with Disentangled Attention (arXiv:2006.03654)",
      "summary": "Zero new (P, W, R) cells: disentangled content-to-position attention + enhanced mask decoder (Sda isotope, P4·W0·R1) that surpassed human baselines on SuperGLUE.",
      "specs": "Encoder-only Transformer with separate content and relative-position vectors in attention plus absolute-position enhanced mask decoder.",
      "trainingNote": "Disentangled attention enriches positional scoring inside Sda without altering the (P, W, R) state algebra.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Canonical Microsoft Research Transformer attention refinement."
    },
    {
      "id": "retnet-2023",
      "name": "RetNet (2023)",
      "origin": "Sun et al. (2023), Retentive Network: A Successor to Transformer for Large Language Models (arXiv:2307.08621)",
      "summary": "Zero new (P, W, R) cells: Multi-Scale Retention (S_n = γ S_{n−1} + K_nᵀ V_n, y_n = Q_n S_n) occupied P1·W1·R0 nine months before RWKV-5 Eagle (arXiv:2404.05892) with fixed decay γ and parallel/recurrent/chunkwise duality.",
      "specs": "Fixed multi-scale scalar decay γ ∈ (0,1) per head, complex RoPE-style Θ rotation, GroupNorm after retention; parallel training, O(1) recurrent decode, O(n) chunkwise mode.",
      "trainingNote": "Chronologically precedes RWKV-5 Eagle in P1·W1·R0; documented inside the same canonical cell (0 duplicate cells).",
      "components": [
        "rwkv-5-eagle-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Exact P1·W1·R0 sibling/predecessor to RWKV-5 Eagle (see Wkv5 isotopes)."
    },
    {
      "id": "longnet-2023",
      "name": "LongNet (2023)",
      "origin": "Ding et al. (2023), LongNet: Scaling Transformers to 1,000,000,000 Tokens (arXiv:2307.02486)",
      "summary": "Zero new (P, W, R) cells: Dilated Attention expands attention stride exponentially with distance to reach 1B-token training in O(n) compute (Sda sparse-mask isotope, P4·W0·R1).",
      "specs": "Segmented, exponentially dilated attention masks with mixed segment lengths; distributed sequence parallelism across nodes.",
      "trainingNote": "Fixed geometric sparsity pattern is a structural mask isotope of Sda rather than a new write algebra.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Early milestone in sub-quadratic long-context attention scaling."
    },
    {
      "id": "phi-1-2-2023",
      "name": "Phi-1 / 1.5 / 2 (2023)",
      "origin": "Gunasekar et al. (2023), arXiv:2306.11644 (Phi-1); Li et al. (2023), arXiv:2309.05463 (Phi-1.5); Phi-2 (Dec 2023 public release)",
      "summary": "Zero new (P, W, R) cells: standard dense Transformer family proving the \"Textbooks Are All You Need\" synthetic-data-quality thesis at 1.3B–2.7B scale.",
      "specs": "Phi-1 / 1.5: 1.3B dense; Phi-2: 2.7B dense. Standard causal attention + FFN + LayerNorm + RoPE (partial).",
      "trainingNote": "Breakthrough is data curation & synthetic textbooks, not sequence-state algebra. Phi-2 has no standalone arXiv technical report.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Only verified arXiv IDs (2306.11644, 2309.05463) cited for Phi-1/1.5; Phi-2 marked as public release."
    },
    {
      "id": "bitnet-2025",
      "name": "BitNet / b1.58 / 2B4T",
      "origin": "Wang et al. (2023), arXiv:2310.11453; Ma et al. (2024), arXiv:2402.17764; BitNet b1.58 2B4T (2025), arXiv:2504.12285",
      "summary": "Zero new (P, W, R) cells: native 1-bit ({−1,+1}) and ternary 1.58-bit ({−1,0,+1}) BitLinear weights cut multiply/energy costs drastically in Level 2/3 while keeping the exact same Transformer state algebra.",
      "specs": "2B4T: native ternary {-1, 0, +1} weights across 2B params trained on 4T tokens (FP8/INT8 activations, SubLN, ReLU²).",
      "trainingNote": "Weight quantization transforms arithmetic/energy (Level 2/3 hardware realization), not the (P, W, R) state-space class.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Canonical illustration of why Level 3 hardware/precision stays separated from Level 1 primitives."
    },
    {
      "id": "phi-3-2024",
      "name": "Phi-3 / 3.5-MoE (2024)",
      "origin": "Abdin et al. (2024), Phi-3 Technical Report (arXiv:2404.14219)",
      "summary": "Zero new (P, W, R) cells: spans dense Phi-3-mini (3.8B), Phi-3-small (7B, alternating dense + blocksparse attention), Phi-3-medium (14B), and Phi-3.5-MoE (16×3.8B, 6.6B active).",
      "specs": "3.8B–14B dense + 16×3.8B sparse MoE (6.6B active); blocksparse attention layers in Phi-3-small; up to 128k context.",
      "trainingNote": "Blocksparse attention is an Sda sparsity isotope; MoE routing is an Ffn isotope (P0·W0·R3).",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Phone-class SLM lineup extending the Phi synthetic data recipe."
    },
    {
      "id": "yoco-2024",
      "name": "YOCO (2024)",
      "origin": "Sun et al. (2024), You Only Cache Once: Decoder-Decoder Architectures for Language Models (arXiv:2405.05254)",
      "summary": "Zero new (P, W, R) cells: splits layers into a self-decoder (Swa or RetNet P1·W1·R0) producing ONE shared global KV cache consumed by all cross-decoder Sda layers — slashes KV memory ~L/2×.",
      "specs": "Decoder-decoder topology: lower half uses local SWA or gated Retention (P1·W1·R0); upper half cross-attends to a single cached KV state.",
      "trainingNote": "Architectural cache-sharing topology (Level 2 data-movement win on B) combining existing Swa, Wkv5/RetNet, and Sda primitives.",
      "components": [
        "scaled-dot-product-attention",
        "sliding-window-attention",
        "rwkv-5-eagle-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Key Microsoft Research KV-cache sharing blueprint."
    },
    {
      "id": "samba-2024",
      "name": "Samba (2024)",
      "origin": "Ren et al. (2024), Samba: Simple Hybrid State Space Models for Efficient Unlimited Context Language Modeling (arXiv:2406.07522)",
      "summary": "Zero new (P, W, R) cells: interleaves Mamba (S6 + Conv, P1·W2·R0 / P1·W0·R0) with local Sliding Window Attention (Swa, w=2048, P1·W0·R1) — a strictly O(1)-state hybrid extrapolating to 1M+ tokens.",
      "specs": "Layer-wise Mamba + SWA (w=2048) + MLP; strictly bounded KV cache (no global P4 attention layer), zero-shot length extrapolation.",
      "trainingNote": "Clean textbook composition proving S6 + Swa covers both streaming compression and sharp local recall in O(1) memory.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "sliding-window-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Zero P4 global-state layers — entire molecule stays in P0–P1."
    },
    {
      "id": "diff-transformer-2024",
      "name": "Diff Transformer (2024)",
      "origin": "Ye et al. (2024), Differential Transformer (arXiv:2410.05258)",
      "summary": "Zero new (P, W, R) cells: replaces single softmax attention with differential attention (softmax(Q₁K₁ᵀ) − λ softmax(Q₂K₂ᵀ)) V + GroupNorm to cancel common-mode attention noise (Sda isotope, P4·W0·R1).",
      "specs": "Split Q/K into two halves with learnable scalar λ; subtracts two softmax maps before multiplying V; append-only O(n) KV cache.",
      "trainingNote": "Reduces attention sinks & hallucinations as an Sda readout isotope without changing state growth or write algebra.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Notable noise-canceling attention variant from Microsoft Research."
    },
    {
      "id": "phi-4-2025",
      "name": "Phi-4 / Mini / Reasoning",
      "origin": "Abdin et al. (2024), arXiv:2412.08905; Mini/MM (2025), arXiv:2503.01743; Reasoning (2025), arXiv:2504.21318 & 2504.21233; Vision-15B (2026), arXiv:2603.03975",
      "summary": "Zero new (P, W, R) cells: 14B dense STEM model, 3.8B Mini/Multimodal via Mixture-of-LoRAs, SFT+RLVR reasoning variants, and Phi-4-reasoning-vision-15B.",
      "specs": "Phi-4: 14B dense; Mini/MM: 3.8B GQA + 200k vocab + modular vision/speech LoRA adapters; Reasoning: 32k ctx think+answer format.",
      "trainingNote": "Advances stem from synthetic pre-training, Mixture-of-LoRAs, and SFT+RL post-training — same 5 core Transformer primitives.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Complete Phi-4 dense text, multimodal, and reasoning lineage."
    },
    {
      "id": "mai-thinking-1-2026",
      "name": "MAI-Thinking-1 (2026)",
      "origin": "Microsoft AI (2026 public release, unveiled at Microsoft Build)",
      "summary": "Zero new (P, W, R) cells: Microsoft AI flagship sparse MoE Transformer (~1T total / 35B active, 256k context) with adaptive reasoning effort.",
      "specs": "~1T total / 35B active sparse MoE, 256k context, adaptive test-time reasoning effort, zero third-party distillation.",
      "trainingNote": "Sparse MoE routing is an Ffn isotope (P0·W0·R3); adaptive reasoning is a test-time policy, not a new state-algebra cell.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Public release documentation (no standalone arXiv ID asserted)."
    },
    {
      "id": "lightning-attn-2-2024",
      "name": "Lightning Attention-2",
      "origin": "Qin et al. (2024), Lightning Attention-2: A Free Lunch for Handling Unlimited Sequence Lengths in Large Language Models (arXiv:2401.04658)",
      "summary": "Zero new (P, W, R) cells: block-tiled intra- + inter-block linear attention with fixed per-head decay λ (M_ij = λ^{i−j}) — same P1·W1·R0 cell as RetNet and RWKV-5 Eagle, with a major Level 2 SRAM-tiling speedup eliminating cumsum.",
      "specs": "Fixed decay λ ∈ (0,1] (λ=1 gives undecayed linear attention), Triton block-wise intra-block masked matmul + inter-block KV state recurrence.",
      "trainingNote": "Textbook Level 2 algorithm innovation (avoiding cumsum bottlenecks in B) inside the existing P1·W1·R0 primitive.",
      "components": [
        "rwkv-5-eagle-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Foundation for MiniMax-01 and MiniMax-M1 hybrid attention."
    },
    {
      "id": "minimax-01-2025",
      "name": "MiniMax-01 (2025)",
      "origin": "MiniMax (2025), MiniMax-01: Scaling Foundation Models with Lightning Attention (arXiv:2501.08313)",
      "summary": "Zero new (P, W, R) cells: 456B / 45.9B active sparse MoE (32 experts) with 80 layers in exact 7:1 ratio — 70 Lightning Attention layers (Wkv5, P1·W1·R0) + 10 Softmax Attention layers (Sda, P4·W0·R1), scaling to 4M tokens.",
      "specs": "456B total / 45.9B active MoE (32 experts), 80 layers (70 Wkv5/Lightning + 10 Sda), 1M training / 4M inference context; text + VL.",
      "trainingNote": "Demonstrated that 7:1 fixed-decay linear attention + sparse softmax preserves needle-in-haystack recall at 4M context.",
      "components": [
        "rwkv-5-eagle-wkv",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Flagship open-weight Lightning Attention hybrid."
    },
    {
      "id": "minimax-m1-2025",
      "name": "MiniMax-M1 (2025)",
      "origin": "MiniMax (2025), MiniMax-M1: Scaling Test-Time Compute Efficiently with Lightning Attention (arXiv:2506.13585)",
      "summary": "Zero new (P, W, R) cells: open-weight 1M-ctx reasoning model built atop MiniMax-01 (7:1 Lightning + Softmax hybrid MoE, 456B / 45.9B active) trained with CISPO RL (clips importance-sampling weights rather than token updates).",
      "specs": "456B / 45.9B active, 40k & 80k thinking-budget checkpoints, 1M ctx; full RL run completed on 512 H800 GPUs in 3 weeks.",
      "trainingNote": "CISPO is an RL policy optimization rule, not a new sequence-state cell; hybrid linear attention slashes long-CoT RL FLOPs.",
      "components": [
        "rwkv-5-eagle-wkv",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Direct reasoning successor to MiniMax-01."
    },
    {
      "id": "minimax-m2-series-2026",
      "name": "MiniMax-M2 / M2.1–M2.7",
      "origin": "MiniMax (2026), The MiniMax-M2 Series: Mini Activations Unleashing Max Real-World Intelligence (arXiv:2605.26494)",
      "summary": "Zero new (P, W, R) cells: pivoted back from 7:1 hybrid to an ultra-sparse full-GQA MoE Transformer (229.9B / 9.8B active, 62 layers, 256 sigmoid-routed experts, MTP) across M2, M2.1, M2.5 (Forge RL), and M2.7.",
      "specs": "229.9B total / 9.8B active (~4.3%), 62 layers, GQA, 256 fine-grained experts, 192K ctx, 200K vocab, MTP, 29.2T tokens.",
      "trainingNote": "M2→M2.7 share the exact same base architecture; progress comes from SWE/AppDev data, Forge agentic RL, and self-evolving scaffolding.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "No standalone M3 generation — official lineage jumps from M2.7 to M4."
    },
    {
      "id": "minimax-m4-2026",
      "name": "MiniMax-M4 (2026)",
      "origin": "MiniMax (Dec 2026), MiniMax-M4: Scaling Model Intelligence Under Compute Constraints (arXiv:2612.11484)",
      "summary": "Zero new (P, W, R) cells: 2.74T / 66B active natively multimodal MoE (68 layers: 4 dense + 64 MoE, 4/384 routed + 1 shared) using MiniMax Sparse Attention 2 (MSA2 — Dsa, P4·W0·R2) in ALL 68 layers plus MFlashKV SSD offload.",
      "specs": "2.74T total / 66B active (~2.4%), 68 layers, MSA2 (4-to-1 pooled index selecting 128×16-token blocks over shared-KV MQA), 1M ctx via YaRN; MOPD RL.",
      "trainingNote": "MSA2 is a block-sparse dynamic-indexer isotope of Dsa (P4·W0·R2); MFlashKV offloads KV cache to SSD (Level 2/3 systems co-design).",
      "components": [
        "deepseek-sparse-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Flagship open-weight sparse-indexed multimodal MoE."
    },
    {
      "id": "jamba-1.0-2024",
      "name": "Jamba 1.0 (2024)",
      "origin": "Lieber et al. (2024), Jamba: A Hybrid Transformer-Mamba Language Model (arXiv:2403.19887)",
      "summary": "Zero new (P, W, R) cells: pioneered production Mamba-Transformer MoE at a 1:7 Attention-to-Mamba ratio (Sda + S6 + Conv + MoE Ffn), 52B total / 12B active.",
      "specs": "52B total / 12B active MoE, 1:7 Sda:Mamba repeating block layout, 256K ctx, sharp KV-cache reduction vs. pure Transformers.",
      "trainingNote": "Landmark proof that interleaving 1 global attention layer per 7 Mamba layers preserves in-context recall at scale.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "AI21 Labs first-generation hybrid SSM-Transformer MoE."
    },
    {
      "id": "jamba-1.5-2024",
      "name": "Jamba-1.5 Mini / Large",
      "origin": "AI21 Labs (2024), Jamba-1.5: Hybrid Transformer-Mamba Models at Scale (arXiv:2408.12570)",
      "summary": "Zero new (P, W, R) cells: scales the 1:7 Mamba-Transformer MoE recipe to Jamba-1.5 Mini (52B/12B) and Large (398B total / 94B active) with 256K effective context.",
      "specs": "Mini: 52B / 12B active; Large: 398B / 94B active MoE; 256K context window; ExpertsInt8 quantization.",
      "trainingNote": "Same 7 canonical primitives as Jamba 1.0; scaling + ExpertsInt8 kernel optimization live in Level 2/3.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Scaled enterprise hybrid SSM-Transformer."
    },
    {
      "id": "jamba-reasoning-3b-2025",
      "name": "Jamba Reasoning 3B",
      "origin": "AI21 Labs (2025 public release), Jamba Reasoning 3B",
      "summary": "Zero new (P, W, R) cells: compact 3B hybrid Mamba-Transformer reasoning model built for efficient long-context edge deployment.",
      "specs": "3B hybrid Mamba-Transformer, long-context edge reasoning.",
      "trainingNote": "Public model card release (no standalone arXiv ID asserted).",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Compact reasoning offshoot of the Jamba hybrid family."
    },
    {
      "id": "jamba-2-2025",
      "name": "Jamba 2 (3B / Mini 52B)",
      "origin": "AI21 Labs (public release, Apache 2.0), Jamba 2 Family",
      "summary": "Zero new (P, W, R) cells: open-weight enterprise SSM-Transformer family (3B dense + Mini 52B/12B active MoE, 256K ctx) focused on steerability and reliability.",
      "specs": "3B dense & Mini 52B total / 12B active MoE, 256K context, Apache 2.0.",
      "trainingNote": "Public release documentation (no standalone arXiv ID asserted).",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Same 7 canonical hybrid primitives as Jamba 1.0/1.5."
    },
    {
      "id": "zamba-1-2024",
      "name": "Zamba 1 (7B)",
      "origin": "Glorioso et al. (2024), Zamba: A Compact 7B SSM Hybrid Model (arXiv:2405.16712)",
      "summary": "Zero new (P, W, R) cells: pairs a Mamba-1 (S6 + Conv) backbone with ONE weight-shared global attention + MLP block repeated at intervals — cutting parameter and KV-cache overhead sharply.",
      "specs": "7B hybrid, Mamba-1 backbone + 1 shared Sda/MLP block invoked repeatedly across depth.",
      "trainingNote": "Weight sharing across depth is a parameter-reuse topology (Level 2), keeping the exact same 7 canonical primitives.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Zyphra first-generation shared-attention SSM hybrid."
    },
    {
      "id": "zamba2-2024",
      "name": "Zamba2 (1.2B / 2.7B / 7.4B)",
      "origin": "Glorioso et al. (2024), The Zamba2 Suite: Technical Report (arXiv:2411.15242)",
      "summary": "Zero new (P, W, R) cells: upgrades Mamba-1 → Mamba-2 SSD (S6 + Conv) and replaces the single shared block with two alternating shared attention blocks (ABAB) plus per-depth LoRA specialization.",
      "specs": "1.2B, 2.7B, and 7.4B hybrids; Mamba-2 SSD backbone + ABAB dual shared attention + depth-specific LoRA adapters on shared MLPs/attention.",
      "trainingNote": "Per-depth LoRA adapters specialize shared weights without altering (P, W, R) state algebra.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Trained on up to 3T tokens (Zyda-2)."
    },
    {
      "id": "zamba2-vl-2026",
      "name": "Zamba2-VL (1.2B / 2.7B / 7B)",
      "origin": "Shapourian et al. (2026), Zamba2-VL Technical Report (arXiv:2606.00390)",
      "summary": "Zero new (P, W, R) cells: couples a Qwen2.5-VL ViT vision encoder to the Zamba2 Mamba-2 + shared-attention backbone, cutting TTFT roughly an order of magnitude on edge devices.",
      "specs": "1.2B, 2.7B, 7B VLMs; Qwen2.5-VL ViT + connector + Zamba2 hybrid language backbone.",
      "trainingNote": "Multimodal edge VLM demonstrating near-constant recurrent state benefits in vision-language prefill.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Latest multimodal extension of the Zamba2 hybrid suite."
    },
    {
      "id": "lstm-1997",
      "name": "LSTM (1997 / 2000)",
      "origin": "Hochreiter & Schmidhuber (1997), Neural Computation 9(8):1735–1780 (doi:10.1162/neco.1997.9.8.1735); Gers et al. (2000), doi:10.1162/089976600300015015",
      "summary": "Opens P1·W4·R3 (Lstm): constant error carousel with hidden-state-dependent input/forget/output gates (W4, sequential D = O(n)) and tanh output-gated readout (R3).",
      "specs": "Fixed O(d) cell+hidden state (c_t, h_t); 4 dense gate projections; strictly sequential recurrence.",
      "trainingNote": "Solved vanishing gradients over long lags, becoming the dominant sequence primitive before Transformers (2017).",
      "components": [
        "lstm-cell",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Canonical occupant of P1·W4·R3."
    },
    {
      "id": "gru-2014",
      "name": "GRU (2014)",
      "origin": "Cho et al. (2014), Learning Phrase Representations using RNN Encoder-Decoder (EMNLP 2014, arXiv:1406.1078)",
      "summary": "Opens P1·W4·R0 (Gru): streamlines LSTM into reset + update gates over a single vector state h_t with direct linear state readout (R0).",
      "specs": "Fixed O(d) hidden state; 3 dense gate projections (~25% fewer params than LSTM); strictly sequential W4.",
      "trainingNote": "Direct h_t readout distinguishes GRU (R0) from LSTM output-gated tanh (R3).",
      "components": [
        "gru-cell",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Canonical occupant of P1·W4·R0."
    },
    {
      "id": "xlstm-2024",
      "name": "xLSTM (2024)",
      "origin": "Beck et al. (2024), xLSTM: Extended Long Short-Term Memory (arXiv:2405.04517)",
      "summary": "Opens P1·W2·R1 (mLstm): pairs parallelizable matrix-memory mLSTM (W2·R1, exponential gating + normalizer) with memory-mixing sLSTM (Lstm isotope, P1·W4·R3) and causal Conv1d.",
      "specs": "Residual xLSTM blocks alternating mLSTM (matrix state, parallelizable) and sLSTM (scalar mixing) + Conv1d + SwiGLU/MLP + LayerNorm.",
      "trainingNote": "Demonstrates the exact structural jump from W4 (sLSTM) to W2 (mLSTM) by dropping hidden-to-hidden mixing.",
      "components": [
        "xlstm-mlstm",
        "lstm-cell",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Extends Hochreiter 1997 LSTM into the billion-parameter LLM era."
    },
    {
      "id": "min-rnn-2024",
      "name": "minLSTM / minGRU (2024)",
      "origin": "Feng et al. (2024), Were RNNs All We Needed? (arXiv:2410.01201)",
      "summary": "Zero new (P, W, R) cells: strips hidden-state dependencies from LSTM/GRU gates and removes bounding tanh — collapsing BOTH straight from W4 (Lstm/Gru) into S6 (P1·W2·R0) for parallel scan!",
      "specs": "Input-only gates, linear/scale-invariant state updates, O(n) compute via parallel prefix scan (O(log n) depth).",
      "trainingNote": "Cleanest empirical proof in the atlas that removing h_{t−1} gate feedback moves a cell left across the W4→W2 boundary.",
      "components": [
        "selective-state-space-s6",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Collapses classic W4 RNNs into the exact same P1·W2·R0 cell as Mamba S6."
    },
    {
      "id": "xlstm-7b-2025",
      "name": "xLSTM 7B (2025)",
      "origin": "Beck et al. (2025), xLSTM 7B: A Recurrent LLM for Fast and Efficient Inference (arXiv:2503.13427, NXAI)",
      "summary": "Zero new (P, W, R) cells: drops sLSTM (W4) entirely to scale pure chunkwise-parallel mLSTM (P1·W2·R1) + SwiGLU FFN to 7B params on 2.3T tokens with O(1) decode state.",
      "specs": "7B dense recurrent LLM, pure mLSTM (no sLSTM, no attention), chunkwise-parallel kernels (mlstm_kernels), SwiGLU, RMSNorm.",
      "trainingNote": "Shows that pure P1·W2·R1 scales competitively with Llama/Mamba while staying strictly O(1) memory at decode.",
      "components": [
        "xlstm-mlstm",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Open-weight 7B scaled mLSTM foundation model (NXAI / JKU Linz)."
    },
    {
      "id": "ttt-2024",
      "name": "TTT (Linear & MLP)",
      "origin": "Sun et al. (2024), Learning to (Learn at Test Time): RNNs with Expressive Hidden States (arXiv:2407.04620)",
      "summary": "Zero new (P, W, R) cells: hidden state IS an inner model updated by self-supervised GD at test time (W_t = W_{t−1} − η∇ℓ). Splits right across W3|W4: TTT-Linear reduces to the Delta Rule (Gdn, P1·W3·R0); TTT-MLP lands in P1·W4·R3 (O(d²) nonlinear MLP isotope).",
      "specs": "TTT-Linear: f(x)=Wx (equivalent to Delta Rule / Gdn); TTT-MLP: 2-layer nonlinear MLP updated online inside the forward pass; linear O(n) complexity.",
      "trainingNote": "Textbook split showing how linear inner models stay in W3 (affine scan) while nonlinear MLP inner models cross into W4 (general nonlinear).",
      "components": [
        "gated-deltanet",
        "lstm-cell",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Note: P1·W4·R3 groups TTT-MLP with LSTM asymptotically in n, differing sharply in d-capacity (O(d²) vs O(d))."
    },
    {
      "id": "ttt-video-2025",
      "name": "TTT-Video (2025)",
      "origin": "Dalal et al. / Sun et al. (2025), One-Minute Video Generation with Test-Time Training (arXiv:2504.05298)",
      "summary": "Zero new (P, W, R) cells: injects TTT-MLP fast-weight layers (P1·W4·R3 isotope) into a pre-trained video Transformer (Sda/Swa) to generate coherent one-minute multi-scene videos.",
      "specs": "Pre-trained video Transformer augmented with expressive TTT-MLP layers for long-horizon temporal coherence across storyboard scenes.",
      "trainingNote": "Uses TTT-MLP as a high-capacity O(1)-in-n temporal state paired with attention.",
      "components": [
        "lstm-cell",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "First demonstration of TTT scaling to long-form multi-scene video synthesis."
    },
    {
      "id": "lact-2025",
      "name": "LaCT (TTT Done Right)",
      "origin": "Zhang et al. (2025), Test-Time Training Done Right (arXiv:2505.23884, MIT & Adobe Research)",
      "summary": "Zero new (P, W, R) cells: Large Chunk Test-Time Training (2K–1M-token chunks!) boosts GPU FLOPs utilization orders of magnitude, scales nonlinear TTT states up to 40% of params, and supports Muon online updates.",
      "specs": "Chunk size 2K–1M tokens; no custom CUDA kernels needed; validated on language, novel-view synthesis, and 14B autoregressive video diffusion.",
      "trainingNote": "Pure Level 2 execution breakthrough: replaces tiny 16–64-token online steps with hardware-saturated large chunks.",
      "components": [
        "lstm-cell",
        "sliding-window-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Also generalizes TTT beyond 1D sequences to sets and N-D grids."
    },
    {
      "id": "ttt-e2e-2025",
      "name": "TTT-E2E (2025)",
      "origin": "Tandon et al. / Sun et al. (2025), End-to-End Test-Time Training for Long Context (arXiv:2512.23675)",
      "summary": "Zero new (P, W, R) cells: replaces standalone TTT layers with a sliding-window Transformer (Swa, P1·W0·R1) whose weights continually update via next-token prediction at test time (meta-learned initialization).",
      "specs": "Constant inference latency (2.7× faster than full attention at 128K ctx) while matching full-attention scaling with context length.",
      "trainingNote": "End-to-end continual-learning framing of long context: short-term Swa + fast-weight adaptation in Ffn/Lin (P1·W4·R3 equivalent).",
      "components": [
        "sliding-window-attention",
        "lstm-cell",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Strictly O(1)-in-n KV footprint with full-attention-like context scaling."
    },
    {
      "id": "titans-2025",
      "name": "Titans (MAC / MAG / MAL)",
      "origin": "Behrouz, Zhong & Mirrokni (2025), Titans: Learning to Memorize at Test Time (arXiv:2501.00663, Google Research)",
      "summary": "Zero new (P, W, R) cells: deep MLP long-term neural memory updated by surprise momentum (S_t = η_t S_{t−1} − θ_t ∇ℓ) + forgetting (α_t) paired with local Swa (P1·W0·R1) in MAC/MAG/MAL layouts — ZERO P4 global layers!",
      "specs": "Surprise metric ∇‖M_{t−1}(k_t) − v_t‖² with data-dependent momentum η_t, LR θ_t, decay α_t; MAC/MAG/MAL variants; extrapolates past 2M tokens.",
      "trainingNote": "Linear memory case collapses into Gdn (P1·W3·R0); deep MLP memory lands in P1·W4·R3 (O(d²) associative isotope).",
      "components": [
        "lstm-cell",
        "gated-deltanet",
        "sliding-window-attention",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Like Samba, stays strictly in P0–P1 with zero quadratic global attention layers."
    },
    {
      "id": "miras-2025",
      "name": "MIRAS (2025)",
      "origin": "Behrouz et al. (2025/2026), It's All Connected: A Journey Through Test-Time Memorization, Attentional Bias, Retention, and Online Optimization (arXiv:2504.13173)",
      "summary": "Zero new (P, W, R) cells: unifying 4-pillar framework (memory architecture, attentional bias, retention gate, online optimizer) linking Transformers, Titans, and linear RNNs — yielding Moneta, Yaad, and Memora.",
      "specs": "Generalizes L2 bias (Delta/Titans) to Lp/Huber attentional bias (Moneta, Yaad) and probability-simplex retention (Memora).",
      "trainingNote": "Meta-framework spanning Gdn (P1·W3·R0) and deep nonlinear neural memory (P1·W4·R3) paired with local Swa.",
      "components": [
        "lstm-cell",
        "gated-deltanet",
        "sliding-window-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Conceptual sibling to our atlas's (P, W, R) classification of associative memories."
    },
    {
      "id": "atlas-behrouz-2025",
      "name": "ATLAS (2025)",
      "origin": "Behrouz et al. (2025), ATLAS: Learning to Optimally Memorize the Context at Test Time (arXiv:2505.23735, ICML 2026)",
      "summary": "Zero new (P, W, R) cells: overcomes strictly 1-token online updates by optimizing memory capacity over a sliding window of past + current tokens (Omega rule) with Newton-Schulz/Muon updates — 10M BABILong context.",
      "specs": "DeepTransformers backbone combining optimal multi-token Omega memory updates + Muon orthogonalization + local Swa.",
      "trainingNote": "Upgrades the online learning rule inside P1·W3/W4 without creating a new (P, W, R) state-growth class.",
      "components": [
        "lstm-cell",
        "gated-deltanet",
        "sliding-window-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Note: distinct project from this Token-State & Compute Atlas."
    },
    {
      "id": "nested-learning-hope-2025",
      "name": "Nested Learning / Hope",
      "origin": "Behrouz et al. (2025), Nested Learning: The Illusion of Deep Learning Architectures (arXiv:2512.24695)",
      "summary": "Zero new (P, W, R) cells: reframes architectures and optimizers (Adam, SGD+momentum) as multi-level nested optimization problems; introduces Hope, a continuum multi-timescale memory system for continual learning.",
      "specs": "Multi-frequency nested associative memories updating at distinct timescales (mitigating catastrophic forgetting) + self-modifying fast weights.",
      "trainingNote": "Multi-timescale scheduling is a nested optimization paradigm spanning Gdn (W3) and deep nonlinear neural memory (W4) + Swa.",
      "components": [
        "lstm-cell",
        "gated-deltanet",
        "sliding-window-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Extends Titans/MIRAS/ATLAS into unified continual-learning optimization."
    },
    {
      "id": "katharopoulos-la-2020",
      "name": "Linear Attention (2020)",
      "origin": "Katharopoulos et al. (2020), Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention (ICML 2020, arXiv:2006.16236)",
      "summary": "Zero new (P, W, R) cells: replaces softmax exp(qᵀk) with kernel features φ(q)ᵀφ(k) and running normalizer z_t (undecayed λ=1 outer-product — Wkv4, P1·W1·R1).",
      "specs": "S_t = S_{t−1} + φ(k_t)v_tᵀ, z_t = z_{t−1} + φ(k_t), y_t = φ(q_t)ᵀS_t / (φ(q_t)ᵀz_t); O(n) compute, O(1) decode state.",
      "trainingNote": "Foundational linear-Transformer precursor inside FLA (fla.ops.linear_attn).",
      "components": [
        "rwkv-4-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Original paper launching the entire linear-attention/RNN equivalence lineage."
    },
    {
      "id": "gla-2024",
      "name": "GLA (2024)",
      "origin": "Yang et al. (2024), Gated Linear Attention Transformers with Hardware-Efficient Training (ICML 2024, arXiv:2312.06635)",
      "summary": "Zero new (P, W, R) cells: data-dependent diagonal decay α_t over matrix state S_t (S6, P1·W2·R0) paired with the chunkwise Tensor-Core kernel that launched the FLA library.",
      "specs": "S_t = diag(α_t) S_{t−1} + k_t v_tᵀ; hardware-aligned chunkwise training avoiding cumsum bottlenecks.",
      "trainingNote": "Same P1·W2·R0 class as Mamba S6 — major Level 2 FLA chunkwise kernel contribution.",
      "components": [
        "selective-state-space-s6",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Foundational paper of fla-org/flash-linear-attention."
    },
    {
      "id": "based-2024",
      "name": "BASED (2024)",
      "origin": "Arora et al. (2024), Simple linear attention language models balance the recall-throughput tradeoff (arXiv:2402.18668)",
      "summary": "Zero new (P, W, R) cells: pairs 2nd-order Taylor linear attention (Wkv4, P1·W1·R1) with tiny sliding-window attention (Swa, P1·W0·R1) to balance recall and throughput.",
      "specs": "Taylor exp(qᵀk) ≈ 1 + qᵀk + (qᵀk)²/2 linear branch + small local Swa branch; strictly O(1) memory.",
      "trainingNote": "Classic P1 recall-throughput hybrid inside FLA (fla.ops.based).",
      "components": [
        "rwkv-4-wkv",
        "sliding-window-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Stanford Hazy Research hybrid baseline."
    },
    {
      "id": "hgrn2-2024",
      "name": "HGRN2 (2024)",
      "origin": "Qin et al. (2024), HGRN2: Gated Linear RNNs with State Expansion (arXiv:2404.07904)",
      "summary": "Zero new (P, W, R) cells: adds parameter-free outer-product state expansion atop hierarchically gated linear RNNs (S6, P1·W2·R0).",
      "specs": "Expanded outer-product matrix state with data-dependent lower-bounded decay gates; linear O(n) parallel training.",
      "trainingNote": "Implemented in FLA (fla.ops.hgrn); same P1·W2·R0 cell as GLA and Mamba S6.",
      "components": [
        "selective-state-space-s6",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "OpenNLPLab / MIT / Shanghai AI Lab gated linear RNN."
    },
    {
      "id": "deltanet-2024",
      "name": "DeltaNet (2024)",
      "origin": "Yang et al. (2024), Parallelizing Linear Transformers with the Delta Rule over Sequence Length (NeurIPS 2024, arXiv:2406.06484)",
      "summary": "Zero new (P, W, R) cells: parallelizes the classic Delta Rule (Schlag et al. 2021) over sequence length via compact WY products of Householder matrices — canonical FLA kernel inside Gdn (P1·W3·R0).",
      "specs": "S_t = S_{t−1} − β_t(S_{t−1}k_t − v_t)k_tᵀ; chunkwise WY training scaled to 1.3B / 100B tokens.",
      "trainingNote": "Predecessor to Gated DeltaNet (2412.06464); no forget gate α_t yet.",
      "components": [
        "gated-deltanet",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Landmark parallel Householder WY breakthrough in FLA."
    },
    {
      "id": "gsa-2024",
      "name": "Gated Slot Attention (2024)",
      "origin": "Zhang, Yang et al. (2024), Gated Slot Attention for Efficient Linear-Time Sequence Modeling (NeurIPS 2024, arXiv:2409.07146)",
      "summary": "Zero new (P, W, R) cells: adds GLA-style gating to bounded-memory slots (ABC) with softmax readout — same P1·W2·R1 cell as mLSTM!",
      "specs": "Fixed M bounded memory slots updated via input-gated recurrence (W2) and queried via softmax over slots (R1).",
      "trainingNote": "Implemented in FLA (fla.ops.gsa); complements mLSTM inside P1·W2·R1.",
      "components": [
        "xlstm-mlstm",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Slots-with-softmax alternative to mLSTM exponential normalizer."
    },
    {
      "id": "nsa-moba-2025",
      "name": "NSA & MoBA (2025)",
      "origin": "Yuan et al. (2025), Native Sparse Attention (arXiv:2502.11089); Lu et al. (2025), MoBA (arXiv:2502.13189)",
      "summary": "Zero new (P, W, R) cells: hardware-aligned, natively trainable block-sparse attention mechanisms in FLA — dynamic top-k block routing atop full O(n) KV cache (Dsa, P4·W0·R2).",
      "specs": "NSA: compressed + selected + sliding window branches; MoBA: MoE-style top-k block routing over KV chunks.",
      "trainingNote": "Both live in Dsa (P4·W0·R2) as discrete/routed dynamic sparse attention isotopes.",
      "components": [
        "deepseek-sparse-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Core sparse-attention operators in fla.ops.nsa & fla.ops.moba."
    },
    {
      "id": "fox-2025",
      "name": "Forgetting Transformer (FoX)",
      "origin": "Lin et al. (2025), Forgetting Transformer: Softmax Attention with a Forget Gate (ICLR 2025, arXiv:2503.02130)",
      "summary": "Opens P4·W2·R1 (Fox): brings input-gated exponential forgetting (W2) straight into full O(n) softmax attention (P4·R1), enabling strong length extrapolation without RoPE.",
      "specs": "Full KV cache + scalar log-forget gate per token/head; FlashAttention-style tiled Triton kernel (fla.ops.forgetting_attn).",
      "trainingNote": "Bridges Sda (P4·W0·R1) and gated recurrences (W2) by keeping full KV storage.",
      "components": [
        "forgetting-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "First canonical occupant of P4·W2·R1."
    },
    {
      "id": "path-attn-2025",
      "name": "PaTH Attention (2025)",
      "origin": "Yang et al. (2025), PaTH Attention: Position Encoding via Accumulating Householder Transformations (NeurIPS 2025, arXiv:2505.16381)",
      "summary": "Opens P4·W3·R1 (PaTH): replaces static RoPE with accumulated data-dependent Householder reflections between queries and keys — full P4 recall with noncommutative W3 path dynamics.",
      "specs": "Compact WY factorization fused with FlashAttention tiling (fla.ops.path_attn); beats RoPE on state-tracking & extrapolation.",
      "trainingNote": "First canonical occupant of P4·W3·R1 — unifies Householder Delta algebra (W3) with exact softmax attention (P4·R1).",
      "components": [
        "path-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Flagship data-dependent positional attention operator in FLA."
    },
    {
      "id": "log-linear-attn-2025",
      "name": "Log-Linear Attention (2025)",
      "origin": "Guo et al. (2025), Log-Linear Attention (arXiv:2506.04761)",
      "summary": "Opens P2·W2·R0 (LogLa) — the VERY FIRST occupant of row P2 (Logarithmic memory)! Uses a Fenwick-tree hierarchy of O(log n) gated linear states in O(n log n) compute.",
      "specs": "⌈log₂ n⌉ hierarchical state buckets per head; implemented atop Mamba-2 & GDN in FLA.",
      "trainingNote": "Proves P2 is practically reachable and bridges fixed P1 states and full P4 KV caches.",
      "components": [
        "log-linear-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "First occupant of the entire P2 Logarithmic row!"
    },
    {
      "id": "comba-mesanet-2025",
      "name": "Comba & MesaNet (2025)",
      "origin": "Hu et al. (2025), Comba (arXiv:2506.02475); von Oswald et al. (2025), MesaNet (arXiv:2506.05233)",
      "summary": "Zero new (P, W, R) cells: Comba adds scalar-plus-low-rank (SPLR) closed-loop feedback to bilinear RNNs; MesaNet solves exact locally optimal RLS test-time regression via conjugate gradients — both FLA isotopes on Gdn (P1·W3·R0).",
      "specs": "Comba: SPLR state + output feedback Triton kernel; MesaNet: chunkwise-parallel CG solver over associative regression loss.",
      "trainingNote": "High-precision online control/optimization isotopes inside fla.ops.comba & fla.ops.mesa_net.",
      "components": [
        "gated-deltanet",
        "causal-depthwise-conv1d",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Latest bilinear / locally-optimal test-time learners in FLA."
    },
    {
      "id": "d3pm-2021",
      "name": "D3PM (2021)",
      "origin": "Austin et al. (2021), Structured Denoising Diffusion Models in Discrete State-Spaces (arXiv:2107.03006)",
      "summary": "Zero new (P, W, R) cells: foundational discrete diffusion framework introducing absorbing [MASK] transition matrices over bidirectional Transformer Sda (P4·W0·R1).",
      "specs": "Discrete Markov corruption/reverse kernels (uniform, Gaussian-like, absorbing [MASK]); bidirectional Transformer denoiser.",
      "trainingNote": "Established the absorbing-state masking formulation later scaled by MDLM and LLaDA.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Foundational discrete diffusion language model paper."
    },
    {
      "id": "diffusion-lm-2022",
      "name": "Diffusion-LM / DiffuSeq",
      "origin": "Li et al. (2022), arXiv:2205.14217 (Diffusion-LM); Gong et al. (2022), arXiv:2210.08933 (DiffuSeq)",
      "summary": "Zero new (P, W, R) cells: continuous Gaussian diffusion in token-embedding space with a bidirectional Transformer denoiser (Sda, P4·W0·R1).",
      "specs": "Continuous latent denoising + rounding step to discrete vocab; supports plug-and-play gradient control.",
      "trainingNote": "Early continuous-space alternative before discrete absorbing diffusion pulled ahead.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Two canonical 2022 continuous text-diffusion architectures."
    },
    {
      "id": "plaid-2023",
      "name": "Plaid 1B (2023)",
      "origin": "Gulrajani & Hashimoto (2023), Likelihood-Based Diffusion Language Models (NeurIPS 2023, arXiv:2305.18619)",
      "summary": "Zero new (P, W, R) cells: maximum-likelihood continuous diffusion scaling laws (1B params beating GPT-2 124M likelihood) atop bidirectional Sda.",
      "specs": "1B params, learned embeddings, categorical reparameterization, learned noise schedule, zero-shot token guidance.",
      "trainingNote": "First billion-parameter likelihood-competitive text diffusion model.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Verified arXiv:2305.18619."
    },
    {
      "id": "sedd-2023",
      "name": "SEDD (2023)",
      "origin": "Lou et al. (2023, ICML 2024 Oral), Discrete Diffusion Modeling by Estimating the Ratios of the Data Distribution (arXiv:2310.16834)",
      "summary": "Zero new (P, W, R) cells: introduces score entropy loss matching discrete probability ratios, closing the GPT-2 perplexity gap with bidirectional Sda.",
      "specs": "Score-entropy discrete objective; non-causal Transformer backbone; competitive likelihood without temperature annealing.",
      "trainingNote": "Major turning point showing discrete diffusion can rival AR perplexity.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "ICML 2024 Oral discrete diffusion breakthrough."
    },
    {
      "id": "mdlm-2024",
      "name": "MDLM (2024)",
      "origin": "Sahoo et al. (2024, NeurIPS 2024), Simple and Effective Masked Diffusion Language Models (arXiv:2406.07524)",
      "summary": "Zero new (P, W, R) cells: simplifies masked discrete diffusion into a Rao-Blackwellized mixture of MLM losses over bidirectional Sda.",
      "specs": "SUBS-parameterized absorbing-mask diffusion; cleaner, tighter ELBO matching/approaching AR language models.",
      "trainingNote": "Direct mathematical foundation for modern scaled masked dLLMs.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "NeurIPS 2024 masked diffusion recipe."
    },
    {
      "id": "llada-2025",
      "name": "LLaDA 8B (2025)",
      "origin": "Nie et al. (2025), Large Language Diffusion Models (arXiv:2502.09992)",
      "summary": "Zero new (P, W, R) cells: 8B bidirectional masked diffusion LLM trained from scratch matching Llama 3 8B on ICL and solving the reversal curse (see dLLM · T=32 on Sda).",
      "specs": "8B dense non-causal Transformer (zero causal mask), pre-trained & SFT from scratch with masked diffusion objective.",
      "trainingNote": "Proves non-autoregressive diffusion scales to frontier 8B instruction-following capability.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Landmark open-weight 8B dLLM."
    },
    {
      "id": "bd3-lm-2025",
      "name": "BD3-LMs / Block Diffusion",
      "origin": "Arriola et al. (2025, ICLR 2025 Oral), Block Diffusion: Interpolating Between Autoregressive and Diffusion Language Models (arXiv:2503.09573)",
      "summary": "Zero new (P, W, R) cells: unifies AR (block B=1) and full diffusion (B=n) — autoregressive across blocks (KV cache!) with bidirectional diffusion inside each active block.",
      "specs": "Block-causal Sda mask; enables variable-length generation and exact prefix KV caching across finished blocks.",
      "trainingNote": "Architectural bridge reconciling AR KV-cache efficiency with parallel block denoising.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "ICLR 2025 Oral hybrid AR–diffusion framework."
    },
    {
      "id": "fast-dllm-dkv-2025",
      "name": "Fast-dLLM & dKV-Cache",
      "origin": "Wu et al. (2025), Fast-dLLM (arXiv:2505.22618); Ma et al. (2025), dKV-Cache (arXiv:2505.15781)",
      "summary": "Zero new (P, W, R) cells: restores KV caching to bidirectional dLLMs via block-wise/delayed KV caching + confidence-aware parallel decoding (2–27.6× speedups).",
      "specs": "Training-free inference systems on LLaDA & Dream: approximate/delayed KV reuse + parallel un-masking thresholds.",
      "trainingNote": "Pure Level 2 execution/data-movement optimization for bidirectional Sda denoising.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Key systems breakthrough removing dLLMs' biggest inference penalty."
    },
    {
      "id": "mercury-seed-diff-2025",
      "name": "Mercury & Seed Diffusion",
      "origin": "Inception Labs (2025), Mercury (arXiv:2506.17298); ByteDance Seed (2025), Seed Diffusion (arXiv:2508.02193)",
      "summary": "Zero new (P, W, R) cells: commercial-scale fast discrete diffusion code models exceeding 1,100 tok/s on H100 (Mercury) and 2,146 tok/s on H20 (Seed Diffusion).",
      "specs": "Transformer-based parallel discrete diffusion with constrained-order & on-policy parallel decoding.",
      "trainingNote": "Demonstrates ~10× throughput gains over speed-optimized AR baselines on code synthesis.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Industrial high-speed discrete diffusion milestones."
    },
    {
      "id": "dream-llada2-gemini-2025",
      "name": "Dream 7B, LLaDA 2.0 & Gemini Diff",
      "origin": "Ye et al. (2025), Dream 7B (arXiv:2508.15487); Bie et al. (2025), LLaDA2.0 100B (arXiv:2512.15745); Google DeepMind Gemini Diffusion (2025 public release)",
      "summary": "Zero new (P, W, R) cells: scales open dLLMs up to 100B MoE (LLaDA2.0-flash via 3-phase AR→diffusion conversion) alongside Dream 7B (planning/arbitrary-order) and Gemini Diffusion (1,400+ tok/s).",
      "specs": "Dream 7B dense; LLaDA2.0-mini 16B & flash 100B MoE (block-level WSD AR→dLLM); Gemini Diffusion public release.",
      "trainingNote": "No standalone arXiv ID asserted for Gemini Diffusion; LLaDA2.0 & Dream 7B verified on arXiv.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Frontier-scale culmination of the 2025 discrete diffusion wave."
    },
    {
      "id": "granite-3-2024",
      "name": "IBM Granite 3.0–3.2",
      "origin": "IBM Research (2024–2025 public release, Apache 2.0), Granite 3.0 & 3.2",
      "summary": "Zero new (P, W, R) cells: enterprise dense (2B/8B) and sparse MoE (1B/3B active) Transformers; Granite 3.2 adds reasoning toggle and vision support.",
      "specs": "2B/8B dense & 1B/3B-active MoE, 12T+ tokens, Apache 2.0; 3.2 adds thinking toggle & document vision.",
      "trainingNote": "Public model releases (no standalone arXiv ID asserted).",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Predecessor to IBM Granite 4.0 Mamba-2 hybrid."
    },
    {
      "id": "granite-4-2025",
      "name": "IBM Granite 4.0 Hybrid",
      "origin": "IBM Research (2025 public release, Apache 2.0), Granite 4.0 (H-Small / H-Tiny / H-Micro)",
      "summary": "Zero new (P, W, R) cells: transitions enterprise Granite to a Mamba-2 SSM + Attention hybrid (S6 + Conv + Sda + MoE Ffn), cutting memory >70% and doubling inference speed.",
      "specs": "Mamba-2 SSD majority layers interleaved with sparse global attention & MoE; evaluated across long contexts (trained to 528K), Apache 2.0.",
      "trainingNote": "Public model releases (no standalone arXiv ID asserted).",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Major enterprise adoption of the Mamba-2 + Attention hybrid blueprint."
    },
    {
      "id": "olmo-1-2024",
      "name": "OLMo 1 (2024)",
      "origin": "Groeneveld et al. (2024), OLMo: Accelerating the Science of Language Models (arXiv:2402.00838)",
      "summary": "Zero new (P, W, R) cells: fully open dense Transformer releasing weights, Dolma training data, code, and checkpoints for transparent science.",
      "specs": "1B/7B dense decoder Transformer, SwiGLU, RoPE, non-parametric LayerNorm, fully open recipe.",
      "trainingNote": "Benchmark for complete open-science reproducibility.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "AllenAI (Ai2) flagship open-science LLM."
    },
    {
      "id": "olmoe-2024",
      "name": "OLMoE (2024)",
      "origin": "Muennighoff et al. (2024), OLMoE: Open Mixture-of-Experts Language Models (arXiv:2409.02060)",
      "summary": "Zero new (P, W, R) cells: fully open sparse MoE Transformer (Ffn isotope, P0·W0·R3) matching larger dense models at a fraction of active FLOPs.",
      "specs": "6.9B total / 1.3B active MoE (64 experts, top-8), QK-Norm, RoPE, SwiGLU, open data & logs.",
      "trainingNote": "Open-science reference for sparse MoE routing studies.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "AllenAI sparse Mixture-of-Experts line."
    },
    {
      "id": "molmo-2024",
      "name": "Molmo & PixMo (2024)",
      "origin": "Deitke et al. (2024), Molmo and PixMo: Open Weights and Open Data for State-of-the-Art Vision-Language Models (arXiv:2409.17146)",
      "summary": "Zero new (P, W, R) cells: fully open non-distilled VLM combining vision encoder + dense Transformer LLM (Sda + Ffn + Ln + Emb + Lin) with pointing/grounding.",
      "specs": "1B–72B VLMs trained on open PixMo dataset (no proprietary teacher distillation).",
      "trainingNote": "Multimodal visual grounding built on standard Transformer primitives.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "AllenAI open vision-language series."
    },
    {
      "id": "olmo-2-2025",
      "name": "OLMo 2 (2025)",
      "origin": "OLMo Team (2025), 2 OLMo 2 Furious (arXiv:2501.00656)",
      "summary": "Zero new (P, W, R) cells: 7B/13B/32B dense Transformer with post-norm/QK-Norm stability upgrades, Dolmino mix, and fully open RLVR post-training.",
      "specs": "7B, 13B, 32B dense; RMSNorm + QK-Norm; open checkpoints, logs, and data.",
      "trainingNote": "Same 5 core primitives as OLMo 1 with refined training stability.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "AllenAI second-generation open LLM."
    },
    {
      "id": "olmo-3-2025",
      "name": "OLMo 3 (2025)",
      "origin": "AllenAI (2025), Olmo 3 (arXiv:2512.13961)",
      "summary": "Zero new (P, W, R) cells: 7B/32B fully open Base, Instruct, Think (long-CoT reasoning), and RL-Zero lifecycle releases over standard Transformer primitives.",
      "specs": "7B & 32B dense; full model-flow transparency across pre-training, mid-training, SFT, DPO, and RLVR.",
      "trainingNote": "Advancement is full open lifecycle & RLVR post-training rather than a new state cell.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "AllenAI third-generation open reasoning suite."
    },
    {
      "id": "hunyuan-large-2024",
      "name": "Hunyuan-Large (2024)",
      "origin": "Sun et al. (2024), Hunyuan-Large: An Open-Source MoE Model with 52 Billion Activated Parameters by Tencent (arXiv:2411.02265)",
      "summary": "Zero new (P, W, R) cells: 389B / 52B active sparse MoE Transformer with GQA + Cross-Layer Attention KV sharing and 256K context.",
      "specs": "389B total / 52B active MoE, GQA + Cross-Layer Attention (KV compression), 256K context.",
      "trainingNote": "Cross-layer KV sharing is a Level 2 memory-traffic optimization on Sda.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Tencent first-generation massive open MoE."
    },
    {
      "id": "hunyuan-turbos-2025",
      "name": "Hunyuan-TurboS (2025)",
      "origin": "Tencent Hunyuan Team (2025), Hunyuan-TurboS: Advancing Large Language Models through Mamba-Transformer Synergy and Adaptive Chain-of-Thought (arXiv:2505.15431)",
      "summary": "Zero new (P, W, R) cells: flagship 560B / 56B active Mamba-2 + Attention MoE hybrid (128 layers, AMF/MF layout, 16T tokens, 256K ctx) with adaptive long/short CoT.",
      "specs": "560B total / 56B active MoE, 128 layers interleaving Mamba-2 (S6 + Conv) and Sda + MoE Ffn; powers Hunyuan-T1.",
      "trainingNote": "One of the largest deployed Mamba-2 hybrid LLMs in production.",
      "components": [
        "selective-state-space-s6",
        "causal-depthwise-conv1d",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Major industrial validation of S6 + Sda synergy."
    },
    {
      "id": "aya-expanse-2024",
      "name": "Aya Expanse (2024)",
      "origin": "Dang et al. (2024), Aya Expanse: Combining Research Breakthroughs for a New Multilingual Frontier (arXiv:2412.04261)",
      "summary": "Zero new (P, W, R) cells: 8B/32B multilingual dense Transformers (23 languages) built via data arbitrage, multilingual preference training, and model merging.",
      "specs": "8B & 32B dense decoder Transformers; 23 languages; open weights (Cohere For AI).",
      "trainingNote": "Multilingual capability leap achieved via data/post-training rather than a new state cell.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Cohere For AI flagship multilingual open-weight line."
    },
    {
      "id": "command-a-2025",
      "name": "Command A (2025)",
      "origin": "Cohere (2025 public release), Command A",
      "summary": "Zero new (P, W, R) cells: 111B enterprise Transformer alternating local sliding-window attention (Swa, P1·W0·R1) with global attention (Sda, P4·W0·R1) up to 256K context.",
      "specs": "111B dense hybrid Swa+Sda attention, 256K ctx, optimized for RAG/agents on 2 GPUs.",
      "trainingNote": "Public model release (no standalone arXiv ID asserted).",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Cohere enterprise RAG & agentic flagship."
    },
    {
      "id": "grok-1-2024",
      "name": "Grok-1 (2024)",
      "origin": "xAI (March 2024 public release, Apache 2.0), Grok-1",
      "summary": "Zero new (P, W, R) cells: 314B / ~86B active sparse MoE base model (8 experts, top-2 routed, GQA, RoPE, GeGLU) open-sourced in JAX/Rust.",
      "specs": "314B total / ~86B active MoE (8 experts, top-2), 64 layers, GQA, Apache 2.0 raw base checkpoint.",
      "trainingNote": "Public weights release (no standalone arXiv ID asserted).",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "One of the largest early Apache 2.0 open-weight MoE checkpoints."
    },
    {
      "id": "step-3-2025",
      "name": "Step-3 (2025)",
      "origin": "StepFun (2025), Step-3 is Large yet Affordable: Model-system Co-design for Cost-effective Decoding (arXiv:2507.19427)",
      "summary": "Zero new (P, W, R) cells: 321B VLM / 316B LLM (~38B active MoE) introducing Multi-Matrix Factorization Attention (MFA, Sda isotope) + Attention-FFN Disaggregation (AFD).",
      "specs": "321B VLM / 316B LLM, 48 experts (~38B active), MFA low-rank KV compression, AFD disaggregated serving.",
      "trainingNote": "MFA is a KV-factorization isotope on Sda (sibling to MLA); AFD is a Level 2/3 serving co-design.",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "StepFun flagship model-system co-design release."
    },
    {
      "id": "step-3.5-flash-2026",
      "name": "Step 3.5 Flash (2026)",
      "origin": "StepFun (2026), Step 3.5 Flash: Open Frontier-Level Intelligence with 11B Active Parameters (arXiv:2602.10604)",
      "summary": "Zero new (P, W, R) cells: ultra-sparse 196B / 11B active MoE with interleaved 3:1 Sliding Window (Swa) : Full Attention (Sda) + Multi-Token Prediction (MTP-3).",
      "specs": "196B total / 11B active (~5.6%) MoE, 3:1 Swa:Sda hybrid attention, MTP-3, RLVR agentic post-training.",
      "trainingNote": "Same 6 canonical primitives as Mistral 7B / Command A / Gemma 2–4 hybrids.",
      "components": [
        "sliding-window-attention",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "High-speed open-weight agentic reasoning model."
    },
    {
      "id": "ernie-4.5-2025",
      "name": "ERNIE 4.5 (2025)",
      "origin": "Baidu (2025 public release, Apache 2.0), ERNIE 4.5 Model Family",
      "summary": "Zero new (P, W, R) cells: 10-model Apache 2.0 family from 0.3B dense to 300B/47B text MoE and 28B/3B multimodal heterogeneous MoE (shared + modality-specific experts).",
      "specs": "0.3B dense up to 300B / 47B active text MoE and 28B / 3B active VL MoE; Apache 2.0, PaddlePaddle.",
      "trainingNote": "Public model release documentation (no standalone arXiv ID asserted).",
      "components": [
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Baidu flagship open-source heterogeneous MoE lineup."
    },
    {
      "id": "alphafold2-evoformer-2021",
      "name": "AlphaFold 2 Evoformer (2021)",
      "origin": "Jumper et al. (2021), Highly accurate protein structure prediction with AlphaFold (Nature 596:583–589, doi:10.1038/s41586-021-03819-2)",
      "summary": "Opens P6·W4·R3 (Tri) — the maximum-complexity corner of the entire atlas! Couples an MSA attention track (Sda) with a persistent O(n²) pair tensor updated via O(n³) triangular multiplication and attention.",
      "specs": "48 Evoformer blocks; persistent Z ∈ ℝ^{n×n×128} pair tensor + MSA track + Structure Module (IPA).",
      "trainingNote": "Nobel Prize-winning proof that P6·W4·R3 is essential when geometry demands persistent pairwise edge reasoning.",
      "components": [
        "pair-triangle-update",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "First canonical occupant of row P6 (Super-Quasilinear)!"
    },
    {
      "id": "alphafold3-pairformer-2024",
      "name": "AlphaFold 3 Pairformer (2024)",
      "origin": "Abramson et al. (2024), Accurate structure prediction of biomolecular interactions with AlphaFold 3 (Nature, doi:10.1038/s41586-024-07487-w)",
      "summary": "Zero new (P, W, R) cells: replaces the heavy MSA Evoformer trunk with a streamlined 48-block Pairformer (Tri P6·W4·R3 + pair-biased Sda) conditioning an all-atom Cartesian diffusion module.",
      "specs": "48 Pairformer blocks over single + persistent O(n²) pair representations, unifying proteins, DNA, RNA, ligands, and ions + diffusion head.",
      "trainingNote": "Combines P6·W4·R3 pair-geometry reasoning with iterative diffusion coordinate synthesis.",
      "components": [
        "pair-triangle-update",
        "scaled-dot-product-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Second canonical biomolecular architecture occupying P6·W4·R3."
    },
    {
      "id": "ams-streaming-1999",
      "name": "AMS F_k Sketch (1999)",
      "origin": "Alon, Matias & Szegedy (1999, JCSS 58:137–147, Gödel Prize 2005), doi:10.1006/jcss.1997.1545",
      "summary": "Opens P3·W4·R3 (Ams) — the very first occupant of row P3 (Sublinear memory o(n) \\ O(polylog n))! Proven streaming space complexity for higher frequency moments F_k (k ≥ 3).",
      "specs": "Single-pass streaming algorithm; upper bound Õ(n^{1−1/k}) bits, original lower bound Ω(n^{1−5/k}) for k ≥ 6.",
      "trainingNote": "Classical theoretical CS anchor proving row P3 is strictly separated from P2 and P4.",
      "components": [
        "ams-fk-sketch"
      ],
      "notes": "First canonical occupant of row P3 (Sublinear)!"
    },
    {
      "id": "hnsw-2016",
      "name": "HNSW Index (2016)",
      "origin": "Malkov & Yashunin (2016), Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs (arXiv:1603.09320)",
      "summary": "Opens P5·W4·R2 (Hnsw) — the very first occupant of row P5 (Quasilinear O(n polylog n) bits)! Multi-layer navigable graph for logarithmic-hop ANN retrieval.",
      "specs": "Multi-layer skip-list-inspired graph with O(log n)-bit edge pointers per node; O(n log n · d) average build/query work.",
      "trainingNote": "Core vector-index substrate behind modern retrieval-augmented LLM memory.",
      "components": [
        "hnsw-knn-memory"
      ],
      "notes": "First canonical occupant of row P5 (Quasilinear)!"
    },
    {
      "id": "memorizing-transformers-2022",
      "name": "Memorizing Transformers (2022)",
      "origin": "Wu, Rabe, Hutchins & Szegedy (ICLR 2022), Memorizing Transformers (arXiv:2203.08913)",
      "summary": "Zero new (P, W, R) cells: augments local attention (Swa, P1·W0·R1) with a non-differentiable external kNN memory bank (Hnsw, P5·W4·R2) scaling context to 262K tokens without weight updates.",
      "specs": "Local Swa + external kNN KV-pair lookup (up to 262K tokens) fused via learned gate.",
      "trainingNote": "Bridges neural Transformers and quasilinear P5 indexed retrieval memory.",
      "components": [
        "hnsw-knn-memory",
        "sliding-window-attention",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "ICLR 2022 spotlight introducing kNN-augmented attention."
    },
    {
      "id": "hippo-2020",
      "name": "HiPPO (2020)",
      "origin": "Gu, Dao, Ermon, Rudra & Ré (2020, NeurIPS 2020), HiPPO: Recurrent Memory with Optimal Polynomial Projections (arXiv:2008.07669)",
      "summary": "Zero new (P, W, R) cells: mathematical theory formulating continuous history compression as online projection onto orthogonal polynomials. Note: HiPPO-LegS uses a time-varying ODE x'(t) = −(1/t)Ax(t) + (1/t)Bu(t), becoming fixed LTI (W1) only under fixed discretization step Δ.",
      "specs": "Continuous ODE x'(t) = A(t)x(t) + B(t)u(t) projecting signal history onto shifted Legendre / Laguerre polynomial bases.",
      "trainingNote": "Direct mathematical foundation for S4, S4D, S5, and Mamba.",
      "components": [
        "rwkv-5-eagle-wkv",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Earliest Wkv5 (P1·W1·R0) ancestor in the atlas (August 2020)."
    },
    {
      "id": "s4-2021",
      "name": "S4 (2021)",
      "origin": "Gu, Goel & Ré (2021, ICLR 2022), Efficiently Modeling Long Sequences with Structured State Spaces (arXiv:2111.00396)",
      "summary": "Zero new (P, W, R) cells: turns HiPPO into a scalable deep SSM layer via Normal-Plus-Low-Rank (NPLR) parameterization — trained in O(n log n) via global FFT convolution (S4 · FFT) and decoded in O(1) per step.",
      "specs": "D/NPLR structured matrix A, Cauchy kernel evaluation, dual FFT-conv / recurrent mode; 10K+ step sequences across audio, vision, and LRA.",
      "trainingNote": "Sparked the modern sub-quadratic SSM revolution preceding Mamba.",
      "components": [
        "rwkv-5-eagle-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Canonical FFT-convolution SSM inside Wkv5 (P1·W1·R0)."
    },
    {
      "id": "s4d-2022",
      "name": "S4D (2022)",
      "origin": "Gu, Gupta, Goel & Ré (2022, NeurIPS 2022), On the Parameterization and Initialization of Diagonal State Space Models (arXiv:2206.11893)",
      "summary": "Zero new (P, W, R) cells: drops S4's low-rank correction to show purely diagonal complex SSMs match S4 (~85% LRA) when initialized with HiPPO-approximating spectra (S4D-LegS, S4D-Inv, S4D-Lin).",
      "specs": "Diagonal complex state matrix A (no low-rank term); kernel generation simplifies to a few lines of code.",
      "trainingNote": "Key simplification enabling S5, Mamba, and modern diagonal SSMs.",
      "components": [
        "rwkv-5-eagle-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Diagonalized S4 isotope inside Wkv5 (P1·W1·R0)."
    },
    {
      "id": "s5-2022",
      "name": "S5 (2022)",
      "origin": "Smith, Warrington & Linderman (2022, ICLR 2023), Simplified State Space Layers for Sequence Modeling (arXiv:2208.04933)",
      "summary": "Zero new (P, W, R) cells: replaces S4D's many independent SISO channels with one unified MIMO diagonal SSM computed via parallel prefix scan (S5 · Scan, O(log n) depth) — hitting 87.4% LRA and 98.5% Path-X.",
      "specs": "Unified MIMO complex diagonal SSM + associative parallel prefix scan (eliminating FFT padding).",
      "trainingNote": "Direct algorithmic bridge from S4 FFT convolutions to Mamba-1's selective parallel scan.",
      "components": [
        "rwkv-5-eagle-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Canonical W1 parallel-scan SSM inside Wkv5 (P1·W1·R0)."
    },
    {
      "id": "hyena-2023",
      "name": "Hyena (2023)",
      "origin": "Poli et al. (2023, ICML 2023), Hyena Hierarchy: Towards Larger Convolutional Language Models (arXiv:2302.10866)",
      "summary": "Zero new (P, W, R) cells: attention-free operator interleaving implicitly parameterized global FFT convolutions (Wkv5 / S4 · FFT, P1·W1·R0) with token-wise gating. Filter parameters are fixed across positions (W1), though FFT training materializes O(n) activation history.",
      "specs": "Order-N recurrence of implicit neural-filter long convolutions (FFT, O(n log n)) + element-wise multiplicative gating.",
      "trainingNote": "Filter remains fixed across positions (W1); token-wise gates modulate outputs without input-dependent state forgetting (W2).",
      "components": [
        "rwkv-5-eagle-wkv",
        "positionwise-relu-ffn",
        "layer-normalization",
        "token-embedding-lookup",
        "residual-linear-projection"
      ],
      "notes": "Flagship subquadratic convolutional LM milestone preceding Mamba."
    }
  ]
};
