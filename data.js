// Deterministic client-side copy of schema.json so index.html works seamlessly
// both via direct file:// double-click and over any static HTTP server.
window.ATLAS_SCHEMA = {
  "title": "Unified Computational Atlas",
  "version": "0.3.0",
  "stage": "blank-dual-atlas-frame",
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
      "name": "Arithmetic (Work)",
      "unit": "FLOPs / ops",
      "shortCue": "How much math it performs",
      "plainSummary": "Total scalar arithmetic operations executed by a specific algorithmic realization (allotrope) to process a sequence of length n at width d.",
      "analogy": "The total number of calculator button presses needed to finish the job.",
      "mathDefinition": "A(n, d; alg): Total operational work over sequence length n (e.g., O(nd²) recurrent vs. O(n²d) dense attention prefill).",
      "defaultScale": "log"
    },
    {
      "id": "B",
      "name": "Bandwidth (Traffic)",
      "unit": "Bytes moved",
      "shortCue": "How much data moves",
      "plainSummary": "Total bytes read from and written to slow memory (HBM / DRAM / state buffers). Separates algorithms that do the same math very differently — such as naive softmax attention vs. tiled FlashAttention.",
      "analogy": "How many trips you make back and forth to the warehouse to carry parts to your workbench.",
      "mathDefinition": "B(n, d, b; alg): Memory-hierarchy I/O volume at bit-width b (e.g., O(n²) HBM traffic naive vs. O(n²d²/M) tiled FlashAttention, or O(nd²) naive dense state reload).",
      "defaultScale": "log"
    },
    {
      "id": "D",
      "name": "Depth (Dependency)",
      "unit": "Sequential steps",
      "shortCue": "How long the critical path is",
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
  "entries": [],
  "molecules": []
};
