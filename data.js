// Generated deterministically from schema.json — do not edit by hand.
window.ATLAS_SCHEMA = {
  "title": "Unified Computational Atlas",
  "version": "0.7.0",
  "stage": "transformer-gdn-mqa-gqa-mla",
  "description": "One unified schema, two linked coordinate systems — categorical State Atlas (P × W × R) and quantitative Compute Atlas (A × B × D) — separating Primitives (elements & isotopes), Algorithms (allotropes), and Realizations (measured hardware properties).",
  "mapping": {
    "formula": "M ↦ (P, W, R)_State ⊕ (A, B, D)_Computation",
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
      "Coordinate completeness ≠ 124 irreducible primitives: Total partition guarantees every mechanism lands in a unique slot, NOT that all 124 valid cells are distinct, non-redundant, or irreducible computational primitives.",
      "Undecidability (Rice's Theorem): Determining the minimal (P, W, R) of an arbitrary program is undecidable in general; entries use their declared canonical representation.",
      "Many-to-one quotient & representation gauge: Constant-factor variants share one cell as isotopes; nonlinearity can sometimes trade for larger dimension (Koopman lifting); fixed vs. unbounded bit-width can move a data structure across rows.",
      "Algorithms ≠ new elements: Faster execution strategies (FlashAttention, chunkwise WY, SSD) are allotropes attached to the same primitive, and hardware measurements (RTX 5090, H100, Sapphire, CPU) live strictly in Realizations."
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
        "MQA — Multi-Query Attention (Shazeer, 2019, arXiv:1911.02150): 1 shared KV head across all h query heads",
        "GQA — Grouped-Query Attention (Ainslie et al., EMNLP 2023, arXiv:2305.13245): g KV groups (1 < g < h); mean-pool uptraining (~5% compute)",
        "MLA — Multi-head Latent Attention (DeepSeek-V2, 2024, arXiv:2405.04434): low-rank KV latent c_t^{KV} (d_c=512) + decoupled RoPE key (d_R=64) with weight absorption"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024"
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
            "expr": "4·(4nd + 2hn²), h=8 (FP32)",
            "terms": {
              "nd": 16,
              "n2": 64
            }
          },
          "depth": {
            "expr": "O(log n)",
            "kind": "log2n"
          },
          "notes": "Computes Q, K, V, O projections (8nd²) plus QKᵀ and PV (4n²d). Parallelizes across sequence positions; depth comes from softmax reduction over n keys."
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
            "expr": "4·(n²d + 4nd) (FP32)",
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
            "expr": "n²·(h·d_c + d_R) + 8nd² (absorbed, h=8)",
            "terms": {
              "n2": 4160,
              "nd2": 8
            }
          },
          "bandwidth": {
            "expr": "4·(288n² + 4nd) (FP32, 576 floats/tok)",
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
        "SwiGLU FFN (Shazeer, 2020) — used in T5.1.1/GQA and DeepSeek-V2",
        "DeepSeekMoE (DeepSeek-V2, 2024, arXiv:2405.04434): sparse Top-K routed experts (R2-like discrete gating) + always-on shared SwiGLU experts (R3)"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024"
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
            "expr": "4·(6nd + 8d²) (FP32)",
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
        "RMSNorm (Zhang & Sennrich, 2019) — drops mean-centering; used in T5/GQA and DeepSeek-V2",
        "Companion stateless normalization: final output vocabulary Softmax(z)"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024"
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
            "expr": "4·(2nd + 2d) (FP32)",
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
        "Input source & target embeddings (weight-tied, WMT14 ~37k BPE vocab)",
        "Pre-softmax linear output projection (tied weights Eᵀ)"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024"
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
            "expr": "4·(2nd) (FP32)",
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
        "Companion stateless position basis: Sinusoidal PE(pos) (Vaswani 2017 §3.5) & RoPE (Su et al., 2021; decoupled in DeepSeek-V2 MLA)"
      ],
      "molecules": [
        "transformer-2017",
        "deepseek-v2-2024"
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
            "expr": "4·(3nd + d²) (FP32)",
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
      "origin": "Yang, Kautz & Hatamizadeh (2025), Gated Delta Networks: Improving Mamba2 with Delta Rule, ICLR 2025 (arXiv:2412.06464) — ancestor: DeltaNet (Schlag et al., 2021; Yang et al., 2024); rank-n_h isotope: DeltaProduct (Siems et al., NeurIPS 2025, arXiv:2502.10297)",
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
        "β_t ∈ [0, 1] (contractive / PSD) vs. β_t ∈ [0, 2] (negative eigenvalues / reflections)"
      ],
      "molecules": [],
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
            "expr": "(1/64)nd² + 32nd (FP32)",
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
            "expr": "(1/32)nd² + 32nd (FP32)",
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
    }
  ]
};
