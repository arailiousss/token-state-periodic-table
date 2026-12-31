# Token-State & Compute Atlas (`v0.17.0` — 54 Molecules, 14 Primitives, W0–W4 Live)

One unified schema, two linked coordinate systems, and three separated levels of abstraction — **`14 / 124` primitives**, **`23` algorithms**, **`54` molecules** covering **every Write Algebra column (`W0–W4`)**!
- **Attention:** *Transformer* (`arXiv:1706.03762`), **MQA** (`1911.02150`), **GQA** (`2305.13245`), **MLA** (`2405.04434`), **Gated Attention** (`2505.06708`), **SWA** (`2004.05150`), **DSA/CSA2/QSA** (`2512.02556`, `2606.19348`, `2609.19969`, Qwen4, GLM-5)
- **Mamba 1–3:** `arXiv:2312.00752`, `2405.21060`, `2603.15569` (`S6`, `P1·W2·R0` & `Conv`, `P1·W0·R0`)
- **Delta / Householder:** **Gated DeltaNet** (`2412.06464`), **DeltaProduct** (`2502.10297`), **Kimi Linear / KDA** (`2510.26692`), **RWKV-7 Goose** (`2503.14456`) — all in **`Gdn` (`P1·W3·R0`)**!
- **RWKV 4–8:** **RWKV-4** (`2305.13048`), **RWKV-5** (`2404.05892`), **RWKV-6**, **RWKV-7**, **RWKV-8 ROSA** (`2602.02499`)
- **Model Families:** **DeepSeek V2–V4.1**, **Qwen 1–4**, **Llama 1–4**, **Meta Muse**, **Gemma 1–4**, **Kimi**, **GLM**, **Nemotron**, **Mistral AI** (`7B` `2310.06825`, `Mixtral` `2401.04088`, `Codestral Mamba`, `Magistral`, `Mistral 3`), **Microsoft** (`DeBERTa` `2006.03654`, `RetNet` `2307.08621`, `LongNet` `2307.02486`, `Phi-1/1.5` `2306.11644`/`2309.05463` + `Phi-2`, `BitNet/b1.58/2B4T` `2310.11453`/`2402.17764`/`2504.12285`, `Phi-3/3.5-MoE` `2404.14219`, `YOCO` `2405.05254`, `Samba` `2406.07522`, `Diff Transformer` `2410.05258`, `Phi-4/Mini/Reasoning/Vision` `2412.08905`/`2503.01743`/`2504.21233`/`2504.21318`/`2603.03975`, `MAI-Thinking-1`)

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
