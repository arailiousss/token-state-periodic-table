# Token-State Atlas

A periodic-table-style reference chart for indexing every finite-precision sequence mechanism by how it **stores**, **updates**, and **reads** memory across tokens.

## Stage 1 — Clean Empty Chart

This initial milestone intentionally leaves all **140 coordinate slots** (`7 × 5 × 4`, or `120` stateful slots from `O(1)` upward) empty, focusing on:

- **Clearly named, self-explanatory axes** written for both newcomers (plain English + everyday analogies) and researchers (exact mathematical definitions).
- **Provably complete coordinates** $\Phi(M) = (\pi(M), \omega(M), \rho(M)) \in \{0..6\} \times \{0..4\} \times \{0..3\}$:
  - **Rows (`P0–P6`) — Memory Growth:** How state size scales with sequence length $n$ (`Stateless`, `Constant`, `Logarithmic`, `Sublinear`, `Linear`, `Quasilinear`, `Quadratic & Above`).
  - **Columns (`W0–W4`) — Write Rule:** How memory updates (`No Mixing`, `Fixed Rule`, `Input-Gated`, `Non-Commutative`, `General Nonlinear`).
  - **Sub-slots (`R0–R3`) — Read Rule:** How memory is queried (`Linear`, `Normalized / Soft`, `Discrete / Lookup`, `Nonlinear / Multi-Step`).
- **Structural Boundary Guides** (toggleable):
  - *Lossless Recall Boundary* (`P3 / P4` — Pigeonhole lower bound)
  - *Order-Matters Boundary* (`W2 / W3` — commutative vs. non-abelian)
  - *Parallel-Scan Boundary* (`W3 / W4` — associative affine vs. general nonlinear)
- **Interactive Inspector Drawer:** Click any row, column, readout class, boundary line, or empty slot to inspect plain-English meaning, formal definition, growth-curve visual (for rows), and automatically derived mathematical laws for that coordinate.

## Files

| File | Purpose |
| :--- | :--- |
| `schema.json` | Canonical machine-readable schema for Stage 1 (with `entries: []`). |
| `data.js` | Client-side copy of `schema.json` so `index.html` opens cleanly via `file://` with zero build step. |
| `index.html` | Semantic markup and layout skeleton. |
| `styles.css` | Light archival drafting-paper theme (+ dark mode toggle), responsive grid, and print-ready styles. |
| `app.js` | Vanilla JS renderer for the empty `7×5×4` matrix, crosshair highlights, SVG growth curves, inspector drawer, guide modal, and keyboard navigation. |

## Usage

Open `index.html` directly in any modern browser — no build step, server, or external dependencies required.

### Keyboard Shortcuts

- `Arrow keys` — Move focus across the `7 × 5` grid
- `1`–`4` — Highlight readout slots `R0`–`R3`
- `M` — Toggle Plain / Math emphasis mode
- `B` — Toggle structural boundary lines
- `T` — Toggle Light / Dark theme
- `?` — Open the *How to Read* guide
- `Esc` — Close modal or clear active readout filter
