# Token-State Periodic Table (`token-state-atlas`)

A finite-precision coordinate taxonomy for indexing mechanisms that **store**, **update**, and **read** memory across a sequence of tokens — pairing plain-English intuition with formal mathematical definitions and primary-source citations.

**Current status:** **`53 / 124` valid slots indexed** (`P0` 4/4, `P1` 20/20, `P2` 8/20, `P3` 5/20, `P4` 8/20, `P5` 3/20, `P6` 5/20; plus `8` `≡W0` collapsed slots in `P0·W1–W2` and `8` `∅` strictly impossible slots in `P0·W3–W4`) and **`9` composite architecture molecules**.

---

## Coordinate System

Every finite-precision sequence mechanism $M = (\mathcal{S}, s_0, W, R)$ is assigned a unique triple:

$$\Phi(M) = \big(\pi(M),\; \omega(M),\; \rho(M)\big) \in \{0..6\} \times \{0..4\} \times \{0..3\}$$

### Axis 1 — Rows (`P0–P6`): Memory Growth (Disjoint Filtration)

Define the strictly nested **cumulative** classes of monotone bit-growth envelopes $\bar{S}(n) = \max_{m \le n} S(m)$:

$$C_0 = \{0\} \;\subsetneq\; C_1 = O(1) \;\subsetneq\; C_2 = O(\operatorname{polylog} n) \;\subsetneq\; C_3 = o(n) \;\subsetneq\; C_4 = O(n) \;\subsetneq\; C_5 = O(n \operatorname{polylog} n) \;\subsetneq\; C_6 = \mathbb{N}^{\mathbb{N}}$$

Then each row is the pairwise-disjoint **successive set difference** $P_i = C_i \setminus C_{i-1}$ (with $P_0 = C_0$), and $\pi(M) = \min\{i : S_M \in C_i\}$:

| Row | Name | Formal Set | Indexed | Examples |
| :---: | :--- | :--- | :---: | :--- |
| **`P0`** | Stateless | $C_0 = \{0\}$ | `4 / 4` *(valid)* | `Lin`, `Norm`, `Emb`, `MLP` |
| **`P1`** | Constant | $C_1 \setminus C_0$ | `20 / 20` | `FIR`, `SwA`, `Ngr`, `wMLP`, `LTI`, `nLin`, `gLin`, `Dlt`, `QFA`, `nRNN`, `H2O`, `LRU`, `TTT`, … |
| **`P2`** | Logarithmic | $C_2 \setminus C_1$ | `8 / 20` | `Dyd`, `LogA`, `Cnt`, `BSM`, `CMS`, `HLL`, `Rsv`, `Mor` |
| **`P3`** | Sublinear | $C_3 \setminus C_2$ | `5 / 20` | `Blk`, `Lmk`, `FD`, `sH2O`, `MG` |
| **`P4`** | Linear | $C_4 \setminus C_3$ | `8 / 20` | `gCnv`, `Sft`, `TopK`, `Hop`, `Pfx`, `Tape`, `NTM`, `SAM` |
| **`P5`** | Quasilinear | $C_5 \setminus C_4$ | `3 / 20` | `Idx`, `MSrt`, `BST` |
| **`P6`** | Super-Quasilinear | $C_6 \setminus C_5 = \omega(n \operatorname{polylog} n)$ | `5 / 20` | `Gram`, `Rel`, `Qub`, `Evo`, `FW` *(covers $n^{1.5}$, $n^2$, $n^k$, $2^n$, …)* |

### Axis 2 — Columns (`W0–W4`): Write / Update Rule

Assigned by minimal precedence $\omega(M) = \min\{j : W_M \in \mathcal{W}_j\}$:

- **`W0` — No Mixing:** append, FIFO shift, or position-scheduled drop (no value blending).
- **`W1` — Fixed Rule (LTI Affine):** $s_t = A s_{t-1} + b(x_t)$ with constant $A$.
- **`W2` — Input-Gated (Commutative LTV Affine):** $s_t = A(x_t) s_{t-1} + b(x_t)$ with $[A(x), A(x')] = 0$.
- **`W3` — Non-Commutative (Non-Abelian LTV Affine):** $s_t = A(x_t) s_{t-1} + b(x_t)$ with $[A(x), A(x')] \ne 0$ for some $x, x'$. *Note:* non-commutativity is **necessary, not sufficient**, for non-solvable group tracking — non-abelian nilpotent or solvable algebras (e.g., Heisenberg $H_3$, dihedral $D_n$) remain solvable; non-solvable tracking depends on the specific generated monoid/algebra (e.g., containing $A_5 \subset S_5$).
- **`W4` — General Nonlinear:** complement of `W0–W3` among all computable state maps.

In **`P0`** (the terminal object $|\mathcal{S}| = 1$), **`W1–W2`** trivially contain $W(\bullet, x)=\bullet$ and are marked **`≡W0`** (collapsed by minimal precedence, `8` slots), while **`W3–W4`** are marked **`∅`** (strictly impossible on a 1-element state space, `8` slots).

### Axis 3 — Sub-slots (`R0–R3`): Read Rule

- **`R0` — Linear:** direct linear projection/contraction of the state.
- **`R1` — Normalized / Soft:** smooth ratio, softmax, or Born-rule normalization.
- **`R2` — Discrete / Lookup:** hard selection, hash/tree lookup, `argmax`, or exact-tag match.
- **`R3` — Nonlinear / Multi-Step:** MLP readout or multi-step iterative convergence.

### Structural Boundaries (Toggleable with `B`)

- **Lossless Recall Boundary (`P3 / P4`):** worst-case exact (or constant-error $\delta < 1/2$) single-index retrieval over $|\mathcal{X}| \ge 2$ requires $\Omega(n \log |\mathcal{X}|)$ bits, forcing $\pi(M) \ge 4$.
- **Order-Matters Boundary (`W2 / W3`):** separates commutative from non-abelian transitions (*necessary, not sufficient*, for non-solvable group tracking).
- **Parallel-Scan Boundary (`W3 / W4`):** every affine map in `W0–W3` forms an associative monoid $(A_2, b_2) \circ (A_1, b_1) = (A_2 A_1, A_2 b_1 + b_2)$ admitting exact $O(\log n)$-depth parallel prefix evaluation; general `W4` breaks associativity.

---

## Important Methodological Caveats

1. **Coordinate completeness $\ne$ `124` irreducible primitives:** Proving that $\Phi$ assigns every finite-precision mechanism to a unique slot does **not** prove that all `124` valid cells correspond to distinct, irreducible, or non-redundant computational primitives.
2. **Bit-complexity precision matters:** Exact vs. fixed-width arithmetic can move a data structure between rows. For example, an ordinary **fixed-alphabet segment tree or Fenwick tree** with implicit heap indexing and variable-width nodes ($d+c$ bits at height $d$) uses $\sum_{d=0}^{\log_2 n} \frac{n}{2^d}(d+c) = O(n)$ total bits (`P4`, noted under `Pfx`), whereas a **merge-sort tree** or **pointer-based / persistent segment tree** genuinely uses $\Theta(n \log n)$ bits (`P5`, `MSrt`). Likewise, exact unbounded prefix sums take $\Theta(n \log n)$ bits (`P5`), whereas fixed-$b$-bit / modular prefix sums take $\Theta(n)$ bits (`P4`).
3. **Undecidability & representation gauge:** Finding the minimal $(\pi, \omega, \rho)$ of an arbitrary program is undecidable in general (Rice's theorem), and nonlinearity can sometimes be traded for state dimension (Koopman lifting). Entries are placed at their canonical declared minimal-state representation.
4. **Many-to-one quotienting & molecules:** Constant-factor variants (e.g., `MHA`, `MQA`, `GQA`, `MLA`, `HCA`) share one slot as **isotopes**; full architectures live in the separate **`molecules`** registry (`CNN`, `OG Transformer`, `LLaMA 1`, `Codestral Mamba`, `Qwen3-Next / 3.5`, `Qwen 4`, `Mistral 5`, `RWKV-8 "Heron"`, `QHN v0.3.1`).

---

## Files

| File | Purpose |
| :--- | :--- |
| `schema.json` | Canonical machine-readable schema (`v0.2.0`), `53` founding primitives, `9` molecules, formal filtration & boundaries. |
| `data.js` | Deterministic client-side copy of `schema.json` so `index.html` opens cleanly via `file://` with zero build step. |
| `index.html` | Semantic markup, toolbar controls, Axis 3 strip, inspector drawer, and *How to Read* guide modal. |
| `styles.css` | Warm archival light theme (+ dark-mode toggle), offline `IBM Plex` typography, responsive layout, and print stylesheet. |
| `app.js` | Vanilla JS renderer for the `7 × 5 × 4` lattice, crosshair highlights, inline SVG growth curves, inspector cards, and keyboard nav. |

## Usage

Open `index.html` directly in any modern browser — no build step, server, or external dependencies required.

### Keyboard Shortcuts

- `Arrow keys` — Move focus across the `7 × 5` grid
- `1`–`4` — Highlight readout slots `R0`–`R3`
- `M` — Toggle Plain English / Math Notation emphasis
- `B` — Toggle structural boundary lines
- `T` — Toggle Light / Dark theme
- `?` — Open the *How to Read* guide
- `Esc` — Close modal or clear active highlight
