# Token-State & Compute Atlas (`v0.29.0`)

One unified schema, two linked coordinate systems, and three separated levels of abstraction — **`23 / 124` canonical primitives**, **`40` plotted algorithms**, **`4` measured hardware realizations**, and **`125` molecules** spanning **ALL 7 Memory Growth rows (`P0–P6`)** and **ALL 5 Write Algebra columns (`W0–W4`)**!

The earlier 53-entry `v0.2.0` catalog remains preserved in Git at tag `v0.2.0-archive`.

$$M \mapsto \underbrace{(P, W, R)}_{\text{State Atlas (categorical)}} \;\oplus\; \underbrace{(A, B, D)}_{\text{Compute Atlas (quantitative)}}$$

---

## Current Occupancy (`23 / 124` Canonical Primitives)

| Symbol | Coordinate | Canonical Primitive | Primary Origin(s) | Algs | L3 Realizations |
| :--- | :---: | :--- | :--- | :---: | :---: |
| **`Lin`** | `P0·W0·R0` | Residual & Linear Projection | Vaswani et al. (2017), `arXiv:1706.03762` | 1 | 0 |
| **`Ln`** | `P0·W0·R1` | Layer Normalization | Ba et al. (2016) / Vaswani et al. (2017), `arXiv:1706.03762` | 1 | 0 |
| **`Emb`** | `P0·W0·R2` | Token Embedding Lookup | Vaswani et al. (2017), `arXiv:1706.03762` | 1 | 0 |
| **`Ffn`** | `P0·W0·R3` | Position-wise ReLU FFN | Vaswani et al. (2017), `arXiv:1706.03762` | 1 | 0 |
| **`Conv`** | `P1·W0·R0` | Causal Depthwise Conv1d | Gu & Dao (2023), `arXiv:2312.00752` | 1 | 0 |
| **`Swa`** | `P1·W0·R1` | Sliding Window Attention | Beltagy et al. (2020), `arXiv:2004.05150` | 1 | 0 |
| **`Eng`** | `P1·W0·R2` | Engram N-gram Lookup | DeepSeek (2026), `arXiv:2601.07372` | 1 | 0 |
| **`Wkv5`** | `P1·W1·R0` | LTI Linear SSM / Retention (S4 / RetNet / WKV5) | **HiPPO** (2020) → **S4/S4D/S5** (2021–22) → **Hyena** (2023) → **RetNet** (Jul 2023) → RWKV-5 (2024) | 3 | 0 |
| **`Wkv4`** | `P1·W1·R1` | LTI Normalized Memory (LinAttn / RWKV-4) | **Linear Attn** (2020, `2006.16236`, prior) · RWKV-4 (2023, `2305.13048`) | 1 | 0 |
| **`S6`** | `P1·W2·R0` | Selective State Space / GLA | Mamba 1–3 (`2312.00752`, `2405.21060`, `2603.15569`) · GLA (`2312.06635`) | 3 | 0 |
| **`mLstm`** | `P1·W2·R1` | mLSTM (Matrix LSTM) / GSA | Beck et al. (2024), `2405.04517` · GSA (`2409.07146`) | 1 | 0 |
| **`Gdn`** | `P1·W3·R0` | Gated DeltaNet | DeltaNet (`2102.11174`, `2406.06484`) · GDN (`2412.06464`) · GDP (`2502.10297`) | 3 | 0 |
| **`Gru`** | `P1·W4·R0` | Gated Recurrent Unit | Cho et al. (2014), `arXiv:1406.1078` | 1 | 0 |
| **`Lstm`** | `P1·W4·R3` | Nonlinear State Cell (LSTM / MLP-TTT) | Hochreiter & Schmidhuber (1997) · Gers et al. (2000) · TTT-MLP / Titans | 1 | 0 |
| **`LogLa`** | `P2·W2·R0` | Log-Linear Attention | Guo et al. (2025), `arXiv:2506.04761` | 1 | 0 |
| **`Ams`** | **`P3·W4·R3`** | **AMS $F_k$ Frequency-Moment Sketch** | **Alon, Matias & Szegedy** (*JCSS* 1999, `10.1006/jcss.1997.1545`, Gödel Prize 2005) | 1 | 0 |
| **`Sda`** | `P4·W0·R1` | Scaled Dot-Product Attention | Vaswani et al. (2017), `1706.03762` · MQA/GQA/MLA · **FlashAttn 1–4** · **dLLM** | 10 | **4** |
| **`Dsa`** | `P4·W0·R2` | Dynamic Sparse Attention | DeepSeek-V3.2 (`2512.02556`) · NSA/MoBA · MiniMax-M4 MSA2 (`2612.11484`) | 2 | 0 |
| **`Fox`** | `P4·W2·R1` | Forgetting Transformer (FoX) | Lin et al. (2025), `arXiv:2503.02130` | 1 | 0 |
| **`PaTH`** | `P4·W3·R1` | PaTH Attention | Yang et al. (2025), `arXiv:2505.16381` | 1 | 0 |
| **`Rosa`** | `P4·W4·R2` | ROSA Suffix Automaton | Peng (2026), `arXiv:2602.02499` | 1 | 0 |
| **`Hnsw`** | **`P5·W4·R2`** | **HNSW-Indexed kNN Memory** | **Malkov & Yashunin** (2016, `1603.09320`) · **Memorizing Transformers** (`2203.08913`) | 1 | 0 |
| **`Tri`** | **`P6·W4·R3`** | **Triangle Pair Update (Evoformer / Pairformer)** | **AlphaFold 2** (*Nature* 2021, `10.1038/s41586-021-03819-2`) · **AlphaFold 3** (`10.1038/s41586-024-07487-w`) | 2 | 0 |

### Families Indexed (`125` Molecules)
- **Foundations & Attention:** Transformer (`1706.03762`), MQA (`1911.02150`), GQA (`2305.13245`), MLA (`2405.04434`), FlashAttention 1–4 (`2205.14135`, `2307.08691`, `2407.08608`, `2603.05451`), Flash-Decoding (2023), Ring Attention (`2310.01889`)
- **Diffusion LLMs:** D3PM (`2107.03006`), Diffusion-LM (`2205.14217`) / DiffuSeq (`2210.08933`), Plaid 1B (`2305.18619`), SEDD (`2310.16834`), MDLM (`2406.07524`), LLaDA 8B (`2502.09992`), BD3-LMs (`2503.09573`), Fast-dLLM (`2505.22618`) / dKV-Cache (`2505.15781`), Mercury (`2506.17298`) / Seed Diffusion (`2508.02193`), Dream 7B (`2508.15487`), LLaDA 2.0 100B (`2512.15745`), Gemini Diffusion (public release)
- **RNNs, SSMs & Linear Attention:** **HiPPO (`2008.07669`), S4 (`2111.00396`), S4D (`2206.11893`), S5 (`2208.04933`), Hyena (`2302.10866`)**, LSTM (1997/2000), GRU (`1406.1078`), xLSTM (`2405.04517`, `2503.13427`), minLSTM/minGRU (`2410.01201`), Mamba 1–3, RWKV 4–8, FLA (`Linear Attention`, `GLA`, `BASED`, `HGRN2`, `DeltaNet`, `GSA`, `NSA`, `MoBA`, `FoX`, `PaTH`, `Log-Linear Attention`, `Comba`, `MesaNet`)
- **Test-Time Learners:** TTT (`2407.04620`, `2504.05298`, `2505.23884`, `2512.23675`), Titans (`2501.00663`), MIRAS (`2504.13173`), ATLAS (`2505.23735`), Nested Learning / Hope (`2512.24695`)
- **Sublinear / Quasilinear / Pair-State (`P3`, `P5`, `P6`):** **AMS $F_k$ Sketch** (`10.1006/jcss.1997.1545`), **HNSW** (`1603.09320`), **Memorizing Transformers** (`2203.08913`), **AlphaFold 2 Evoformer** (`10.1038/s41586-021-03819-2`), **AlphaFold 3 Pairformer** (`10.1038/s41586-024-07487-w`)
- **Frontier Lab Lineages:** DeepSeek V2–V4.1, Qwen 1–4, Llama 1–4, Meta Muse, Gemma 1–4, Kimi, GLM, Nemotron, Mistral AI, Microsoft, MiniMax, AI21 Jamba, Zyphra Zamba, **IBM Granite (3.x / 4.0 Mamba-2)**, **AllenAI (OLMo 1–3, OLMoE, Molmo)**, **Tencent Hunyuan (Large / TurboS Mamba-2)**, **Cohere (Aya Expanse, Command A)**, **xAI (Grok-1)**, **StepFun (Step-3 MFA, Step 3.5 Flash)**, **Baidu (ERNIE 4.5)**

---

## Two Linked Views

1. **State Atlas (`P × W × R`) — Categorical:**
   - **Rows (`P0–P6`):** Pairwise-disjoint set differences $P_i = C_i \setminus C_{i-1}$ of the nested cumulative filtration $C_0 = \{0\} \subsetneq O(1) \subsetneq O(\operatorname{polylog} n) \subsetneq o(n) \subsetneq O(n) \subsetneq O(n \operatorname{polylog} n) \subsetneq \mathbb{N}^{\mathbb{N}}$. `P6` is named **Super-Quasilinear** (covers $n^{1.5}$, $n^2$, $n^k$, $2^n$, …).
   - **Columns (`W0–W4`):** Write algebra (`No Mixing`, `Fixed Rule`, `Input-Gated`, `Non-Commutative`, `General Nonlinear`). Non-commutativity (`W3`) is necessary, not sufficient, for non-solvable group tracking.
   - **Sub-slots (`R0–R3`):** Read rule (`Linear`, `Normalized / Soft`, `Discrete / Lookup`, `Nonlinear / Multi-Step`).
   - In **`P0`**, `W1–W2` collapse to **`≡W0`** (`8` slots) and `W3–W4` are **`∅`** (`8` slots), leaving `124` valid slots (`140` total).

2. **Compute Atlas (`A × B × D`) — Quantitative:**
   - Continuous log-log plots of **`A`** (Arithmetic Work), **`B`** (Data Movement), and **`D`** (Dependency Depth) with Pareto frontier, allotrope links, slope-aligned roofline diagonals, interactive hover tooltips, automatic collision-free label placement with leader hairlines, and synced Read/Molecule filtering.

Selecting a primitive or molecule in **either** view opens the **same unified 3-level inspector**.

---

## Three Levels of Information & Chemistry Analogy

| Level | Chemistry Analogy | Contents |
| :--- | :--- | :--- |
| **1. Primitive** | **Element** (+ **Isotope**) | Governing equation, intrinsic `(P, W, R)` classification, structural variants (`MHA`/`GQA`/`MLA`) |
| **2. Algorithm** | **Allotrope** | Execution strategy with `(A, B, D)` cost terms (e.g., naive vs. FlashAttention; sequential vs. chunkwise WY) |
| **3. Realization** | **Measured Properties** | Hardware target, precision, measured throughput/latency/energy (currently 4 live entries: A100 FA-2, H100 FA-3 BF16/FP8, B200 FA-4) |
| *Composition* | **Molecule** | Composition of primitives into a full model or architecture family |

---

## Honest Limits

- **Coordinate completeness $\ne$ `124` irreducible primitives:** Total partition guarantees every finite-precision mechanism lands in a unique slot — not that every valid slot is distinct, irreducible, or non-redundant.
- **Asymptotic-in-$n$ grouping:** Slots classify scaling in sequence length $n$; width-$d$ capacity differences (e.g., `LSTM` $O(d)$ vs. `TTT-MLP`/`Titans-MLP` $O(d^2)$ inside `P1·W4·R3`, or `RWKV-4` $O(d)$ vs. `Linear Attention` $O(d^2)$ inside `P1·W1·R1`) are captured in `stateProfile` and `isotopes[]`.
- **Algorithmic & ODE caveats (`v0.29.0`):** Every plotted `expr` string matches its quantitative `terms` coefficients exactly. `FA-1/2`, `FA-3`, `FA-4`, and `dLLM · T=32` include Dao (2022) Theorem 2 worst-case HBM K,V tile re-read terms $\Theta(n^2 d / B_r)$; `Sda · Prefill` counts FP32 read+write of both `S` and `P` ($128n^2$ B); `LogLA · Chk` plots its $O(n \log_2 n \cdot d)$ Fenwick-bucket traffic explicitly; `Tri` plots both `Tri · Mult` and `Tri · Attn`; `HiPPO-LegS` is a time-varying ODE until fixed-$\Delta$ discretization; `Hyena` keeps fixed `W1` filter parameters while FFT training materializes $O(n)$ activation history; `AMS · Fₖ` assumes pre-scheduled uniform sample positions; and `HNSW · kNN` reflects empirical average-case scaling (no strict worst-case $O(\log n)$ bound).
- **Chronological precedence inside shared cells:** Existing canonical IDs remain stable while earlier occupants are credited explicitly (e.g., **Linear Attention** 2020 inside `Wkv4`; **HiPPO → S4 → S4D → S5 → Hyena → RetNet** 2020–2023 inside `Wkv5`).
- **Undecidability & representation gauge:** Minimal `(P, W, R)` is undecidable in general (Rice's theorem); bit-width conventions and Koopman lifting can shift apparent class.
- **Algorithms $\ne$ new elements:** FlashAttention 1–4, Flash-Decoding, and Ring Attention share `Sda` (`P4·W0·R1`) as Level 2/3 entries.
- **Public releases without standalone papers:** 14 standalone entries (`Qwen 4`, `Llama 4`, `Meta Muse`, `Codestral Mamba`, `Magistral`, `Mistral 3`, `MAI-Thinking-1`, `Jamba Reasoning 3B`, `Jamba 2`, `Granite 3.x`, `Granite 4.0`, `Command A`, `Grok-1`, `ERNIE 4.5`) plus `Gemini Diffusion` (grouped with Dream 7B / LLaDA 2.0) are marked explicitly as public releases with no unverified arXiv IDs asserted.

## Keyboard Shortcuts

- `V` — Switch between **State (`P×W×R`)** and **Compute (`A×B×D`)** views
- `Arrow keys` — Navigate State grid
- `1`–`4` — Highlight `R0`–`R3`
- `M` — Toggle Plain / Math mode
- `B` — Toggle structural boundaries
- `T` — Toggle Light / Dark theme
- `?` — Open Orientation Guide
- `Esc` — Reset filters / selection / close modal
