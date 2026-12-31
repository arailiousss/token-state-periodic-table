// Canonical client-side copy of schema.json so index.html works seamlessly
// both via direct file:// double-click and over any static HTTP server.
window.ATLAS_SCHEMA = {
  "title": "Token-State Atlas",
  "version": "0.2.0",
  "stage": "populated-canonical-atlas",
  "description": "A finite-precision coordinate taxonomy for mechanisms that store, update, and read memory across a sequence of tokens. Total and unique as a partition of S(n) × W × R; not a claim that all 124 valid cells are distinct irreducible primitives.",
  "coordinates": {
    "tuple": [
      "period",
      "write",
      "read"
    ],
    "totalSlots": 140,
    "validSlots": 124,
    "statefulSlots": 120,
    "collapsedSlots": 8,
    "impossibleSlots": 8,
    "formula": "Φ(M) = (π(M), ω(M), ρ(M)) ∈ {0..6} × {0..4} × {0..3}",
    "periodFiltration": {
      "definition": "Define strictly nested cumulative classes of monotone non-decreasing bit-growth functions S(n) (with upper envelope S̄(n) = max_{m ≤ n} S(m)), then partition by successive set differences Pᵢ = Cᵢ \\ Cᵢ₋₁ (with P₀ = C₀).",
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
  "axes": {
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
        "plainSummary": "Memory stays the exact same size no matter how long the conversation gets — old details must be compressed, blended, or forgotten.",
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
        "plainSummary": "Memory grows extremely slowly — doubling the input length adds only a tiny fixed amount of extra space, typically by keeping coarser summaries of older history.",
        "analogy": "Keeping a detailed page for today, one summary for last week, one for last month, and one for last year.",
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
        "plainSummary": "Memory does grow meaningfully as history gets longer, but always lags strictly behind the total number of tokens.",
        "analogy": "Keeping one index card per chapter instead of copying every single sentence in the book.",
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
        "plainSummary": "Memory grows in direct proportion to the input length — doubling the text doubles the memory. This is the minimum tier that can remember every token verbatim.",
        "analogy": "A full transcript that copies down every word as it is spoken.",
        "mathDefinition": "P₄ = C₄ \\ C₃ = O(n) \\ o(n). Strictly disjoint from P₃; captures functions bounded by O(n) that are not o(n) (e.g., Θ(n) and monotone envelopes touching linear infinitely often). Meets the Pigeonhole lower bound Ω(n log |X|) for worst-case lossless recall.",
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
        "plainSummary": "Memory is slightly larger than the raw input — typically because it stores both the tokens and multi-level search trees or lookup indexes over them.",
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
        "plainSummary": "Memory grows strictly faster than n times any power of log n — including intermediate rates like n^{1.5}, quadratic n², higher polynomials n^k, and exponential growth 2^n.",
        "analogy": "More than a transcript plus an index — e.g., storing dense cross-references across chunks, every pair of tokens, or exponentially many configurations.",
        "mathDefinition": "P₆ = C₆ \\ C₅ = ℕ^ℕ \\ O(n polylog n) = ω(n polylog n). Includes sub-quadratic rates such as Θ(n^{1.5}), quadratic Θ(n²), higher polynomials Θ(n^k) (k > 2), and super-polynomial/exponential rates ω(poly n).",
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
        "plainSummary": "Incoming tokens are saved as-is without blending them together. Older items may simply fall off the end when space runs out. All real thinking happens later during reading.",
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
        "plainSummary": "Memory blends the old state and the new token using a fixed, unchanging mathematical rule — the blend strength never adapts to what the token says.",
        "analogy": "A metronome-paced echo that always fades old sounds by the exact same percentage each beat.",
        "mathDefinition": "W₁: Time-invariant affine (LTI). s_t = A s_{t-1} + b(x_t), where transition matrix A is independent of x_t and s_{t-1}.",
        "associativeScan": true,
        "nonCommutative": false
      },
      {
        "id": "W2",
        "index": 2,
        "name": "Input-Gated",
        "groupLabel": "Parallelizable Affine Math",
        "shortCue": "Adapts how much to keep",
        "plainSummary": "Each new token decides how much old memory to keep or fade, independently per memory slot. The order of updates does not break commutativity of the scaling rule.",
        "analogy": "Individual dimmer switches for each topic: an important announcement turns down old noise immediately.",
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
        "plainSummary": "Each token applies an order-sensitive linear transformation to memory — necessary (though not by itself sufficient) for tracking non-solvable groups, since the specific generated algebra matters. Because updates stay affine in the old state, chunks still compose in parallel.",
        "analogy": "Rotating a Rubik's cube: doing turn A then turn B gives a different result than B then A, yet sequences of turns can still be composed cleanly.",
        "mathDefinition": "W₃: Non-abelian LTV affine. s_t = A(x_t) s_{t-1} + b(x_t) with [A(x), A(x')] ≠ 0 for some x, x'. Non-commutativity enables non-solvable group tracking but does not guarantee it: non-abelian nilpotent/solvable algebras (e.g., Heisenberg H₃, dihedral D_n) remain solvable. Subsumes orthogonal/unitary actions and rank-r delta/Householder erasure.",
        "associativeScan": true,
        "nonCommutative": true
      },
      {
        "id": "W4",
        "index": 4,
        "name": "General Nonlinear",
        "groupLabel": "Arbitrary / Sequential",
        "shortCue": "Complex state-dependent rules",
        "plainSummary": "The update depends nonlinearly on what is already inside memory (such as neural gates, internal optimization steps, or score-based eviction). That adds freedom, but usually prevents exact parallel shortcuts.",
        "analogy": "Rewriting your notes by reading the whole page first and deciding freely what to cross out, rewrite, or invent.",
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
        "plainSummary": "Reads from memory with a single straight-line multiplication or dot product — fast, simple, and no competition between items.",
        "analogy": "Shining a flashlight at a blended painting to measure how much of one color is present.",
        "mathDefinition": "R₀: y_t = C(q_t) s_t. Purely linear in the state s_t."
      },
      {
        "id": "R1",
        "index": 1,
        "name": "Normalized / Soft",
        "shortCue": "Smooth focus across items",
        "plainSummary": "Compares a query smoothly against memory and divides by the total so weights behave like gentle percentages — strong matches stand out while weaker ones softly blend in.",
        "analogy": "Giving every note a percentage share of your spotlight that adds up to 100%.",
        "mathDefinition": "R₁: Smooth analytic ratio or normalized competition over state (e.g., softmax, sparsemax, RBF, ratio normalization, or Born-rule |⟨ψ|q⟩|²)."
      },
      {
        "id": "R2",
        "index": 2,
        "name": "Discrete / Lookup",
        "shortCue": "Picks exact items or slots",
        "plainSummary": "Selects a specific small set of entries using a hard rule, ranking, hash key, or search index instead of blending everything together.",
        "analogy": "Pulling the top 3 matching folders out of a filing cabinet and ignoring the rest.",
        "mathDefinition": "R₂: Hard / piecewise-discrete addressing over stored entries (top-k, argmax, LSH/hash, ANN/HNSW traversal, pointer dereference)."
      },
      {
        "id": "R3",
        "index": 3,
        "name": "Nonlinear / Multi-Step",
        "shortCue": "Runs computation to read",
        "plainSummary": "Reading memory is itself a nonlinear calculation or multi-step reasoning process — like running a mini neural network stored inside memory or iterating until an answer settles.",
        "analogy": "Asking a librarian who thinks through several clues before handing you an answer.",
        "mathDefinition": "R₃: All computable readouts outside R₀–R₂ (e.g., MLP forward pass over fast weights, iterative equilibrium / Hopfield updates)."
      }
    ]
  },
  "boundaries": [
    {
      "id": "lossless-recall",
      "orientation": "horizontal",
      "afterRow": "P3",
      "name": "Lossless Recall Boundary",
      "shortLabel": "Pigeonhole limit — above here, exact worst-case recall is impossible",
      "plainSummary": "Any mechanism strictly above this line stores less memory than there are input tokens. By simple counting (the Pigeonhole Principle), it cannot guarantee remembering every arbitrary token verbatim.",
      "mathDefinition": "Worst-case exact (or constant-error δ < 1/2) single-index retrieval over alphabet |X| ≥ 2 requires Ω(n log |X|) bits, forcing π(M) ≥ 4."
    },
    {
      "id": "order-matters",
      "orientation": "vertical",
      "afterCol": "W2",
      "name": "Order-Matters Boundary",
      "shortLabel": "Left: commuting updates · Right: order matters",
      "plainSummary": "To the left, transition matrices commute — swapping two update steps gives the same transition matrix. To the right, order matters, which is necessary (but not sufficient) for tracking non-solvable permutations: whether it can depends on the specific algebra generated.",
      "mathDefinition": "Separates commutative transition semigroups (W₀–W₂) from non-abelian transitions (W₃–W₄). Non-commutativity is necessary, not sufficient, for non-solvable group tracking under Krohn–Rhodes decomposition — non-abelian nilpotent or solvable groups (e.g., Heisenberg H₃, D_n, Aff(1, 𝔽_p)) stay solvable; non-solvable tracking requires generating a non-solvable simple group such as A₅ ⊂ S₅."
    },
    {
      "id": "parallel-scan",
      "orientation": "vertical",
      "afterCol": "W3",
      "name": "Parallel-Scan Boundary",
      "shortLabel": "Left: exact parallel scan · Right: generally sequential",
      "plainSummary": "To the left, consecutive update steps compose associatively — so a long sequence can be processed in parallel in O(log n) steps. To the right, nonlinear dependencies usually force step-by-step updates.",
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
      "Rows (P0–P6) are defined as pairwise-disjoint set differences Pᵢ = Cᵢ \\ Cᵢ₋₁ of a strictly nested cumulative filtration C₀ ⊂ C₁ ⊂ … ⊂ C₆ = ℕ^ℕ, so every monotone bit-growth envelope falls in strictly one row.",
      "Columns (W0–W4) define W4 as the complement of W0–W3 among all computable update maps, assigning each declared mechanism to its first matching column.",
      "Readouts (R0–R3) define R3 as the catch-all outside R0–R2, guaranteeing total, unique coordinate assignment across the 7 × 5 × 4 = 140 lattice (124 valid, 8 ≡W0 collapsed, 8 ∅ impossible)."
    ],
    "limits": [
      "Coordinate completeness ≠ 124 irreducible primitives: Total partition guarantees every finite-precision mechanism lands in a slot, NOT that all 124 valid cells represent distinct, non-redundant, or irreducible computational primitives.",
      "Undecidability (Rice's Theorem): Given an arbitrary program, automatically finding its absolute smallest class is undecidable in general — entries use their canonical declared representation.",
      "Many-to-one quotient: Infinitely many constant-factor variants (like MHA, GQA, and MLA) intentionally share one cell as isotopes.",
      "Representation gauge & bit precision: Nonlinearity can sometimes be traded for larger state dimension (Koopman lifting), and exact vs. fixed-width arithmetic can move a data structure between rows (e.g., fixed-alphabet implicit segment trees are O(n) in P4, while merge-sort trees are Θ(n log n) in P5).",
      "Composition: Real architectures combine multiple cells as molecules (series, parallel, hierarchical, dual-timescale, or external scratchpad tape)."
    ]
  },
  "entries": [
    {
      "id": "pointwise-linear",
      "symbol": "Lin",
      "name": "Pointwise Linear Map",
      "mechanism": "Affine Projection (Stateless)",
      "origin": "Linear algebra (Gauss) · Neural: ADALINE, Widrow & Hoff, 1960",
      "period": 0,
      "write": 0,
      "read": 0,
      "geometry": "none",
      "retention": "None (S = 0)",
      "coupling": "Per-token (independent)",
      "computeCost": "O(n d²) total · O(d²) / token",
      "plainSummary": "Applies a single straight-line matrix multiply (plus optional bias) to each token independently. Zero memory is kept across tokens, and no nonlinear activation is applied.",
      "equation": "Write:  ∅   (no cross-token state)\nRead:   y_t = W x_t + b",
      "placementReason": [
        "P0 (Stateless): Zero memory carried across tokens (S(n) = 0); every position runs independently.",
        "W0 (No Mixing): Nothing is appended, shifted, or blended into any sequence state.",
        "R0 (Linear): Purely linear/affine transformation of the current token vector."
      ],
      "isotopes": [
        "Dense Linear",
        "Q/K/V/O Projections",
        "LM Head",
        "Low-Rank LoRA",
        "Identity Skip",
        "Orthogonal / Householder Linear"
      ],
      "caveat": "Forms the linear backbone of nearly every neural layer. Stacking pure Lin layers collapses into a single Lin unless separated by nonlinearities (MLP/Norm) or stateful operators.",
      "status": "indexed"
    },
    {
      "id": "pointwise-norm",
      "symbol": "Norm",
      "name": "Pointwise Norm / Softmax",
      "mechanism": "Smooth Ratio Normalization (Stateless)",
      "origin": "Gibbs, 1868 · Bridle, 1989/1990 (Softmax) · Ba, Kiros, & Hinton, 2016 (LayerNorm) · Zhang & Sennrich, 2019 (RMSNorm)",
      "period": 0,
      "write": 0,
      "read": 1,
      "geometry": "none",
      "retention": "None (S = 0)",
      "coupling": "Per-token (independent)",
      "computeCost": "O(nd) total · O(d) / token",
      "plainSummary": "Rescales or normalizes the numbers inside a single token (or output vocabulary) so they share a steady scale or sum to 100% — without reading any other token in the sequence.",
      "equation": "Write:  ∅   (no cross-token state)\nRead:   y_t = x_t / ‖x_t‖   or   y_t = softmax(x_t)",
      "placementReason": [
        "P0 (Stateless): Normalizes strictly within a single token position (S(n) = 0 across sequence).",
        "W0 (No Mixing): Carries no memory forward from earlier positions.",
        "R1 (Normalized / Soft): Smooth analytic ratio dividing by a norm or partition function."
      ],
      "isotopes": [
        "Softmax (1989)",
        "Sparsemax / Entmax",
        "LayerNorm (2016)",
        "RMSNorm (2019)",
        "QK-Norm",
        "L2 Sphere Norm",
        "Born-Cayley k=4 (QHN)"
      ],
      "caveat": "Completes the entire P0 row alongside Lin, Emb, and MLP. Note that BatchNorm is strictly P0 only at eval time with frozen stats; during training it couples across the batch axis.",
      "status": "indexed"
    },
    {
      "id": "static-lookup",
      "symbol": "Emb",
      "name": "Static Discrete Lookup",
      "mechanism": "Unigram Table / Hard Router (Stateless)",
      "origin": "Classical symbol tables · Neural: Bengio et al., 2003 (Embedding Layer)",
      "period": 0,
      "write": 0,
      "read": 2,
      "geometry": "none",
      "retention": "None (S = 0)",
      "coupling": "Per-token (independent)",
      "computeCost": "O(n) total · O(1) / token",
      "plainSummary": "Maps each individual token ID (or feature score) directly to a row in a static table or a discrete expert index. No past or future tokens are ever consulted.",
      "equation": "Write:  ∅   (no cross-token state)\nRead:   y_t = Table[ id_t ]   (or TopK route)",
      "placementReason": [
        "P0 (Stateless): Zero dynamic memory carried across tokens (S(n) = 0); tables live in static parameters θ.",
        "W0 (No Mixing): Nothing is appended, shifted, or blended into any sequence state.",
        "R2 (Discrete / Lookup): Exact index lookup or discrete hard routing decision."
      ],
      "isotopes": [
        "Token Embedding (2003)",
        "Unigram Lookup (N=1)",
        "MoE Top-k Router",
        "DeepEmbed (RWKV-8, 2025)"
      ],
      "caveat": "The stateless N = 1 sibling of Ngr (P1·W0·R2). Because lookups are deterministic and frozen at inference, large tables like DeepEmbed can be mmap-ed from host RAM or SSD with minimal VRAM overhead.",
      "status": "indexed"
    },
    {
      "id": "pointwise-mlp",
      "symbol": "MLP",
      "name": "Pointwise MLP / FFN",
      "mechanism": "Feedforward Network (Stateless)",
      "origin": "Rosenblatt, 1958 (Perceptron) · Rumelhart, Hinton, & Williams, 1986 (Backprop MLP)",
      "period": 0,
      "write": 0,
      "read": 3,
      "geometry": "none",
      "retention": "None (S = 0)",
      "coupling": "Per-token (independent)",
      "computeCost": "O(n d²) total · O(d²) / token",
      "plainSummary": "Transforms each token independently through stacked linear layers and nonlinear activations without reading or writing any cross-token memory. It provides expressive feature computation per token, not sequence recall.",
      "equation": "Write:  ∅   (no cross-token state)\nRead:   y_t = W₂ σ(W₁ x_t + b₁) + b₂",
      "placementReason": [
        "P0 (Stateless): Carries zero memory between tokens (S(n) = 0); every position runs independently.",
        "W0 (No Mixing): Nothing is appended, shifted, or blended into any sequence state.",
        "R3 (Nonlinear / Multi-Step): Applies nonlinear feedforward computation directly to the current token."
      ],
      "isotopes": [
        "ReLU FFN (2017)",
        "GELU FFN",
        "SwiGLU (2020)",
        "GeGLU",
        "0D Q-GLU (QHN)",
        "Token-wise MoE FFN"
      ],
      "caveat": "Token-mixing MLPs over a fixed window (MLP-Mixer) move to P1·W0·R3. Test-time-trained MLPs whose weights update online per token (TTT-MLP / Titans) turn the MLP itself into state and move to P1·W4·R3.",
      "status": "indexed"
    },
    {
      "id": "fir-filter",
      "symbol": "FIR",
      "name": "Finite Impulse Response",
      "mechanism": "Finite-Kernel Convolution (FIR)",
      "origin": "Classical DSP · Neural: Waibel et al., 1987/1989 (TDNN) · LeCun et al., 1989",
      "period": 1,
      "write": 0,
      "read": 0,
      "geometry": "s",
      "retention": "FIFO (width k)",
      "coupling": "→ Causal · ↔ Spatial",
      "computeCost": "O(nk) prefill · O(k) decode",
      "plainSummary": "Keeps a fixed-size sliding buffer of the last k tokens without blending them together. At each step it outputs a fixed weighted sum of those recent tokens, letting old tokens simply drop off the back once they leave the window.",
      "equation": "Write:  s_t = shift_k(s_{t-1}, x_t)\nRead:   y_t = Σ_{j=0}^{k-1} h_j · x_{t-j}",
      "placementReason": [
        "P1 (Constant): Stores only a fixed buffer of k − 1 past tokens, independent of total length n.",
        "W0 (No Mixing): Shifts incoming tokens in verbatim; older values are never mixed or rewritten.",
        "R0 (Linear): Applies a direct linear weighted sum (dot product) over the buffered window."
      ],
      "isotopes": [
        "1D Causal Conv",
        "2D Spatial Conv",
        "k=4 Q-FIR (QHN)",
        "Depthwise Conv",
        "Grouped Conv",
        "Dilated Conv"
      ],
      "caveat": "A global/long convolution whose kernel width grows with n (k = n) is a different element down at P4·W0·R0. Classic CNNs wrap this linear primitive inside stateless pointwise nonlinearities (ReLU/GELU at P0) and pooling.",
      "status": "indexed"
    },
    {
      "id": "windowed-softmax-attn",
      "symbol": "SwA",
      "name": "Windowed Softmax Attention",
      "mechanism": "Bounded-Window Softmax Attention",
      "origin": "Parmar et al., 2018 (Image Transformer) · Child et al., 2019 (Sparse TF) · Beltagy, Peters, & Cohan, 2020 (Longformer)",
      "period": 1,
      "write": 0,
      "read": 1,
      "geometry": "f",
      "retention": "FIFO / Chunk (width W)",
      "coupling": "→ Causal · ↔ Local",
      "computeCost": "O(nW) prefill · O(W) decode",
      "plainSummary": "Works exactly like Full Softmax Attention, but only keeps the most recent W tokens (or current chunk of size W). Once tokens leave the window they are dropped, keeping memory size strictly constant no matter how long the sequence grows.",
      "equation": "Write:  S_t = shift_W(S_{t-1}, (k_t, v_t))\nRead:   y_t = softmax(q_t K_{t,W}ᵀ / √d_k) V_{t,W}",
      "placementReason": [
        "P1 (Constant): Stores at most W key-value pairs per layer (O(W) = O(1) w.r.t. sequence length n).",
        "W0 (No Mixing): Shifts or resets entries verbatim by position without blending values at write time.",
        "R1 (Normalized / Soft): Uses the exact same smooth softmax readout as Full Softmax Attention (Sft)."
      ],
      "isotopes": [
        "Local Attn (2018)",
        "Sliding-Window (SWA)",
        "Chunked Local Attn",
        "Sink + Window"
      ],
      "caveat": "Shares identical FIFO memory with FIR (P1·W0·R0) — only the readout changes (linear vs. softmax). Stacking L sliding-window layers grows effective receptive field to L·W via depth. Score-based eviction (H2O/SnapKV) moves right to W4 because eviction depends on past state.",
      "status": "indexed"
    },
    {
      "id": "ngram-lookup",
      "symbol": "Ngr",
      "name": "N-gram Lookup Table",
      "mechanism": "Fixed-Window Hash / Table Lookup",
      "origin": "Shannon, 1948 (Markov N-gram) · Neural: Cheng et al., Jan 2026 (DeepSeek Engram)",
      "period": 1,
      "write": 0,
      "read": 2,
      "geometry": "f",
      "retention": "FIFO (width N)",
      "coupling": "→ Causal",
      "computeCost": "O(n) prefill · O(1) decode",
      "plainSummary": "Keeps only the last N − 1 token IDs in a tiny fixed window and jumps straight into a static lookup table using a hash of that tuple. Gives instant O(1) recall of common patterns and static facts without running heavy attention or MLP math.",
      "equation": "Write:  s_t = shift_N(s_{t-1}, token_t)\nRead:   y_t = Table[ hash(s_t) ]",
      "placementReason": [
        "P1 (Constant): Dynamic sequence state is just the fixed N − 1 token window (O(1) w.r.t. n).",
        "W0 (No Mixing): Shifts raw token IDs into the window without blending values; the table is frozen at inference.",
        "R2 (Discrete / Lookup): Uses an exact hash/address lookup into discrete table slots."
      ],
      "isotopes": [
        "Markov N-gram (1948)",
        "Hashed N-gram Embeddings",
        "DeepSeek Engram (2026)",
        "Qwen4 N-gram (2026)",
        "Static Q-Engram (QHN)"
      ],
      "caveat": "Part of the P1·W0 quartet alongside FIR (R0), SwA (R1), and wMLP (R3). Because the embedding table is static parameter memory θ (not growing with n), runtime state stays O(1). Online-updated tables leave W0.",
      "status": "indexed"
    },
    {
      "id": "windowed-mlp",
      "symbol": "wMLP",
      "name": "Windowed MLP (Neural LM)",
      "mechanism": "Fixed-Window Nonlinear Feedforward Read",
      "origin": "Bengio et al., 2003 (A Neural Probabilistic Language Model) · Precursor: Waibel et al., 1989 (TDNN)",
      "period": 1,
      "write": 0,
      "read": 3,
      "geometry": "s",
      "retention": "FIFO (width W)",
      "coupling": "→ Causal · ↔ Fixed Block",
      "computeCost": "O(nW d) prefill · O(W d) decode",
      "plainSummary": "Keeps a fixed sliding window of the last W tokens without blending them at write time, then concatenates the window and feeds it through a nonlinear MLP to produce the output.",
      "equation": "Write:  s_t = shift_W(s_{t-1}, x_t)\nRead:   y_t = MLP( concat(s_t) )",
      "placementReason": [
        "P1 (Constant): Stores a fixed buffer of W recent tokens (independent of sequence length n).",
        "W0 (No Mixing): Pure FIFO shift at write time; no earlier entry is overwritten or blended.",
        "R3 (Nonlinear / Multi-Step): Reads the buffered window through a nonlinear MLP (or iterative Hopfield readout)."
      ],
      "isotopes": [
        "Bengio Neural LM (2003)",
        "MLP-Mixer (2021)",
        "gMLP / ResMLP",
        "Windowed Hopfield Read"
      ],
      "caveat": "Completes the entire P1·W0 macro-cell 4-for-4 (FIR, SwA, Ngr, wMLP). Pure max-pooling over a window is discrete argmax (R2), not R3.",
      "status": "indexed"
    },
    {
      "id": "lti-state-space",
      "symbol": "LTI",
      "name": "LTI State-Space",
      "mechanism": "Time-Invariant Linear Recurrence (IIR)",
      "origin": "Kalman, 1960 (\"A New Approach to Linear Filtering and Prediction Problems\") · Classical IIR",
      "period": 1,
      "write": 1,
      "read": 0,
      "geometry": "s",
      "retention": "EXP (fixed A)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Maintains a fixed-size running summary and blends each new token into it using the exact same constant rule every single step. Past tokens fade away smoothly over time instead of dropping off abruptly.",
      "equation": "Write:  s_t = A s_{t-1} + b(x_t)   (constant A)\nRead:   y_t = C s_t",
      "placementReason": [
        "P1 (Constant): Holds a fixed-size vector state independent of sequence length n.",
        "W1 (Fixed Rule): Transition matrix A is constant across all tokens (linear time-invariant).",
        "R0 (Linear): Outputs a straight-line projection C s_t of the running state."
      ],
      "isotopes": [
        "EMA",
        "IIR Filter",
        "Linear RNN",
        "Linear Attn (a=1)",
        "S4 / S4D",
        "S5",
        "Fixed-decay RetNet"
      ],
      "caveat": "Bridges FIR (P1·W0·R0) and Input-Gated gLin (P1·W2·R0). Because A is fixed and linear, consecutive steps compose associatively for exact O(log n)-depth parallel evaluation. Adding input-dependent decay shifts it right to W2.",
      "status": "indexed"
    },
    {
      "id": "lti-wta",
      "symbol": "WTA",
      "name": "Fixed-Decay Winner-Take-All",
      "mechanism": "LTI Accumulator + Hard Discrete Read",
      "origin": "McCulloch & Pitts, 1943 (threshold readout) on Lapicque, 1907 (leaky integrator, non-resetting)",
      "period": 1,
      "write": 1,
      "read": 2,
      "geometry": "s",
      "retention": "EXP (fixed A)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Updates fixed-bit leaky channels with a constant decay rule, then reads out a hard discrete decision such as argmax or a non-resetting threshold spike.",
      "equation": "Write:  s_t = A s_{t-1} + b(x_t)   (fixed b-bit state)\nRead:   y_t = argmax(s_t)   or   1[s_t ≥ θ]",
      "placementReason": [
        "P1 (Constant): Fixed number of finite-bit leaky channels (independent of n).",
        "W1 (Fixed Rule): Purely additive/constant-decay update independent of state values.",
        "R2 (Discrete / Lookup): Outputs a hard winner index or threshold decision."
      ],
      "isotopes": [
        "Non-resetting LIF",
        "Winner-Take-All Readout",
        "Leaky Threshold Detector"
      ],
      "caveat": "A resetting spiking neuron (LIF with v_t ← 0 after firing) introduces state-dependent reset and moves right to W4. Exact unbounded-count sketches like Count-Min Sketch need O(log n) bits per counter and sit down in P2·W1·R2 (CMS).",
      "status": "indexed"
    },
    {
      "id": "wiener-system",
      "symbol": "Wnr",
      "name": "Wiener System",
      "mechanism": "LTI State + Static Nonlinear Readout",
      "origin": "Wiener, 1958 (Nonlinear Problems in Random Theory)",
      "period": 1,
      "write": 1,
      "read": 3,
      "geometry": "s",
      "retention": "EXP (fixed A)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Pairs a completely linear, unchanging running memory with a nonlinear decoder (such as an MLP) that reads from it — keeping parallelizable memory updates while outputting nonlinear features.",
      "equation": "Write:  s_t = A s_{t-1} + b(x_t)   (constant A)\nRead:   y_t = MLP(s_t)",
      "placementReason": [
        "P1 (Constant): Fixed-size linear state vector independent of sequence length n.",
        "W1 (Fixed Rule): Constant linear transition matrix A stays fully parallel-scan compatible.",
        "R3 (Nonlinear / Multi-Step): Applies an arbitrary static nonlinearity or MLP to read the state."
      ],
      "isotopes": [
        "Wiener Block Model (1958)",
        "Linear Reservoir + MLP Head",
        "Laguerre–Volterra Net"
      ],
      "caveat": "Putting the nonlinearity after the readout (W1·R3) preserves O(log n) parallel scan, unlike putting it inside the loop (nRNN at W4·R0).",
      "status": "indexed"
    },
    {
      "id": "normalized-linear-lti",
      "symbol": "nLin",
      "name": "Ratio-Decay Accumulator",
      "mechanism": "Normalized Linear Attention (Fixed Decay)",
      "origin": "Katharopoulos et al., 2020 (Linear Transformers) · Zhai et al., 2021 (AFT-simple) · Peng et al., 2023 (RWKV-4)",
      "period": 1,
      "write": 1,
      "read": 1,
      "geometry": "s",
      "retention": "EXP (fixed decay)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Keeps two fixed-size running sums — a weighted numerator and a normalizing denominator — fading both at the same unchanging rate every step. Dividing them at read time yields smooth normalized weights without storing past tokens.",
      "equation": "Write:  a_t = γ ⊙ a_{t-1} + k_t ⊗ v_t\n        b_t = γ ⊙ b_{t-1} + k_t       (fixed γ)\nRead:   y_t = (q_t · a_t) / (q_t · b_t)",
      "placementReason": [
        "P1 (Constant): Fixed-size numerator and denominator accumulators independent of sequence length n.",
        "W1 (Fixed Rule): Both state updates use a constant decay rate γ independent of incoming tokens.",
        "R1 (Normalized / Soft): Divides numerator by denominator to produce smooth ratio-normalized output."
      ],
      "isotopes": [
        "Normalized Linear Attn (2020)",
        "Performer (FAVOR+)",
        "AFT-simple (2021)",
        "RWKV-4 WKV (2023)"
      ],
      "caveat": "Both accumulators are LTI (W1); only the ratio readout moves this from R0 (LTI) to R1. AFT-full uses an n×n position bias (P4), whereas AFT-simple is P1. RWKV-5 dropped the denominator (moving back to LTI at R0) and upgraded to a matrix state.",
      "status": "indexed"
    },
    {
      "id": "gated-linear-ltv",
      "symbol": "gLin",
      "name": "Input-Gated Linear Recurrence",
      "mechanism": "Commutative / Diagonal LTV (Selective SSM)",
      "origin": "Classical LTV systems · Gu & Dao, 2023 (Mamba) & 2024 (Mamba-2 SSD) · Yang et al., 2023/2024 (GLA)",
      "period": 1,
      "write": 2,
      "read": 0,
      "geometry": "p",
      "retention": "EXP (input-gated)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan / SSD · O(1) decode",
      "plainSummary": "Keeps a fixed-size running memory and lets each incoming token decide how fast to fade old memories per channel or head. Because those decay gates act elementwise without rotating slots into each other, updates still commute and run in parallel.",
      "equation": "Write:  S_t = a_t(x_t) ⊙ S_{t-1} + b_t(x_t) v_t k_tᵀ\nRead:   y_t = S_t q_t",
      "placementReason": [
        "P1 (Constant): Fixed-size matrix/vector state per head or channel (O(1) w.r.t. sequence length n).",
        "W2 (Input-Gated): Diagonal/scalar decay A(x_t) adapts to each token yet commutes ([A(x), A(x')] = 0) for exact associative scan.",
        "R0 (Linear): Reads directly via linear projection / contraction S_t q_t."
      ],
      "isotopes": [
        "Mamba-1 (2023)",
        "Mamba-2 / SSD (2024)",
        "GLA (2023)",
        "RWKV-6 (2024)",
        "HGRN"
      ],
      "caveat": "By State-Space Duality (SSD), Mamba-2's recurrent scan and masked quadratic matrix form are two allotropes of this single element. Un-gated Linear Attention (a=1) sits left in W1; mLSTM uses a normalizer ratio (gNL at R1); non-commuting delta erasure sits right in W3 (Dlt).",
      "status": "indexed"
    },
    {
      "id": "gated-ratio-ltv",
      "symbol": "gNL",
      "name": "Gated Ratio Accumulator",
      "mechanism": "Input-Gated Normalized Linear Attention",
      "origin": "Gated extension of Katharopoulos et al., 2020 · Beck et al., 2024 (xLSTM mLSTM)",
      "period": 1,
      "write": 2,
      "read": 1,
      "geometry": "p",
      "retention": "EXP (input-gated)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Adds token-dependent forget gates to a numerator/denominator accumulator, so it can both selectively forget irrelevant history and output smooth ratio-normalized weights.",
      "equation": "Write:  a_t = g_t(x_t) ⊙ a_{t-1} + k_t ⊗ v_t\n        b_t = g_t(x_t) ⊙ b_{t-1} + k_t\nRead:   y_t = (q_t · a_t) / (q_t · b_t)",
      "placementReason": [
        "P1 (Constant): Fixed-size numerator and denominator state independent of sequence length n.",
        "W2 (Input-Gated): Diagonal/scalar token-dependent decay g_t commutes across steps.",
        "R1 (Normalized / Soft): Divides numerator by denominator at readout."
      ],
      "isotopes": [
        "mLSTM (xLSTM, 2024)",
        "Gated Normalized Linear Attn",
        "Gated EMA-Ratio"
      ],
      "caveat": "Combines the input-gating of gLin (W2) with the ratio readout of nLin (R1). mLSTM belongs here (not gLin) because it divides C_t q_t by max(|n_t·q_t|, 1); sLSTM sits in nRNN (P1·W4·R0).",
      "status": "indexed"
    },
    {
      "id": "gated-wta",
      "symbol": "gWTA",
      "name": "Gated Leaky Threshold / Argmax",
      "mechanism": "Selective LTV + Hard Discrete Read",
      "origin": "Input-gated extension of McCulloch & Pitts, 1943 leaky threshold / WTA",
      "period": 1,
      "write": 2,
      "read": 2,
      "geometry": "s",
      "retention": "EXP (input-gated)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Maintains fixed-bit channels with token-dependent commuting decay gates and reads out a hard discrete decision (argmax or non-resetting threshold).",
      "equation": "Write:  s_t = a_t(x_t) ⊙ s_{t-1} + b(x_t)   (fixed b-bit)\nRead:   y_t = argmax(s_t)   or   1[s_t ≥ θ]",
      "placementReason": [
        "P1 (Constant): Fixed number of finite-bit channels independent of sequence length n.",
        "W2 (Input-Gated): Elementwise decay a_t(x_t) commutes across steps for exact parallel scan.",
        "R2 (Discrete / Lookup): Outputs a hard winner index or threshold decision."
      ],
      "isotopes": [
        "Gated Winner-Take-All",
        "Input-Gated Non-Resetting LIF"
      ],
      "caveat": "Adding state-dependent reset (v_t ← 0 on spike) breaks commutativity and shifts right to W4.",
      "status": "indexed"
    },
    {
      "id": "gated-wiener",
      "symbol": "gWnr",
      "name": "Gated Wiener System",
      "mechanism": "Selective LTV State + Nonlinear Readout",
      "origin": "LTV extension of Wiener, 1958 (selective linear state + nonlinear readout)",
      "period": 1,
      "write": 2,
      "read": 3,
      "geometry": "s",
      "retention": "EXP (input-gated)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Uses token-dependent commuting forget gates to update a fixed-size memory in parallel, then decodes the memory through a nonlinear MLP head.",
      "equation": "Write:  s_t = a_t(x_t) ⊙ s_{t-1} + b(x_t)\nRead:   y_t = MLP(s_t)",
      "placementReason": [
        "P1 (Constant): Fixed-size vector/matrix state independent of sequence length n.",
        "W2 (Input-Gated): Commuting input-dependent diagonal gates preserve exact associative scan.",
        "R3 (Nonlinear / Multi-Step): Applies a nonlinear MLP or iterative head solely at readout."
      ],
      "isotopes": [
        "Gated Wiener Block",
        "Gated Linear + MLP Readout"
      ],
      "caveat": "Keeps nonlinear computation strictly outside the recurrent loop so parallel prefix scan remains exact.",
      "status": "indexed"
    },
    {
      "id": "delta-rule-fwp",
      "symbol": "Dlt",
      "name": "Delta Rule / Fast Weights",
      "mechanism": "Non-Abelian Affine LTV Recurrence",
      "origin": "Widrow & Hoff, 1960 (LMS) · Schmidhuber, 1992 (FWP) · Schlag, Irie, & Schmidhuber, 2021 · Yang et al., 2024/2025 (DeltaNet, GDN) · Siems et al., 2025 (DeltaProduct)",
      "period": 1,
      "write": 3,
      "read": 0,
      "geometry": "p",
      "retention": "OVR / Erasure (+ decay)",
      "coupling": "→ Causal",
      "computeCost": "O(n) chunkwise WY · O(1) decode",
      "plainSummary": "Keeps a fixed-size matrix memory and updates it by first checking what is already stored for the current key, erasing the old error, and writing the correction. Order genuinely matters, yet the update stays linear in the old state so chunks can still be solved in parallel.",
      "equation": "Write:  S_t = S_{t-1} + β_t (v_t − S_{t-1} k_t) k_tᵀ\n            = S_{t-1} (I − β_t k_t k_tᵀ) + β_t v_t k_tᵀ\nRead:   y_t = S_t q_t",
      "placementReason": [
        "P1 (Constant): Fixed-size matrix state S_t per head (O(d_k d_v), independent of sequence length n).",
        "W3 (Non-Commutative): Rank-1 transition A(x_t) = I − β_t k_t k_tᵀ does not commute across tokens, yet remains affine in S_{t-1} for exact associative scan / compact WY.",
        "R0 (Linear): Reads directly via matrix-vector contraction S_t q_t."
      ],
      "isotopes": [
        "LMS Delta Rule (1960)",
        "DeltaNet (2024)",
        "Gated DeltaNet",
        "Gated DeltaProduct (r=3)",
        "RWKV-7",
        "1D Q-Cayley / 2D Householder (QHN)",
        "TTT-Linear (no norm)",
        "Householder / Cayley LTV"
      ],
      "caveat": "When β_t = 1/‖k_t‖², A(x_t) is an exact orthogonal projection (erasure); when β_t = 2/‖k_t‖², it is an exact Householder reflection (d-block norm-preserving). Adding inner LayerNorm or nonlinear inner loss crosses into W4.",
      "status": "indexed"
    },
    {
      "id": "quantum-finite-automaton",
      "symbol": "QFA",
      "name": "Quantum Finite Automaton",
      "mechanism": "Unitary State + Born-Rule Readout",
      "origin": "Moore & Crutchfield, 1997/2000 (MO-QFA) · Kondacs & Watrous, 1997 (FOCS, MM-QFA)",
      "period": 1,
      "write": 3,
      "read": 1,
      "geometry": "d",
      "retention": "U (norm-preserving)",
      "coupling": "→ Causal",
      "computeCost": "O(n d²) scan · O(d²) decode",
      "plainSummary": "Holds a fixed-size unit-length state vector, rotates it with a different order-sensitive unitary matrix for each incoming token, and reads out probabilities by squaring its projection onto basis states (Born's rule).",
      "equation": "Write:  |ψ_t⟩ = U(x_t) |ψ_{t-1}⟩   (unitary U)\nRead:   p_i = |⟨e_i | ψ_t⟩|²",
      "placementReason": [
        "P1 (Constant): Fixed d-dimensional complex unit vector (independent of sequence length n).",
        "W3 (Non-Commutative): Unitary matrices U(x_t) are linear yet non-commuting (d-block group action).",
        "R1 (Normalized / Soft): Born-rule squared amplitude automatically forms a smooth probability simplex summing to 1."
      ],
      "isotopes": [
        "Measure-Once QFA (2000)",
        "Orthogonal Born-Rule RNN",
        "SU(d) / SO(d) Probability State"
      ],
      "caveat": "Norm-preserving unitary transitions eliminate exponential blow-up and support exact associative prefix composition, while quadratic Born-rule readout yields normalized probabilities with zero exp().",
      "status": "indexed"
    },
    {
      "id": "weighted-finite-automaton",
      "symbol": "WFA",
      "name": "Weighted / Group Automaton (Argmax)",
      "mechanism": "Non-Abelian Linear Automaton + Discrete Read",
      "origin": "Schützenberger, 1961 (\"On the definition of a family of automata\", Information and Control)",
      "period": 1,
      "write": 3,
      "read": 2,
      "geometry": "d",
      "retention": "U / OVR (group action)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) decode",
      "plainSummary": "Evolves a fixed-size state vector using non-commuting linear transition matrices (like permutation matrices for S_5) and reads out the winning discrete state ID via argmax.",
      "equation": "Write:  s_t = A(x_t) s_{t-1}   ([A(x), A(x')] ≠ 0)\nRead:   y_t = argmax(s_t)",
      "placementReason": [
        "P1 (Constant): Fixed-size vector/matrix state independent of sequence length n.",
        "W3 (Non-Commutative): Non-abelian linear transition matrices compose associatively in O(log n) parallel depth.",
        "R2 (Discrete / Lookup): Outputs an exact discrete state index or symbol class."
      ],
      "isotopes": [
        "Schützenberger WFA (1961)",
        "Linear Permutation Automaton (S_5)",
        "Non-Abelian Group Word Decoder"
      ],
      "caveat": "Non-commutativity alone is necessary, not sufficient: a WFA achieves exact parallel O(log n)-depth recognition of non-solvable group word problems only when the specific generated transition monoid contains a non-solvable simple group (e.g., A₅ ⊂ S₅). Nilpotent/solvable non-abelian generators (e.g., H₃, D_n) stay solvable.",
      "status": "indexed"
    },
    {
      "id": "nonabelian-wiener",
      "symbol": "dWnr",
      "name": "Non-Abelian Affine + Nonlinear Read",
      "mechanism": "Delta / Orthogonal State + MLP Head",
      "origin": "Non-abelian generalization of Wiener, 1958 (affine LTV state + MLP readout)",
      "period": 1,
      "write": 3,
      "read": 3,
      "geometry": "p",
      "retention": "OVR / U (affine)",
      "coupling": "→ Causal",
      "computeCost": "O(n) chunkwise WY · O(1) decode",
      "plainSummary": "Updates a fixed-size memory with order-sensitive yet parallelizable linear math (like DeltaNet or Householder reflections), then decodes the resulting state through a nonlinear MLP head.",
      "equation": "Write:  S_t = S_{t-1} A(x_t) + B(x_t)\nRead:   y_t = MLP(S_t q_t)",
      "placementReason": [
        "P1 (Constant): Fixed-size matrix/group state independent of sequence length n.",
        "W3 (Non-Commutative): Affine non-abelian update stays exact under associative scan / compact WY.",
        "R3 (Nonlinear / Multi-Step): Applies a nonlinear MLP or iterative head outside the recurrent loop."
      ],
      "isotopes": [
        "DeltaNet + MLP Head",
        "Orthogonal Fast-Weight + Nonlinear Read"
      ],
      "caveat": "Completes the entire P1 (O(1)) row 20-for-20! Keeps nonlinearity strictly at readout so temporal updates remain associative.",
      "status": "indexed"
    },
    {
      "id": "nonlinear-rnn",
      "symbol": "nRNN",
      "name": "Nonlinear Recurrence",
      "mechanism": "Simple Recurrent Network (Elman)",
      "origin": "Elman, 1990 (\"Finding Structure in Time\") · Precursor: Jordan, 1986",
      "period": 1,
      "write": 4,
      "read": 0,
      "geometry": "s",
      "retention": "OVR / Nonlinear decay",
      "coupling": "→ Causal",
      "computeCost": "O(n) sequential · O(1) decode",
      "plainSummary": "Keeps a single fixed-size hidden vector and passes the combined old memory and new token through a nonlinear squashing function at every step. That makes transitions very flexible, but breaks exact parallel shortcuts.",
      "equation": "Write:  h_t = σ(W_h h_{t-1} + W_x x_t + b)\nRead:   y_t = W_y h_t",
      "placementReason": [
        "P1 (Constant): Stores a fixed-size vector Markov state regardless of input length n.",
        "W4 (General Nonlinear): Nonlinearity σ inside the recurrence loop prevents exact associative parallel scan.",
        "R0 (Linear): Projects directly out of the Markov state via a linear matrix multiply."
      ],
      "isotopes": [
        "Elman RNN (1990)",
        "GRU (2014)",
        "LSTM (1997)"
      ],
      "caveat": "Dropping σ moves a Linear RNN left across the Parallel-Scan Boundary to LTI (P1·W1·R0). In LSTM, because h_{t-1} feeds back into the next step's gates, the true Markov state is s_t = (c_t, h_t), keeping it in P1·W4·R0.",
      "status": "indexed"
    },
    {
      "id": "lru-assoc-cache",
      "symbol": "LRU",
      "name": "Bounded Set-Associative Cache",
      "mechanism": "Exact-Tag Cache with LRU Eviction",
      "origin": "Wilkes, 1965 (\"Slave Memories\") · Sleator & Tarjan, 1985 (\"Amortized Efficiency of List Update and Paging Rules\") · QHN H100, 2026",
      "period": 1,
      "write": 4,
      "read": 2,
      "geometry": "f",
      "retention": "EVI (LRU eviction)",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(1) lookup / update",
      "plainSummary": "Keeps a fixed-size table of exact key-value entries. When a set fills up, it evicts the least-recently-used slot before writing the new item — giving crisp exact-cue recall inside strictly O(1) memory.",
      "equation": "Write:  cache[set(k_t)] ← insert_or_promote_LRU(k_t, v_t)\nRead:   y_t = exact_tag_match(cache[set(k_t)], k_t)",
      "placementReason": [
        "P1 (Constant): Fixed capacity (e.g., 4-way set-associative sets; 4.25 MiB/lane in QHN H100) independent of sequence length n.",
        "W4 (General Nonlinear): LRU recency tracking and eviction depend on prior cache state (non-affine, sequential).",
        "R2 (Discrete / Lookup): Performs exact discrete tag lookup over cached slots."
      ],
      "isotopes": [
        "Hardware Set-Associative Cache (1965)",
        "LRU Paging (1985)",
        "Dynamic Episodic Engram (QHN H100, 2026)"
      ],
      "caveat": "Bounded O(1) counterpart directly above SAM (P4·W4·R2) across the Lossless Recall Boundary. Delivers exact verbatim recall for cached cues without growing memory, while remaining subject to capacity eviction on arbitrary sequences.",
      "status": "indexed"
    },
    {
      "id": "score-evict-softmax",
      "symbol": "H2O",
      "name": "Score-Evicted Softmax Cache",
      "mechanism": "Heavy-Hitter / Importance-Based Eviction",
      "origin": "Zhang et al., 2023 (NeurIPS, H2O) · Li et al., 2024 (SnapKV)",
      "period": 1,
      "write": 4,
      "read": 1,
      "geometry": "f",
      "retention": "EVI (attention score)",
      "coupling": "→ Causal",
      "computeCost": "O(nB) prefill · O(B) decode",
      "plainSummary": "Caps the KV cache at a fixed budget B. Whenever it overflows, it drops the token with the lowest accumulated attention score so 'heavy hitter' tokens survive indefinitely.",
      "equation": "Write:  if |S| > B: drop argmin_i score_i(S)\nRead:   y_t = softmax(q_t K_tᵀ / √d_k) V_t",
      "placementReason": [
        "P1 (Constant): Bounded cache budget B = O(1) (moves to P2/P3/P4 if configured as a function of n).",
        "W4 (General Nonlinear): Evicting by accumulated past scores depends on internal state history (non-associative).",
        "R1 (Normalized / Soft): Reads retained entries via standard softmax attention."
      ],
      "isotopes": [
        "H2O (2023)",
        "SnapKV (2024)",
        "Scissorhands (2023)",
        "LFU-Softmax Cache"
      ],
      "caveat": "Unlike FIFO Sliding Window (SwA at P1·W0·R1), score-based eviction depends on prior state — shifting it across the Parallel-Scan Boundary to W4.",
      "status": "indexed"
    },
    {
      "id": "ttt-mlp",
      "symbol": "TTT",
      "name": "Test-Time-Trained MLP",
      "mechanism": "Inner-Optimization Nonlinear Fast Weights",
      "origin": "Schmidhuber, 1992 (Nonlinear FWP) · Sun et al., 2024 (ICML, TTT) · Behrouz, Zhong, & Mirrokni, 2024 (Titans)",
      "period": 1,
      "write": 4,
      "read": 3,
      "geometry": "p",
      "retention": "OVR (gradient descent)",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(1) decode (inner grad)",
      "plainSummary": "Treats a small neural network (an MLP) as the memory state itself. Each incoming token triggers a gradient-descent step updating the MLP's weights online, and reading runs a forward pass through that updated MLP.",
      "equation": "Write:  W_t = W_{t-1} − η ∇_W ℓ(f_{W_{t-1}}(k_t), v_t)\nRead:   y_t = f_{W_t}(q_t)",
      "placementReason": [
        "P1 (Constant): Memory is the fixed parameter tensor W_t of the inner MLP (independent of n).",
        "W4 (General Nonlinear): Gradient descent through a nonlinear network is non-affine and non-associative.",
        "R3 (Nonlinear / Multi-Step): Reading executes a nonlinear MLP forward pass f_{W_t}(q_t)."
      ],
      "isotopes": [
        "Nonlinear FWP (1992)",
        "TTT-MLP (2024)",
        "Titans Neural Memory (2024)"
      ],
      "caveat": "Dropping the inner nonlinearity and LayerNorm collapses TTT-Linear back left to Dlt (P1·W3·R0).",
      "status": "indexed"
    },
    {
      "id": "dyadic-buffer",
      "symbol": "Dyd",
      "name": "Power-of-Two Snapshot Buffer",
      "mechanism": "Online O(log n) Absolute Checkpoints",
      "origin": "Geometric epoch checkpointing (online O(log n) W0; contrast: Datar et al., 2002)",
      "period": 2,
      "write": 0,
      "read": 0,
      "geometry": "f",
      "retention": "LOG (t = 2^k snaps)",
      "coupling": "→ Causal",
      "computeCost": "O(n log n) prefill · O(log n) decode",
      "plainSummary": "Writes a snapshot verbatim only when the step index hits a power of two (1, 2, 4, 8, ...). Because checkpoints never drop future-needed items, it is strictly online in O(log n) space — unlike sliding lags t − 2^k, which would require Ω(n) memory.",
      "equation": "Write:  if t = 2^k: append x_t   (⌈log₂ n⌉ snapshots)\nRead:   y_t = Σ_k w_k · s_k",
      "placementReason": [
        "P2 (Logarithmic): Stores strictly O(log n) snapshots covering length n.",
        "W0 (No Mixing): Write-once positional rule with zero value blending.",
        "R0 (Linear): Combines retained checkpoints via a linear weighted sum."
      ],
      "isotopes": [
        "Power-of-Two Snapshot Ring",
        "Geometric Epoch Checkpoints"
      ],
      "caveat": "Audit correction: exact sliding lags {t − 2^k} cannot be maintained online in o(n) space (they require remembering intermediate values you dropped). True recency-weighted O(log n) summaries use block-carry merging (W1/W4).",
      "status": "indexed"
    },
    {
      "id": "dyadic-softmax",
      "symbol": "LogA",
      "name": "Power-of-Two Softmax Cache",
      "mechanism": "Online O(log n) Checkpoint Softmax",
      "origin": "Geometric checkpoint KV cache (contrast: Li et al., 2019 LogSparse, O(n) total KV)",
      "period": 2,
      "write": 0,
      "read": 1,
      "geometry": "f",
      "retention": "LOG (t = 2^k snaps)",
      "coupling": "→ Causal",
      "computeCost": "O(n log n) prefill · O(log n) decode",
      "plainSummary": "Retains key-value checkpoints captured at absolute power-of-two positions (t = 1, 2, 4, 8, ...) and reads them via standard softmax attention — strictly online in O(log n) persistent space.",
      "equation": "Write:  if t = 2^k: append (k_t, v_t)\nRead:   y_t = softmax(q_t K_{log}ᵀ / √d_k) V_{log}",
      "placementReason": [
        "P2 (Logarithmic): Only O(log n) checkpoint entries are ever stored.",
        "W0 (No Mixing): Write-once positional retention with no value-dependent eviction.",
        "R1 (Normalized / Soft): Smooth softmax competition over retained checkpoints."
      ],
      "isotopes": [
        "Geometric Checkpoint KV",
        "Online O(log n) Anchor Cache"
      ],
      "caveat": "Audit correction: exact sliding lags {t − 2^k} require Ω(n) online storage; classic LogSparse Transformer keeps O(n) total KV and only sparsifies reads. Fixed absolute checkpoints keep persistent state strictly O(log n).",
      "status": "indexed"
    },
    {
      "id": "binary-counter",
      "symbol": "Cnt",
      "name": "Exact Binary Counter",
      "mechanism": "Unbounded Positional Counter",
      "origin": "Minsky, 1961 (\"Recursive Unsolvability of Post's Problem of Tag\", Annals of Math.)",
      "period": 2,
      "write": 1,
      "read": 0,
      "geometry": "s",
      "retention": "∞ Exact Count",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(log n) bit ops",
      "plainSummary": "Simply counts how many tokens (or events) have passed without overflowing. Representing any count up to n requires exactly ⌈log₂(n+1)⌉ bits of state.",
      "equation": "Write:  c_t = c_{t-1} + 1   (mod 2^⌈log₂(n+1)⌉)\nRead:   y_t = c_t",
      "placementReason": [
        "P2 (Logarithmic): True bit complexity is Θ(log n) — strictly impossible in fixed-bit P1.",
        "W1 (Fixed Rule): Constant additive increment independent of input values.",
        "R0 (Linear): Reads the counter value directly."
      ],
      "isotopes": [
        "Unary→Binary Counter",
        "RoPE Position Index Register",
        "Token-Length Tracker"
      ],
      "caveat": "The minimal mechanism separating O(1) fixed-bit state (P1) from O(log n) unbounded position tracking (P2). Adding signed +1/−1 input increments yields a 1-counter Dyck-1 recognizer.",
      "status": "indexed"
    },
    {
      "id": "count-min-sketch",
      "symbol": "CMS",
      "name": "Count-Min Sketch",
      "mechanism": "Fixed-Width Frequency Sketch (O(log n) Bits)",
      "origin": "Cormode & Muthukrishnan, 2004 (LATIN) / 2005 (J. Algorithms, Count-Min Sketch)",
      "period": 2,
      "write": 1,
      "read": 2,
      "geometry": "p",
      "retention": "∞ Additive Sketch",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(d_hash) update/query",
      "plainSummary": "Maintains d rows of w integer counters indexed by independent hash functions. Each token increments its d hashed cells by 1; querying returns the minimum across those d cells to estimate frequency with controlled overcount.",
      "equation": "Write:  C[j, h_j(x_t)] ← C[j, h_j(x_t)] + 1\nRead:   f̂(x) = min_j C[j, h_j(x)]",
      "placementReason": [
        "P2 (Logarithmic): Fixed (ε, δ) gives O(1) counters, each requiring Θ(log n) bits for exact counts up to n.",
        "W1 (Fixed Rule): Purely additive linear updates independent of existing cell values.",
        "R2 (Discrete / Lookup): Hash addressing followed by discrete min over the d rows."
      ],
      "isotopes": [
        "Count-Min Sketch (2005)",
        "Count Sketch (2002, median read)"
      ],
      "caveat": "Audit correction: moved here from P1·W1·R2 (WTA) because exact unbounded integer counters up to n strictly take O(log n) bits, not O(1) bits.",
      "status": "indexed"
    },
    {
      "id": "bentley-saxe-softmax",
      "symbol": "BSM",
      "name": "Bentley–Saxe Block Merge",
      "mechanism": "Binary-Carry Dyadic Summary + Softmax",
      "origin": "Bentley & Saxe, 1980 (\"Decomposable Searching Problems\", J. Algorithms)",
      "period": 2,
      "write": 1,
      "read": 1,
      "geometry": "f",
      "retention": "MER (2^k binary carry)",
      "coupling": "→ Causal",
      "computeCost": "O(n) amort. · O(log n) decode",
      "plainSummary": "Merges past tokens into power-of-two summary blocks like carrying digits in binary addition (1, 2, 4, 8, ...), covering the entire history in just O(log n) blocks read via normalized softmax.",
      "equation": "Write:  append block; while two size 2^k exist, sum/mean\nRead:   y_t = softmax(q_t B_tᵀ / √d_k) V_{B,t}",
      "placementReason": [
        "P2 (Logarithmic): At most ⌈log₂(n+1)⌉ summary blocks exist simultaneously.",
        "W1 (Fixed Rule): Position-triggered binary-carry additive merge (independent of values).",
        "R1 (Normalized / Soft): Smooth softmax attention across the O(log n) merged blocks."
      ],
      "isotopes": [
        "Bentley–Saxe Dynamization (1980)",
        "Binary-Carry KV Compression"
      ],
      "caveat": "Unlike write-once LogA checkpoints (W0), binary-carry merging integrates every past token into at least one block. Fixed-bit block means take Θ(log n) bits; exact unrounded sums take Σ_{k=0}^{log n} (k+c) = Θ(log² n) bits — both strictly in P2 = O(polylog n) \\ O(1).",
      "status": "indexed"
    },
    {
      "id": "hyperloglog",
      "symbol": "HLL",
      "name": "HyperLogLog Sketch",
      "mechanism": "Sub-Logarithmic Cardinality Sketch",
      "origin": "Flajolet & Martin, 1985 (JCSS) · Flajolet, Fusy, Gandouet, & Meunier, 2007 (AoFA, HyperLogLog)",
      "period": 2,
      "write": 4,
      "read": 1,
      "geometry": "s",
      "retention": "OVR (register max)",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(1) update",
      "plainSummary": "Estimates how many unique tokens have appeared so far using only a handful of tiny registers recording the rarest hash pattern seen — taking just O(log log n) bits per register.",
      "equation": "Write:  M[j] = max(M[j], leading_zeros(h(x_t)))\nRead:   E = α_m m² · (Σ_j 2^{-M[j]})⁻¹",
      "placementReason": [
        "P2 (Logarithmic / Polylog): Uses O(log log n) bits per register, sitting inside I₂ = O(polylog n).",
        "W4 (General Nonlinear): Update applies a state-dependent max against existing register contents.",
        "R1 (Normalized / Soft): Estimates cardinality via a smooth harmonic-mean ratio."
      ],
      "isotopes": [
        "Morris Counter (1978, see Mor)",
        "Flajolet–Martin (1985)",
        "HyperLogLog (2007)"
      ],
      "caveat": "Classic proof that massive streaming statistics (like distinct-token count up to 2⁶⁴) need only kilobytes of memory — strictly lossy/approximate.",
      "status": "indexed"
    },
    {
      "id": "reservoir-log",
      "symbol": "Rsv",
      "name": "Reservoir Sampling (log n)",
      "mechanism": "Uniform Streaming Sample (k = log n)",
      "origin": "Fan, Muller, & Rezucha, 1962 (JASA) · Vitter, 1985 (ACM TOMS, Algorithm R)",
      "period": 2,
      "write": 4,
      "read": 2,
      "geometry": "f",
      "retention": "EVI (prob. replace k/t)",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(1) update",
      "plainSummary": "Maintains a uniform random sample of k = ⌈log₂ n⌉ past tokens seen so far by randomly replacing an existing slot with probability k / t as each new token arrives.",
      "equation": "Write:  if j = Rand(1..t) ≤ k: R[j] ← x_t\nRead:   y_t = lookup(R, q_t)",
      "placementReason": [
        "P2 (Logarithmic): Retains k = O(log n) sampled entries.",
        "W4 (General Nonlinear): Randomized index replacement depends on step/state budget.",
        "R2 (Discrete / Lookup): Discrete retrieval over retained sample slots."
      ],
      "isotopes": [
        "Algorithm R (Vitter, 1985)",
        "Weighted Reservoir (Chao 1982)"
      ],
      "caveat": "Guarantees exact uniform marginal distribution over history. Storing k = ⌈log₂ n⌉ fixed-alphabet items takes Θ(log n) bits (or Θ(log² n) bits with log n-bit IDs/timestamps) — both strictly in P2. Fixed k sits in P1; √n sits in P3.",
      "status": "indexed"
    },
    {
      "id": "morris-counter",
      "symbol": "Mor",
      "name": "Morris Approximate Counter",
      "mechanism": "O(log log n)-Bit Probabilistic Counter",
      "origin": "Morris, 1978 (\"Counting Large Numbers of Events in Small Registers\", CACM)",
      "period": 2,
      "write": 4,
      "read": 3,
      "geometry": "s",
      "retention": "OVR (prob. 2^{-c})",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(1) update",
      "plainSummary": "Counts up to n using only O(log log n) bits by storing the exponent c ≈ log₂ n and incrementing c only with probability 2^{-c}. Decoding returns the nonlinear estimate 2^c − 1.",
      "equation": "Write:  with prob 2^{-c}: c ← c + 1\nRead:   n̂ = 2^c − 1",
      "placementReason": [
        "P2 (Logarithmic / Polylog): Requires Θ(log log n) bits — exponentially smaller than an exact binary counter (Cnt).",
        "W4 (General Nonlinear): State-dependent transition probability 2^{-c}.",
        "R3 (Nonlinear / Multi-Step): Exponential readout map 2^c − 1."
      ],
      "isotopes": [
        "Morris Counter (1978)",
        "Morris+ Averaged Counter"
      ],
      "caveat": "Often cited as the oldest streaming algorithm in computer science — proves approximate counting breaks the Θ(log n) exact-counter barrier.",
      "status": "indexed"
    },
    {
      "id": "strided-sublinear-buf",
      "symbol": "Blk",
      "name": "Strided Block Buffer (√n)",
      "mechanism": "Sublinear Summary Store",
      "origin": "Classical √n space-time sampling / checkpointing (cf. Munro & Paterson, 1980)",
      "period": 3,
      "write": 0,
      "read": 0,
      "geometry": "f",
      "retention": "MER (√n stride)",
      "coupling": "→ Causal",
      "computeCost": "O(n√n) prefill · O(√n) decode",
      "plainSummary": "Keeps one representative summary per √n-sized block of tokens — growing meaningfully with context length while remaining strictly smaller than the full sequence.",
      "equation": "Write:  store every ⌈√n⌉-th token or block mean\nRead:   y_t = Σ_j w_j · b_j",
      "placementReason": [
        "P3 (Sublinear): Stores Θ(√n) entries, strictly between polylog(n) and o(n).",
        "W0 (No Mixing): Position-scheduled block sampling / storage.",
        "R0 (Linear): Linear weighted combination over stored summaries."
      ],
      "isotopes": [
        "√n Checkpointing Buffer",
        "Block-Mean Summary Bank"
      ],
      "caveat": "Represents the sublinear polynomial regime (n^α, 0 < α < 1) bridging logarithmic summaries (P2) and full linear storage (P4).",
      "status": "indexed"
    },
    {
      "id": "landmark-softmax",
      "symbol": "Lmk",
      "name": "Sublinear Landmark Softmax",
      "mechanism": "√n-Anchor Softmax Attention",
      "origin": "Mohtashami & Jaggi, 2023 (NeurIPS, Landmark Attention, √n-chunk scaling policy)",
      "period": 3,
      "write": 0,
      "read": 1,
      "geometry": "f",
      "retention": "MER (√n anchors)",
      "coupling": "→ Causal · ↔ Global",
      "computeCost": "O(n√n) prefill · O(√n) decode",
      "plainSummary": "Compresses history into √n landmark tokens (one per √n-token chunk) and runs smooth softmax attention over those anchors — cutting memory and compute steeply below full O(n) KV caches.",
      "equation": "Write:  keep 1 landmark vector per √n block\nRead:   y_t = softmax(q_t L_tᵀ / √d_k) V_{L,t}",
      "placementReason": [
        "P3 (Sublinear): Persistent anchor count grows as Θ(√n) ∈ o(n).",
        "W0 (No Mixing): Landmarks are appended per chunk without rewriting earlier anchors.",
        "R1 (Normalized / Soft): Standard softmax readout over retained landmarks."
      ],
      "isotopes": [
        "√n Landmark Attention",
        "Adaptive Sublinear Summary KV"
      ],
      "caveat": "If chunk size stays constant (e.g., 1 landmark per 64 tokens), memory scales linearly as n/64 = O(n) (P4). Only growing chunk size (e.g., √n) enters P3.",
      "status": "indexed"
    },
    {
      "id": "misra-gries",
      "symbol": "MG",
      "name": "Misra–Gries Frequent Items",
      "mechanism": "Sublinear Heavy-Hitter Counter Map",
      "origin": "Misra & Gries, 1982 (\"Finding Repeated Elements\", Sci. Comput. Prog.) · Precursor: Boyer & Moore, 1981 (MJRTY)",
      "period": 3,
      "write": 4,
      "read": 2,
      "geometry": "f",
      "retention": "EVI (counter decrement)",
      "coupling": "→ Causal",
      "computeCost": "O(n) · O(1) amort. update",
      "plainSummary": "Tracks up to √n candidate heavy-hitter tokens. When a new token arrives and the table is full, every counter decrements by 1 and zeros are evicted — guaranteeing all sufficiently frequent tokens survive.",
      "equation": "Write:  inc(k) if k∈M; else insert; else dec all & drop 0\nRead:   y_t = M.get(k_t, 0)",
      "placementReason": [
        "P3 (Sublinear): With threshold ε = 1/√n, stores √n counters up to n → Θ(√n log n) bits ∈ o(n) \\ O(polylog n) = P₃.",
        "W4 (General Nonlinear): Decrement-and-evict depends on full current counter state.",
        "R2 (Discrete / Lookup): Exact discrete key lookup returning estimated frequency."
      ],
      "isotopes": [
        "Misra–Gries (1982)",
        "Space-Saving Sketch (2005)"
      ],
      "caveat": "Demonstrates how state-dependent eviction in sublinear memory guarantees exact recall of high-frequency items while discarding rare singletons.",
      "status": "indexed"
    },
    {
      "id": "frequent-directions",
      "symbol": "FD",
      "name": "Frequent Directions Sketch",
      "mechanism": "Deterministic √n Covariance Matrix Sketch",
      "origin": "Liberty, 2013 (KDD, \"Simple and Deterministic Matrix Sketching\")",
      "period": 3,
      "write": 4,
      "read": 0,
      "geometry": "p",
      "retention": "OVR (SVD shrink)",
      "coupling": "→ Causal",
      "computeCost": "O(n ℓ d) · O(ℓ d) state",
      "plainSummary": "Matrix generalization of Misra–Gries: maintains ℓ = √n principal directions of past vectors, shrinking singular values whenever the sketch fills up to preserve the dominant subspace.",
      "equation": "Write:  insert x_t; SVD B = UΣVᵀ; Σ ← √max(0, Σ² − δI)\nRead:   y_t = (Bᵀ B) q_t",
      "placementReason": [
        "P3 (Sublinear): Stores ℓ = Θ(√n) rows (strictly o(n)).",
        "W4 (General Nonlinear): Periodic SVD shrinkage depends nonlinearly on current sketch matrix.",
        "R0 (Linear): Outputs linear covariance projection (BᵀB) q_t."
      ],
      "isotopes": [
        "Frequent Directions (2013)",
        "Robust Frequent Directions"
      ],
      "caveat": "Exact deterministic matrix analog of Misra–Gries (MG at P3·W4·R2).",
      "status": "indexed"
    },
    {
      "id": "sublinear-h2o",
      "symbol": "sH2O",
      "name": "Sublinear Score-Evicted KV",
      "mechanism": "√n-Budget Importance-Evicted Softmax",
      "origin": "Sublinear B(n) = √n policy of Zhang et al., 2023 (NeurIPS, H2O)",
      "period": 3,
      "write": 4,
      "read": 1,
      "geometry": "f",
      "retention": "EVI (score, B=√n)",
      "coupling": "→ Causal",
      "computeCost": "O(n√n) prefill · O(√n) decode",
      "plainSummary": "Same importance-based eviction rule as H2O, but with a cache budget that grows as √n — balancing growing recall capacity against strictly sublinear memory.",
      "equation": "Write:  if |S| > ⌈√n⌉: drop argmin_i score_i(S)\nRead:   y_t = softmax(q_t K_tᵀ / √d_k) V_t",
      "placementReason": [
        "P3 (Sublinear): Budget grows as B(n) = Θ(√n) ∈ o(n).",
        "W4 (General Nonlinear): State-dependent score eviction (non-associative).",
        "R1 (Normalized / Soft): Standard softmax readout over retained entries."
      ],
      "isotopes": [
        "√n-Budget H2O",
        "√n-Budget SnapKV"
      ],
      "caveat": "Illustrates how tunable-budget eviction spans P1 (fixed B), P2 (log n), P3 (√n), and P4 (ρn).",
      "status": "indexed"
    },
    {
      "id": "global-conv",
      "symbol": "gCnv",
      "name": "Global Convolution (Long FIR)",
      "mechanism": "Unbounded-Horizon Linear Filter",
      "origin": "Classical Fourier / DSP · Romero et al., 2021 (CKConv) · Poli et al., 2023 (Hyena)",
      "period": 4,
      "write": 0,
      "read": 0,
      "geometry": "f",
      "retention": "∞ Append",
      "coupling": "→ Causal · ↔ Global",
      "computeCost": "O(n log n) FFT · O(n) direct",
      "plainSummary": "Extends a standard convolution filter to cover the entire sequence history (kernel length = n). Stores all past tokens verbatim and computes a linear weighted sum using FFT acceleration.",
      "equation": "Write:  S_t = S_{t-1} ∥ x_t\nRead:   y_t = Σ_{τ=0}^{t} h_τ · x_{t−τ}   (FFT-accelerated)",
      "placementReason": [
        "P4 (Linear): Full-length history buffer and kernel scale linearly as O(n).",
        "W0 (No Mixing): Appends raw tokens verbatim with no blending at write time.",
        "R0 (Linear): Pure linear convolution readout (exact dual of masked Toeplitz matmul)."
      ],
      "isotopes": [
        "CKConv (2021)",
        "Hyena Implicit Conv (2023)",
        "FFT Long Convolution"
      ],
      "caveat": "The unbounded P4 sibling of FIR (P1·W0·R0). Notice FFT drops prefill compute to O(n log n) while persistent memory stays O(n).",
      "status": "indexed"
    },
    {
      "id": "full-softmax-attn",
      "symbol": "Sft",
      "name": "Full Softmax Attention",
      "mechanism": "Scaled Dot-Product Attention",
      "origin": "Bahdanau, Cho, & Bengio, 2014/ICLR 2015 · Luong, Pham, & Manning, 2015 (dot) · Vaswani et al., 2017 (scaled MHA)",
      "period": 4,
      "write": 0,
      "read": 1,
      "geometry": "f",
      "retention": "∞ Append",
      "coupling": "↔ Bi · → Causal · ⤢ Cross",
      "computeCost": "O(n²) prefill · O(n) decode",
      "plainSummary": "Saves a key and value note for every token seen so far without blending them. When reading, it compares the current query against every saved token, turns those scores into smooth percentages (softmax), and blends the matching values together.",
      "equation": "Write:  S_t = S_{t-1} ∥ (k_t, v_t)\nRead:   y_t = softmax(q_t K_tᵀ / √d_k) V_t",
      "placementReason": [
        "P4 (Linear): Keeps one key-value pair per token, so persistent memory grows proportionally to n.",
        "W0 (No Mixing): Appends tokens verbatim at write time; no earlier entry is blended or overwritten.",
        "R1 (Normalized / Soft): Smooth softmax weights turn similarity scores into percentages summing to 100%."
      ],
      "isotopes": [
        "MHA (2017)",
        "MQA",
        "GQA",
        "MLA",
        "HCA (V4, m'=128)"
      ],
      "caveat": "The famous O(n²) score matrix is temporary compute/activation (avoided in materialization by FlashAttention); persistent KV state is O(n), placing this element in P4. Complete models like the OG Transformer are molecules built on top of this element.",
      "status": "indexed"
    },
    {
      "id": "topk-sparse-retrieval",
      "symbol": "TopK",
      "name": "Top-k Sparse Retrieval",
      "mechanism": "Dynamic Hard / Indexed Selection",
      "origin": "Weston, Chopra, & Bordes, 2014/2015 (MemNN) · Khandelwal et al., 2019/2020 (kNN-LM) · Roy et al., 2021 (Routing TF)",
      "period": 4,
      "write": 0,
      "read": 2,
      "geometry": "f",
      "retention": "∞ Append",
      "coupling": "→ Causal · ↔ Global",
      "computeCost": "O(nK) prefill · O(K) read (+ index)",
      "plainSummary": "Stores the full history (or compressed blocks) of past tokens like Sft, then uses a fast scorer or index to pick only the K most relevant items before reading them — avoiding dense attention over the entire history.",
      "equation": "Write:  S_t = S_{t-1} ∥ (k_t, v_t)\nRead:   I_t = TopK(score(q_t, K_t))\n        y_t = Read(q_t, S_t[I_t])",
      "placementReason": [
        "P4 (Linear): Persistent store holds all n past tokens (or fixed-ratio compressed blocks, O(n)).",
        "W0 (No Mixing): Appends entries without rewriting or blending earlier stored items.",
        "R2 (Discrete / Lookup): Hard Top-k selection chooses a discrete subset of entries before aggregation."
      ],
      "isotopes": [
        "MemNN (2014)",
        "kNN-LM (2019)",
        "Routing / LSH Attn",
        "Memorizing TF (2022)",
        "NSA / DSA / CSA (2025–26)",
        "QSA (Qwen4, 2026)",
        "Sparse MQA (Mistral 5, 2026)"
      ],
      "caveat": "Active read footprint drops to O(K) even though persistent storage remains O(n) (P4). Adding a persistent multi-level index (e.g., HNSW) can lift total storage to P5·W0·R2.",
      "status": "indexed"
    },
    {
      "id": "prefix-sum-array",
      "symbol": "Pfx",
      "name": "Prefix-Sum Array (Fixed-Width)",
      "mechanism": "Stored Cumulative Scan History (O(n) Bits)",
      "origin": "Iverson, 1962 (APL scan) · Blelloch, 1990 (\"Prefix Sums and Their Applications\")",
      "period": 4,
      "write": 1,
      "read": 0,
      "geometry": "s",
      "retention": "∞ Append (running sum)",
      "coupling": "→ Causal",
      "computeCost": "O(n) scan · O(1) range diff",
      "plainSummary": "Stores the entire running total at every step t so any arbitrary window sum [l, r] can be recovered instantly with a single subtraction s_r − s_{l−1}.",
      "equation": "Write:  s_t = s_{t-1} + x_t   (fixed b-bit / mod 2^b; keep s_{1..t})\nRead:   y_{[l,r]} = s_r − s_{l−1}",
      "placementReason": [
        "P4 (Linear): Stores n prefix slots of fixed b bits (Θ(n) bits). Exact unbounded integer sums over [0, σ−1] grow to log n bits per slot → Θ(n log n) bits (P5).",
        "W1 (Fixed Rule): Constant additive recurrence s_t = s_{t-1} + x_t.",
        "R0 (Linear): Linear range difference readout."
      ],
      "isotopes": [
        "Fixed-Bit / Modular Prefix Array",
        "Integral Image / Summed-Area Table (fixed width)",
        "Implicit Variable-Width Segment Tree (fixed σ, O(n) bits)",
        "Implicit Variable-Width Fenwick / BIT (fixed σ, O(n) bits)"
      ],
      "caveat": "Bit-complexity precision: ordinary fixed-alphabet Segment Trees and Fenwick Trees with implicit heap indexing and variable-width nodes (d + c bits at height d) use Σ_{d=0}^{log n} (n/2^d)(d + c) = O(n) total bits (P4), not P5! Only unbounded-width sums stored uniformly, explicit pointers, or log n full levels enter P5.",
      "status": "indexed"
    },
    {
      "id": "mutable-tape",
      "symbol": "Tape",
      "name": "Mutable Tape / Stack (TM / PDA)",
      "mechanism": "Read/Write Linear Memory with Moving Head",
      "origin": "Turing, 1936 (Turing Machine) · Oettinger, 1961 (\"Automatic Syntactic Analysis and the Pushdown Store\") · Chomsky, 1962",
      "period": 4,
      "write": 4,
      "read": 0,
      "geometry": "f",
      "retention": "OVR (arbitrary head r/w)",
      "coupling": "→ Causal / Random Access",
      "computeCost": "O(1) / step · O(n) tape",
      "plainSummary": "Provides a linear-length mutable workspace (like a stack or Turing-machine tape) where a finite controller moves a head left or right, overwriting symbols based on current state.",
      "equation": "Write:  (q_t, tape_t, head_t) = δ(q_{t-1}, tape[head])\nRead:   y_t = tape[head_t]",
      "placementReason": [
        "P4 (Linear): Tape/stack bounded at O(n) cells (Linear Bounded Automaton / PDA).",
        "W4 (General Nonlinear): State-dependent head movement and symbol overwrite.",
        "R0 (Linear): Reads the symbol directly at the head position."
      ],
      "isotopes": [
        "Turing Machine Tape (1936)",
        "Pushdown Stack (PDA, 1962)",
        "Linear Bounded Automaton"
      ],
      "caveat": "Foundational universal memory model in theoretical computer science; an unbounded tape allows unrestricted Turing computation.",
      "status": "indexed"
    },
    {
      "id": "neural-turing-machine",
      "symbol": "NTM",
      "name": "Neural Turing Machine / DNC",
      "mechanism": "Differentiable Growing Erase-Write Memory",
      "origin": "Graves, Wayne, & Danihelka, 2014 (NTM) · Graves et al., 2016 (Nature, DNC)",
      "period": 4,
      "write": 4,
      "read": 1,
      "geometry": "f",
      "retention": "OVR (soft erase + write)",
      "coupling": "→ Causal / Content",
      "computeCost": "O(n) / step (content addr.)",
      "plainSummary": "Maintains an external memory matrix whose slots can be softly erased and rewritten using learned content-based attention weights, then read back via smooth softmax addressing.",
      "equation": "Write:  M_t = M_{t-1} ⊙ (1 − w_t e_tᵀ) + w_t a_tᵀ\nRead:   y_t = w_t^{(r)⊤} M_t",
      "placementReason": [
        "P4 (Linear): Growing memory with Θ(n) addressable rows (fixed-slot NTM sits at P1·W4·R1).",
        "W4 (General Nonlinear): Erase/write attention weights w_t depend on current memory contents M_{t-1}.",
        "R1 (Normalized / Soft): Smooth content-based softmax addressing read."
      ],
      "isotopes": [
        "NTM (2014)",
        "DNC (2016)",
        "Differentiable Stack / Tape"
      ],
      "caveat": "Unifies soft neural attention (R1) with mutable read-write memory (W4). With a fixed constant slot count M = O(1), it moves up to P1·W4·R1.",
      "status": "indexed"
    },
    {
      "id": "suffix-automaton",
      "symbol": "SAM",
      "name": "Online Suffix Automaton",
      "mechanism": "Exact Substring Automaton (DAWG)",
      "origin": "Blumer et al., 1985 (\"The smallest automaton recognizing the subwords of a text\", TCS) · RWKV-8 ROSA, Oct 2025",
      "period": 4,
      "write": 4,
      "read": 2,
      "geometry": "f",
      "retention": "∞ Graph (≤ 2n−1 states)",
      "coupling": "→ Causal",
      "computeCost": "O(n) amortized · O(1) amort. / tok",
      "plainSummary": "Builds a compact exact-matching graph of every substring seen so far. As each token arrives, it updates suffix links (even splitting existing nodes when needed) so it can instantly look up the longest exact prior match with zero approximation error.",
      "equation": "Write:  SAM_t = extend(SAM_{t-1}, token_t)\n                (clones states & mutates suffix links)\nRead:   y_t = next_token(longest_prev_match(SAM_t))",
      "placementReason": [
        "P4 (Linear): A suffix automaton over length n has strictly ≤ 2n − 1 states and ≤ 3n − 4 edges (O(n)).",
        "W4 (General Nonlinear): Online node cloning and suffix-link mutation depend on existing graph topology (non-affine, sequential).",
        "R2 (Discrete / Lookup): Performs exact discrete symbolic match lookup over past sequences."
      ],
      "isotopes": [
        "Blumer DAWG / SAM (1985)",
        "Ukkonen Suffix Tree",
        "ROSA / ROSA-4bit (RWKV-8, 2025–26)"
      ],
      "caveat": "First indexed primitive in P4·W4! Delivers exact zero-approximation discrete recall in linear amortized time, trading floating-point parallel scan for graph-mutating symbolic memory.",
      "status": "indexed"
    },
    {
      "id": "modern-hopfield",
      "symbol": "Hop",
      "name": "Modern Hopfield (Multi-Step)",
      "mechanism": "Iterative Associative Energy Readout",
      "origin": "Hopfield, 1982 (PNAS) · Ramsauer et al., 2020/ICLR 2021 (\"Hopfield Networks is All You Need\")",
      "period": 4,
      "write": 0,
      "read": 3,
      "geometry": "f",
      "retention": "∞ Append",
      "coupling": "↔ Global · → Causal",
      "computeCost": "O(n · T_iter) read",
      "plainSummary": "Stores all n patterns verbatim and queries them by repeatedly applying softmax updates until the query vector settles into a local energy minimum — performing multi-step iterative recall over memory.",
      "equation": "Write:  S_t = S_{t-1} ∥ x_t\nRead:   ξ^{(k+1)} = S_t · softmax(β S_tᵀ ξ^{(k)})",
      "placementReason": [
        "P4 (Linear): Stores all n raw memory vectors verbatim.",
        "W0 (No Mixing): Appends memories without altering earlier entries.",
        "R3 (Nonlinear / Multi-Step): Iterates T steps of fixed-point energy minimization at read time."
      ],
      "isotopes": [
        "Continuous Hopfield (2020)",
        "Iterative Energy Memory",
        "Dense Associative Memory"
      ],
      "caveat": "For T = 1 single-step update, Modern Hopfield collapses identically to Full Softmax Attention (Sft at P4·W0·R1).",
      "status": "indexed"
    },
    {
      "id": "indexed-store",
      "symbol": "Idx",
      "name": "Static-Layout Multi-Level Index",
      "mechanism": "Append-Only O(n log n)-Bit Lookup Store",
      "origin": "Immutable radix/trie/block prefix index · Pugh, 1990 (Skip Lists, static snapshot)",
      "period": 5,
      "write": 0,
      "read": 2,
      "geometry": "f",
      "retention": "∞ Append + Static Index",
      "coupling": "⑂ Hierarchical",
      "computeCost": "O(n log n) space · O(log n) lookup",
      "plainSummary": "Stores all n tokens alongside a fixed-structure multi-level index (where O(log n)-bit pointers per entry yield O(n log n) total bits) without rebalancing or mutating earlier entries.",
      "equation": "Write:  append x_t to immutable multi-level slots\nRead:   y_t = lookup(index, q_t)",
      "placementReason": [
        "P5 (Quasilinear): O(n) entries × O(log n)-bit pointers/levels = O(n log n) total bits.",
        "W0 (No Mixing): Strictly append-only; never rotates nodes or alters earlier entries.",
        "R2 (Discrete / Lookup): Logarithmic discrete search returning matching entries."
      ],
      "isotopes": [
        "Append-Only Radix / Trie",
        "Sorted Static Block Index",
        "Frozen RAG / HNSW Snapshot"
      ],
      "caveat": "Assumes explicit O(log n)-bit pointers or multi-level links across n entries (Θ(n log n) bits). Implicit/succinct static sorted arrays over a fixed alphabet remove pointer overhead and drop to P4 (O(n) bits). Dynamic rebalancing/rewiring mutates links based on prior state (BST at P5·W4·R2).",
      "status": "indexed"
    },
    {
      "id": "segment-tree",
      "symbol": "MSrt",
      "name": "Merge-Sort / Pointer Segment Tree",
      "mechanism": "Explicit Multi-Level Range Tree (Θ(n log n) Bits)",
      "origin": "Bentley, 1977 (CMU report, Segment Tree) · Chazelle, 1988 (Fractional Cascading / Merge-Sort Tree) · Grossi, Gupta, & Vitter, 2003 (SODA, Wavelet Tree, σ = poly(n))",
      "period": 5,
      "write": 1,
      "read": 0,
      "geometry": "f",
      "retention": "∞ Multi-res Tree",
      "coupling": "⑂ Tree / Dyadic",
      "computeCost": "O(n log n) · O(log n) range query",
      "plainSummary": "Stores a full copy of sequence elements (or O(log n)-bit pointers / wide sums) across all log₂ n levels of a binary tree — requiring genuinely Θ(n log n) bits even for a fixed input alphabet and implicit indexing.",
      "equation": "Write:  store each token in leaf & all ⌈log₂ n⌉ ancestor lists\nRead:   y_{[l,r]} = combine_{node ∈ cover([l,r])} S[node]",
      "placementReason": [
        "P5 (Quasilinear): Θ(log n) levels each storing Θ(n) entries (or explicit O(log n)-bit pointers / path-copying persistent nodes) = Θ(n log n) bits.",
        "W1 (Fixed Rule): Fixed binary tree topology with associative merge.",
        "R0 (Linear): Linear combination / sum over O(log n) canonical cover nodes."
      ],
      "isotopes": [
        "Merge-Sort Tree (Θ(n log n) words)",
        "Pointer-Based / Persistent Segment Tree",
        "Uniform-Width Exact-Sum Segment Tree",
        "Wavelet Tree for σ = poly(n) (O(n log σ) bits)"
      ],
      "caveat": "Ordinary fixed-alphabet Segment Trees and Fenwick Trees with implicit indexing and variable-width nodes take Σ (n/2^d)(d+c) = O(n) bits — they belong in P4 (see Pfx), NOT P5. Wavelet Trees take O(n log σ) bits: P4 for fixed σ, P5 for σ = poly(n).",
      "status": "indexed"
    },
    {
      "id": "dynamic-bst",
      "symbol": "BST",
      "name": "Self-Balancing Tree / Dynamic HNSW",
      "mechanism": "Mutable O(n log n)-Bit Search Structure",
      "origin": "Adelson-Velsky & Landis, 1962 (AVL) · Bayer & McCreight, 1970/1972 (B-Tree) · Malkov & Yashunin, 2016/2018 (HNSW)",
      "period": 5,
      "write": 4,
      "read": 2,
      "geometry": "f",
      "retention": "∞ Dynamic Graph/Tree",
      "coupling": "⑂ Hierarchical / Graph",
      "computeCost": "O(n log n) build · O(log n) lookup",
      "plainSummary": "Maintains a searchable store that actively rebalances rotations or rewires neighbor edges whenever new tokens arrive, guaranteeing fast O(log n) discrete lookup across growing histories.",
      "equation": "Write:  insert_and_rebalance(T_{t-1}, x_t)\nRead:   y_t = exact_or_ANN_search(T_t, q_t)",
      "placementReason": [
        "P5 (Quasilinear): O(n) nodes with O(log n)-bit pointers / multi-layer neighbor lists = Θ(n log n) bits.",
        "W4 (General Nonlinear): Rotations, splits, and dynamic graph rewiring depend on prior topology (non-affine).",
        "R2 (Discrete / Lookup): Logarithmic discrete traversal returning top-k or exact keys."
      ],
      "isotopes": [
        "AVL Tree (1962)",
        "B-Tree / Red-Black Tree",
        "Splay Tree",
        "Dynamic HNSW (2018)"
      ],
      "caveat": "Split out from Idx (P5·W0·R2) during audit because online rebalancing/rewiring mutates internal links based on prior state — making it strictly W4.",
      "status": "indexed"
    },
    {
      "id": "gram-matrix",
      "symbol": "Gram",
      "name": "Pairwise Gram / Kernel Matrix",
      "mechanism": "Explicit O(n²) Pairwise Similarity Table",
      "origin": "Gram, 1883 · Mercer, 1909 · Boser, Guyon, & Vapnik, 1992 (Kernel SVM)",
      "period": 6,
      "write": 0,
      "read": 0,
      "geometry": "f",
      "retention": "∞ Pairwise Table",
      "coupling": "◈ All-Pairs",
      "computeCost": "O(n²) space & build",
      "plainSummary": "Explicitly stores a full n × n table recording the inner product or kernel similarity between every pair of tokens, enabling direct linear readouts over all pairwise relations.",
      "equation": "Write:  K_{i,j} = k(x_i, x_j)   ∀ i, j ≤ t\nRead:   y_t = Σ_j α_j K_{t,j}",
      "placementReason": [
        "P6 (Super-Quasilinear): Stores Θ(n²) explicit pairwise entries (sub-band P6a).",
        "W0 (No Mixing): Entries are appended as new rows/columns without modifying earlier pairs.",
        "R0 (Linear): Direct linear combination of kernel entries."
      ],
      "isotopes": [
        "Gram Matrix (1883)",
        "SVM Dual Kernel Matrix (1992)",
        "Explicit Covariance / Distance Table"
      ],
      "caveat": "Unlike Sft (P4, which recomputes dot products on the fly), a Gram matrix persists all O(n²) pairwise entries in memory.",
      "status": "indexed"
    },
    {
      "id": "pairwise-relation-attn",
      "symbol": "Rel",
      "name": "Persistent Pairwise-Bias Store",
      "mechanism": "Explicit O(n²) Relation Matrix + Softmax",
      "origin": "Shaw, Uszkoreit, & Vaswani, 2018 (Relative Position) · Veličković et al., 2018 (ICLR, GAT)",
      "period": 6,
      "write": 0,
      "read": 1,
      "geometry": "f",
      "retention": "∞ Pairwise Table",
      "coupling": "◈ All-Pairs",
      "computeCost": "O(n²) space & read",
      "plainSummary": "Persists an explicit n × n table of pairwise relation vectors or edge biases without overwriting them, and injects those pairwise values directly into softmax attention.",
      "equation": "Write:  store edge tensor E_{i,j}   ∀ i, j ≤ t\nRead:   y_i = softmax_j(q_i·k_j + b(E_{i,j})) v_j",
      "placementReason": [
        "P6 (Super-Quasilinear): Stores Θ(n²) explicit edge/relation entries (sub-band P6a).",
        "W0 (No Mixing): Appends pairwise relations verbatim without mutating earlier entries.",
        "R1 (Normalized / Soft): Smooth softmax attention biased by the stored edge table."
      ],
      "isotopes": [
        "Complete-Graph GAT (2018)",
        "Explicit Edge-Biased Attention",
        "Stored Distance-Matrix Attention"
      ],
      "caveat": "Unlike Evo (P6·W4·R1), the pairwise table E is stored without nonlinear triangular updates.",
      "status": "indexed"
    },
    {
      "id": "quantum-statevector",
      "symbol": "Qub",
      "name": "n-Qubit Statevector",
      "mechanism": "Exact Exponential Unitary Simulation",
      "origin": "Feynman, 1982 · Deutsch, 1985 (Proc. R. Soc. Lond. A, Quantum Circuit Model)",
      "period": 6,
      "write": 3,
      "read": 1,
      "geometry": "d",
      "retention": "U (norm-preserving)",
      "coupling": "◈ Entangled / Global",
      "computeCost": "O(2^n) classical space & step",
      "plainSummary": "Tracks an exact classical simulation of n entangled qubits — requiring 2^n complex amplitudes — evolves them with non-commuting unitary gates, and outputs measurement probabilities via Born's rule.",
      "equation": "Write:  |ψ_t⟩ = U_t |ψ_{t-1}⟩   ∈ ℂ^{2^n}\nRead:   p(b) = |⟨b | ψ_t⟩|²",
      "placementReason": [
        "P6 (Super-Quasilinear): Sub-band P6c — Θ(2^n) exponential state space.",
        "W3 (Non-Commutative): Unitary gate evolution is linear yet non-abelian (exact norm preservation).",
        "R1 (Normalized / Soft): Born-rule probability normalization summing to 1."
      ],
      "isotopes": [
        "Exact Schrödinger Statevector (1985)",
        "Tensor-Network Limit (full bond dim)"
      ],
      "caveat": "Exponential counterpart to QFA (P1·W3·R1) when state dimension doubles with each input token/qubit. Real quantum hardware stores n physical qubits, while classical state grows as 2^n.",
      "status": "indexed"
    },
    {
      "id": "evoformer-pair",
      "symbol": "Evo",
      "name": "Pairformer / Triangle State",
      "mechanism": "Mutable O(n²) Pairwise Edge Representation",
      "origin": "Jumper et al., 2021 (Nature, AlphaFold 2 Evoformer) · Abramson et al., 2024 (Nature, AlphaFold 3 Pairformer)",
      "period": 6,
      "write": 4,
      "read": 1,
      "geometry": "f",
      "retention": "OVR (iterative pair update)",
      "coupling": "◈ Graph / All-Pairs",
      "computeCost": "O(n³) triangle update · O(n²) state",
      "plainSummary": "Maintains a living n × n grid describing every pair of tokens (such as amino-acid residues) and repeatedly refines each cell using nonlinear triangular updates through third tokens — powering 3D structure prediction.",
      "equation": "Write:  Z_{ij} ← Z_{ij} + TriUpdate_k(Z_{ik}, Z_{kj})\nRead:   y_i = softmax_j(q_i·k_j + b(Z_{ij})) v_j",
      "placementReason": [
        "P6 (Super-Quasilinear): Persistent Θ(n²) pair/edge tensor Z (sub-band P6a).",
        "W4 (General Nonlinear): Nonlinear triangular multiplicative & gated updates mutate Z in place.",
        "R1 (Normalized / Soft): Feeds learned pair biases into softmax attention."
      ],
      "isotopes": [
        "AlphaFold 2 Evoformer (2021)",
        "AlphaFold 3 Pairformer (2024)",
        "Full Graph Edge-State Nets"
      ],
      "caveat": "Canonical example of true P6 stateful computing — essential for geometry, proteins, and molecules where relationships between pairs are the primary object.",
      "status": "indexed"
    },
    {
      "id": "floyd-warshall",
      "symbol": "FW",
      "name": "Floyd–Warshall Dynamic APSP",
      "mechanism": "Mutable O(n²) Shortest-Path Matrix",
      "origin": "Floyd, 1962 (CACM, Alg. 97) · Warshall, 1962 (JACM, Transitive Closure)",
      "period": 6,
      "write": 4,
      "read": 2,
      "geometry": "f",
      "retention": "OVR (min-plus relax)",
      "coupling": "◈ All-Pairs",
      "computeCost": "O(n³) build · O(1) pair query",
      "plainSummary": "Maintains a full n × n distance matrix over all pairs of nodes, updating every entry by checking whether going through each newly added node offers a shorter path — yielding O(1) exact shortest-path lookup.",
      "equation": "Write:  D_{ij} ← min(D_{ij}, D_{ik} + D_{kj})\nRead:   y_{(i,j)} = D_{ij}",
      "placementReason": [
        "P6 (Super-Quasilinear): Mutable Θ(n²) pairwise distance matrix (sub-band P6a).",
        "W4 (General Nonlinear): Tropical min-plus relaxation depends on existing matrix entries.",
        "R2 (Discrete / Lookup): Direct exact lookup of shortest path or reachability between (i, j)."
      ],
      "isotopes": [
        "Floyd–Warshall APSP (1962)",
        "Warshall Transitive Closure (1962)"
      ],
      "caveat": "The classic computer-science twin of Evo (P6·W4·R1): both apply O(n³) triangular updates over a mutable O(n²) matrix, with discrete min-plus (R2) vs. learned soft attention (R1).",
      "status": "indexed"
    }
  ],
  "molecules": [
    {
      "id": "cnn-classic",
      "name": "Convolutional Network (CNN)",
      "origin": "LeCun et al., 1989 · WaveNet: van den Oord et al., 2016",
      "formula": "FIR(↔/→) + σ(P0) + Pool + Norm/Res",
      "coreElementIds": [
        "fir-filter"
      ],
      "summary": "Stacks Finite Impulse Response (FIR) kernels with stateless pointwise nonlinearities (P0) and spatial/temporal pooling. Dilated CNNs (WaveNet) keep P1·W0·R0 per layer while growing effective receptive field through depth."
    },
    {
      "id": "og-transformer-2017",
      "name": "OG Transformer",
      "origin": "Vaswani et al., 2017 · \"Attention Is All You Need\"",
      "formula": "Sft(↔) + Sft(→) + Sft(⤢) + MLP(ReLU, P0) + SinPE + Post-LN/Res",
      "coreElementIds": [
        "full-softmax-attn",
        "pointwise-mlp"
      ],
      "summary": "Full encoder-decoder architecture. Pairs Full Softmax Attention (Sft at P4·W0·R1) as bidirectional, causal, and cross-attention with stateless ReLU FFNs (MLP at P0·W0·R3), sinusoidal positional encodings, residuals, and Post-LayerNorm."
    },
    {
      "id": "llama-1-2023",
      "name": "LLaMA 1",
      "origin": "Touvron et al., Feb 2023 · \"LLaMA: Open and Efficient Foundation Language Models\"",
      "formula": "Sft(→, MHA, RoPE) + MLP(SwiGLU, P0) + Pre-RMSNorm/Res",
      "coreElementIds": [
        "full-softmax-attn",
        "pointwise-mlp"
      ],
      "summary": "Decoder-only causal Transformer with untied embeddings (32k SentencePiece BPE), no bias terms, Pre-RMSNorm, RoPE, MHA (prior to GQA in LLaMA 2 70B / LLaMA 3), and SwiGLU FFNs. Introduces zero new stateful elements relative to 2017."
    },
    {
      "id": "codestral-mamba-2024",
      "name": "Codestral Mamba",
      "origin": "Mistral AI, Jul 2024 (7B, 256k context)",
      "formula": "FIR(P1·W0·R0) ∘ gLin(Mamba-2 SSD, P1·W2·R0) + MLP(SwiGLU, P0)",
      "coreElementIds": [
        "gated-linear-ltv",
        "fir-filter",
        "pointwise-mlp"
      ],
      "summary": "Pure attention-free 7B code model built on Mamba-2 (State-Space Duality). Zero KV cache, constant O(1) state across 256k tokens, pairing short causal convolutions (FIR) with scalar-gated selective matrix scans (gLin)."
    },
    {
      "id": "qwen35-hybrid",
      "name": "Qwen3-Next / Qwen 3.5",
      "origin": "Alibaba Qwen, 2025–2026 (e.g., Qwen3.5-397B-A17B)",
      "formula": "3× [FIR(P1) ∘ Dlt(GDN, P1·W3·R0)] + 1× Sft(GQA, gate) + MLP(MoE, P0)",
      "coreElementIds": [
        "delta-rule-fwp",
        "fir-filter",
        "full-softmax-attn",
        "pointwise-mlp"
      ],
      "summary": "3:1 hybrid interleaving 3 Gated DeltaNet layers (non-abelian affine error-correcting O(1) matrix state with short causal conv) with 1 gated global GQA attention layer, paired with ultra-sparse MoE FFNs."
    },
    {
      "id": "qwen4-2026",
      "name": "Qwen 4",
      "origin": "Alibaba Qwen, Nov–Dec 2026 (Qwen4-Max · Qwen4-35B-A3B)",
      "formula": "3× [FIR ∘ Dlt(GDN)] + 1× TopK(QSA) + Ngr(table) + MLP(MoE, P0) ⊢ CoT",
      "coreElementIds": [
        "delta-rule-fwp",
        "topk-sparse-retrieval",
        "ngram-lookup",
        "fir-filter",
        "pointwise-mlp"
      ],
      "summary": "Replaces dense global Sft with Qwen Sparse Attention (TopK, micro-blocks of 4), retains the 3:1 Gated DeltaNet hybrid (Dlt + FIR), adds a static bigram/trigram N-gram embedding table (Ngr; ~20B in 35B-A3B, 328B in Max), and runs ultra-sparse MoE FFNs over a 1M context window."
    },
    {
      "id": "mistral-5-2026",
      "name": "Mistral 5 (NemoChonks)",
      "origin": "Mistral AI × NVIDIA, Dec 2026 (Nano 95B/7B · Flash 422B/24B)",
      "formula": "4× Dlt(DeltaProduct, r=3) + 1× TopK(Sparse MQA) + MLP(MoE, P0)",
      "coreElementIds": [
        "delta-rule-fwp",
        "topk-sparse-retrieval",
        "pointwise-mlp"
      ],
      "summary": "4:1 hybrid (Nano: 32 Gated DeltaProduct blocks + 8 Sparse MQA blocks, 1M context). Applies 3 sequential rank-1 Householder-like delta updates per token inside Dlt, paired with single-KV-head DSA-inspired TopK retrieval (up to 2,048 tokens) and sparse MoE FFNs."
    },
    {
      "id": "rwkv-8-heron",
      "name": "RWKV-8 \"Heron\"",
      "origin": "RWKV Foundation, 2025–2026 (with DeepEmbed + ROSA)",
      "formula": "[FIR ∘ Dlt(WKV7)] ‖ SAM(ROSA, P4·W4·R2) + Emb(DeepEmbed) + MLP(ReLU²)",
      "coreElementIds": [
        "delta-rule-fwp",
        "suffix-automaton",
        "static-lookup",
        "fir-filter",
        "pointwise-mlp"
      ],
      "summary": "Neurosymbolic evolution of the RWKV lineage: pairs the generalized non-abelian delta recurrence (Dlt / WKV7) and 2-tap token-shift (FIR) with mmap-able static unigram FFN tables (Emb / DeepEmbed) and an exact linear-time Online Suffix Automaton (SAM / ROSA)."
    },
    {
      "id": "qhn-v031",
      "name": "QHN v0.3.1",
      "origin": "arailiousss, Dec 2026 · Quaternion Householder Network",
      "formula": "[FIR(Q, k=4) ∘ (3× Dlt(1D Q-Cayley) + 1× Dlt(2D Householder))] + MLP(0D Q-GLU) + Ngr(Static) ‖ LRU(H100)",
      "coreElementIds": [
        "delta-rule-fwp",
        "fir-filter",
        "pointwise-mlp",
        "ngram-lookup",
        "lru-assoc-cache"
      ],
      "summary": "Strictly O(1)-state, zero-exp(), zero-attention architecture (T1: 3.09B E1B, 8.94 MiB GPU + 4.25 MiB/lane CPU). Uses reversible FP32 SO(4) mHC depth wiring and an untied Born-Cayley k=4 output head; every stateful component remains strictly at P0 or P1."
    }
  ]
};
