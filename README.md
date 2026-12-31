# Token-State & Compute Atlas (`v0.9.0` — DeepSeek R1–V4.1, Mamba 1–3 & GDN)

One unified schema, two linked coordinate systems, and three separated levels of abstraction — **`10 / 124` primitives**, **`19` algorithms**, **`9` molecules**. Covers:
- *Attention Is All You Need* (Vaswani et al., 2017, `arXiv:1706.03762`)
- **MQA** (Shazeer, 2019, `arXiv:1911.02150`), **GQA** (Ainslie et al., EMNLP 2023, `arXiv:2305.13245`), **MLA** (`DeepSeek-V2`, `arXiv:2405.04434`) — isotopes of **`Sda` (`P4 · W0 · R1`)**
- **DeepSeek-V3 / R1** (`arXiv:2412.19437`, `arXiv:2501.12948`) — aux-loss-free DeepSeekMoE, MTP, FP8, DualPipe, GRPO (zero new inference sequence-state cells)
- **DeepSeek-V3.2** (`arXiv:2512.02556`) — opens **`Dsa` (`P4 · W0 · R2`)** (Lightning Indexer Top-K sparse attention)
- **mHC** (`arXiv:2512.24880`), **Engram** (`arXiv:2601.07372`), **DeepSeek-V4** (`arXiv:2606.19348`, CSA/HCA + mHC + Muon), and **DeepSeek-V4.1-Flash** (`arXiv:2609.19969`, CED + CSA2 FP4 `890 B/tok` + SWA Bounded Replay + Single-Pass mHC + `196B` Engram) — opens **`Eng` (`P1 · W0 · R2`)**
- **Mamba-1** (`arXiv:2312.00752`), **Mamba-2 / SSD** (`arXiv:2405.21060`), **Mamba-3** (`arXiv:2603.15569`) — **`S6` (`P1 · W2 · R0`)** & **`Conv` (`P1 · W0 · R0`)**
- **Gated DeltaNet** (`arXiv:2412.06464`) & **Gated DeltaProduct** isotope (`arXiv:2502.10297`) — **`Gdn` (`P1 · W3 · R0`)**

The previous 53-entry `v0.2.0` catalog remains preserved in Git at tag `v0.2.0-archive`.

$$M \mapsto \underbrace{(P, W, R)}_{\text{State Atlas (categorical)}} \;\oplus\; \underbrace{(A, B, D)}_{\text{Compute Atlas (quantitative)}}$$

---

## Two Linked Views

1. **State Atlas (`P × W × R`) — Categorical**
   Classifies *what a mechanism does*:
   - **Rows (`P0–P6`):** Pairwise-disjoint set differences $P_i = C_i \setminus C_{i-1}$ of the nested cumulative filtration $C_0 = \{0\} \subsetneq O(1) \subsetneq O(\operatorname{polylog} n) \subsetneq o(n) \subsetneq O(n) \subsetneq O(n \operatorname{polylog} n) \subsetneq \mathbb{N}^{\mathbb{N}}$, with `P6` named **`Super-Quasilinear`** (covers $n^{1.5}$, $n^2$, $n^k$, $2^n$, …).
   - **Columns (`W0–W4`):** Write/update algebra (`No Mixing`, `Fixed Rule`, `Input-Gated`, `Non-Commutative`, `General Nonlinear`). Non-commutativity (`W3`) is necessary, not sufficient, for non-solvable group tracking.
   - **Sub-slots (`R0–R3`):** Read rule (`Linear`, `Normalized / Soft`, `Discrete / Lookup`, `Nonlinear / Multi-Step`).
   - In **`P0`**, `W1–W2` are **`≡W0`** (collapsed by minimal precedence, `8` slots) and `W3–W4` are **`∅`** (strictly impossible on a 1-element state space, `8` slots).

2. **Compute Atlas (`A × B × D`) — Quantitative**
   Characterizes *what an algorithm costs* on continuous log-log scales (never artificially discretized into a 6D table):
   - **`A` — Arithmetic Work:** FLOPs / ops across sequence length $n$ and width $d$.
   - **`B` — Data Movement:** Bytes moved across the memory hierarchy (separating e.g. naive softmax attention from tiled FlashAttention).
   - **`D` — Dependency Depth:** Critical-path sequential steps (`O(1)`, `O(log n)` scan/tree, `O(n)` sequential).

Selecting an element or coordinate in **either** view opens the **same unified 3-level inspector**.

---

## Three Levels of Information & Chemistry Analogy

| Level | Chemistry Analogy | Contents |
| :--- | :--- | :--- |
| **1. Primitive** | **Element** (+ **Isotope**) | Governing equation, intrinsic `(P, W, R)` classification, structural variants (`MHA`/`GQA`/`MLA`) |
| **2. Algorithm** | **Allotrope** | Algorithmic realization with `(A, B, D)` work, traffic, and depth (e.g., naive vs. FlashAttention; sequential vs. chunkwise WY) |
| **3. Realization** | **Measured Properties** | Hardware target (RTX 5090, H100, Sapphire, CPU), precision, measured throughput, latency, energy |
| *Composition* | **Molecule** | Composition of primitives into a full architecture (Transformers, Mamba, QHN, hybrids) |

---

## Honest Limits

- **Coordinate completeness $\ne$ `124` irreducible primitives:** Total partition guarantees every finite-precision mechanism lands in a unique slot — not that every valid slot is distinct, irreducible, or non-redundant.
- **Undecidability & representation gauge:** Minimal `(P, W, R)` is undecidable in general (Rice's theorem); fixed vs. unbounded bit precision and Koopman lifting can change apparent class.
- **Algorithms $\ne$ new elements:** Faster execution strategies are allotropes of the same primitive, and empirical hardware measurements live in Realizations.

## Keyboard Shortcuts

- `V` — Switch between **State (`P×W×R`)** and **Compute (`A×B×D`)** views
- `Arrow keys` — Navigate State grid
- `1`–`4` — Highlight `R0`–`R3`
- `M` — Toggle Plain / Math emphasis
- `B` — Toggle structural boundaries
- `T` — Toggle Light / Dark theme
- `?` — Open Orientation Guide
- `Esc` — Reset selection / close modal
