# Token-State & Compute Atlas (`v0.8.0` — Attention, GDN & Mamba Trilogy)

One unified schema, two linked coordinate systems, and three separated levels of abstraction — **`8 / 124` primitives**, **`16` algorithms**, **`5` molecules** (`Transformer (2017)`, `DeepSeek-V2 (2024)`, `Mamba-1 (2023)`, `Mamba-2 (2024)`, `Mamba-3 (2026)`). Covers:
- *Attention Is All You Need* (Vaswani et al., 2017, `arXiv:1706.03762`)
- **MQA** (Shazeer, 2019, `arXiv:1911.02150`), **GQA** (Ainslie et al., EMNLP 2023, `arXiv:2305.13245`), and **MLA** (DeepSeek-V2, 2024, `arXiv:2405.04434`) — all isotopes of **`Sda` (`P4 · W0 · R1`)** separating along Data Movement (`B`).
- **Mamba-1** (Gu & Dao, 2023/COLM 2024, `arXiv:2312.00752`), **Mamba-2 / SSD** (Dao & Gu, ICML 2024, `arXiv:2405.21060`), and **Mamba-3** (Lahoti et al., 2026, `arXiv:2603.15569`) — opening **`S6` (`P1 · W2 · R0`)** (real diagonal → scalar·I → commutative complex $SO(2)$ RoPE + trapezoidal + MIMO) and **`Conv` (`P1 · W0 · R0`, `d_conv = 4`)**.
- **Gated DeltaNet** (Yang, Kautz & Hatamizadeh, ICLR 2025, `arXiv:2412.06464`) with **Gated DeltaProduct** (Siems et al., NeurIPS 2025, `arXiv:2502.10297`) as its rank-$n_h$ isotope inside **`P1 · W3 · R0`**.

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
