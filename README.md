# Token-State & Compute Atlas (`v0.23.0` — 90 Molecules, 20 Primitives, 33 Algorithms, 4 Level 3 Realizations)

One unified schema, two linked coordinate systems, and three separated levels of abstraction — **`20 / 124` primitives**, **`33` algorithms**, **`4` measured hardware realizations**, **`90` molecules** covering **every Write Algebra column (`W0–W4`)** and opening **`P2` (Logarithmic memory)**!
- **Attention & Level 2/3 FlashAttention:** *Transformer* (`arXiv:1706.03762`), **MQA** (`1911.02150`), **GQA** (`2305.13245`), **MLA** (`2405.04434`), **FlashAttention 1–4** (`2205.14135`, `2307.08691`, `2407.08608`, `2603.05451` — Level 2 allotropes + A100/H100/B200 Level 3 realizations!), **Flash-Decoding** (2023), **Ring Attention** (`2310.01889`), **Gated Attention** (`2505.06708`), **SWA** (`2004.05150`), **DSA/CSA2/MSA2** (`2512.02556`, `2606.19348`, `2609.19969`, `2612.11484`)
- **Mamba 1–3:** `arXiv:2312.00752`, `2405.21060`, `2603.15569` (`S6`, `P1·W2·R0` & `Conv`, `P1·W0·R0`)
- **Delta / Householder:** **Gated DeltaNet** (`2412.06464`), **DeltaProduct** (`2502.10297`), **Kimi Linear / KDA** (`2510.26692`), **RWKV-7 Goose** (`2503.14456`) — all in **`Gdn` (`P1·W3·R0`)**!
- **RWKV 4–8:** **RWKV-4** (`2305.13048`), **RWKV-5** (`2404.05892`), **RWKV-6**, **RWKV-7**, **RWKV-8 ROSA** (`2602.02499`)
- **FLA (`flash-linear-attention`):** **Linear Attention** (`2006.16236`), **GLA** (`2312.06635`), **BASED** (`2402.18668`), **HGRN2** (`2404.07904`), **DeltaNet** (`2406.06484`), **GSA** (`2409.07146`), **NSA** (`2502.11089`), **MoBA** (`2502.13189`), **FoX** (`2503.02130`, `P4·W2·R1`), **PaTH** (`2505.16381`, `P4·W3·R1`), **Log-Linear Attention** (`2506.04761`, **`P2·W2·R0`**), **Comba** (`2506.02475`), **MesaNet** (`2506.05233`)
- **TTT & Titans:** **TTT** (`2407.04620`, `TTT-Linear` → `Gdn` `P1·W3·R0`, `TTT-MLP` → `P1·W4·R3`), **TTT-Video** (`2504.05298`), **LaCT** (`2505.23884`), **TTT-E2E** (`2512.23675`), **Titans** (`2501.00663`, MAC/MAG/MAL), **MIRAS** (`2504.13173`), **ATLAS** (`2505.23735`), **Nested Learning / Hope** (`2512.24695`)
- **LSTM / GRU / xLSTM:** **LSTM** (`1997`, `doi:10.1162/neco.1997.9.8.1735` + forget gate `2000`, `Lstm` `P1·W4·R3`), **GRU** (`1406.1078`, `Gru` `P1·W4·R0`), **xLSTM** (`2405.04517`, `mLstm` `P1·W2·R1` + `sLSTM` isotope), **minLSTM/minGRU** (`2410.01201` → collapses to `S6` `P1·W2·R0`), **xLSTM 7B** (`2503.13427`)
- **Model Families:** **DeepSeek V2–V4.1**, **Qwen 1–4**, **Llama 1–4**, **Meta Muse**, **Gemma 1–4**, **Kimi**, **GLM**, **Nemotron**, **Mistral AI**, **Microsoft**, **MiniMax**, **AI21 Jamba**, **Zyphra Zamba**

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
