(() => {
  "use strict";

  const schema = window.ATLAS_SCHEMA;
  if (!schema) {
    throw new Error("ATLAS_SCHEMA failed to load from data.js");
  }

  const { periods, writes, reads } = schema.axes;
  const boundaries = schema.boundaries;
  const geometryTags = schema.geometryTags;
  const entries = schema.entries || [];
  const molecules = schema.molecules || [];

  // Index entries by coordinate "p:w:r"
  const entryMap = new Map();
  entries.forEach((e) => {
    entryMap.set(`${e.period}:${e.write}:${e.read}`, e);
  });

  const MOON_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const SUN_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`;

  const READ_COLOR_VARS = [
    { color: "var(--r0)", soft: "var(--r0-soft)" },
    { color: "var(--r1)", soft: "var(--r1-soft)" },
    { color: "var(--r2)", soft: "var(--r2-soft)" },
    { color: "var(--r3)", soft: "var(--r3-soft)" },
  ];

  // Application state
  const state = {
    mode: loadPref("tsa-mode", "plain"),
    theme: loadPref("tsa-theme", "light"),
    showBoundaries: loadPref("tsa-boundaries", "true") !== "false",
    readFilter: null, // null | 0..3
    selection: null, // { kind: 'slot'|'period'|'write'|'read'|'boundary'|'geo', ... }
    focusCoord: { p: 1, w: 0, r: 0 },
  };

  // DOM references
  const dom = {
    html: document.documentElement,
    body: document.body,
    grid: document.getElementById("atlasGrid"),
    readLegend: document.getElementById("readLegend"),
    geoLegend: document.getElementById("geoLegend"),
    clearReadBtn: document.getElementById("btnClearRead"),
    inspectorBody: document.getElementById("inspectorBody"),
    btnModePlain: document.getElementById("btnModePlain"),
    btnModeMath: document.getElementById("btnModeMath"),
    btnBoundaries: document.getElementById("btnBoundaries"),
    btnGuide: document.getElementById("btnGuide"),
    btnCloseGuide: document.getElementById("btnCloseGuide"),
    btnTheme: document.getElementById("btnTheme"),
    themeIcon: document.getElementById("themeIcon"),
    guideModal: document.getElementById("guideModal"),
    guideProofList: document.getElementById("guideProofList"),
    guideLimitsList: document.getElementById("guideLimitsList"),
    slotCounter: document.getElementById("slotCounter"),
  };

  // Helpers
  function loadPref(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function savePref(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch {
      // Ignore storage errors in sandboxed/file contexts
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function buildSlotSentence(period, write, read) {
    const memPhrases = [
      "keeps no memory between tokens",
      "keeps a fixed-size memory",
      "keeps a very slow-growing (logarithmic) memory",
      "keeps a memory that grows slower than the input",
      "keeps memory proportional to the input length",
      "keeps full history plus slow-growing index memory",
      "keeps memory that grows faster than n polylog n (e.g., n^1.5, n², or 2^n)",
    ];
    const writePhrases = [
      "stores entries without mixing them",
      "blends entries with a fixed, unchanging rule",
      "adapts per-slot retention based on each incoming token",
      "transforms memory with order-sensitive yet parallelizable linear math",
      "updates memory using general nonlinear or state-dependent rules",
    ];
    const readPhrases = [
      "reads out with a direct linear projection",
      "reads out with smooth, normalized percentage weights",
      "reads out by selecting discrete items or indexed slots",
      "reads out by running a nonlinear or multi-step computation",
    ];

    return `This slot ${memPhrases[period.index]}, ${writePhrases[write.index]}, and ${readPhrases[read.index]}.`;
  }

  function buildGrowthCurveSvg(curveKey) {
    const W = 280;
    const H = 96;
    const padL = 22;
    const padR = 12;
    const padT = 10;
    const padB = 18;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const pt = (t, yNorm) => {
      const x = padL + t * pw;
      const y = padT + (1 - Math.max(0, Math.min(1, yNorm))) * ph;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    };

    // Linear O(n) reference line (capped smoothly at top)
    const refPts = [];
    const mainPts = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const n = 1 + t * 63; // 1 .. 64 tokens
      refPts.push(pt(t, t * 0.72));

      let val = 0;
      switch (curveKey) {
        case "zero":
          val = 0.01;
          break;
        case "const":
          val = 0.16;
          break;
        case "log":
          val = 0.12 + (Math.log2(n) / 6) * 0.24;
          break;
        case "sqrt":
          val = (Math.sqrt(n) / 8) * 0.56;
          break;
        case "linear":
          val = t * 0.72;
          break;
        case "nlogn":
          val = ((n * Math.log2(n + 1)) / (64 * Math.log2(65))) * 0.88;
          break;
        case "quad":
          val = ((n * n) / (64 * 64)) * 0.98;
          break;
        default:
          val = t * 0.72;
      }
      mainPts.push(pt(t, val));
    }

    const refLine =
      curveKey === "linear"
        ? ""
        : `<polyline points="${refPts.join(" ")}" fill="none" stroke="var(--ink-faint)" stroke-width="1.2" stroke-dasharray="3 3" />`;

    const labelRef =
      curveKey === "linear"
        ? `<text x="${W - padR}" y="${padT + 20}" text-anchor="end" font-size="9" fill="var(--ink-muted)" font-family="var(--font-mono)">= O(n)</text>`
        : `<text x="${W - padR}" y="${padT + ph * 0.28 - 4}" text-anchor="end" font-size="8.5" fill="var(--ink-faint)" font-family="var(--font-mono)">ref: O(n)</text>`;

    return `
      <div class="curve-card">
        <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="Relative memory growth curve">
          <line x1="${padL}" y1="${padT + ph}" x2="${W - padR}" y2="${padT + ph}" stroke="var(--border-soft)" stroke-width="1" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}" stroke="var(--border-soft)" stroke-width="1" />
          ${refLine}
          <polyline points="${mainPts.join(" ")}" fill="none" stroke="var(--r0)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          ${labelRef}
          <text x="${padL - 5}" y="${padT + 8}" text-anchor="end" font-size="8.5" fill="var(--ink-muted)" font-family="var(--font-mono)">S</text>
          <text x="${W - padR}" y="${H - 4}" text-anchor="end" font-size="8.5" fill="var(--ink-muted)" font-family="var(--font-mono)">sequence length n →</text>
        </svg>
        <div class="curve-caption">
          <span>Intuitive shape (not to exact scale)</span>
          <span>1 → 64 tokens</span>
        </div>
      </div>
    `;
  }

  // Rendering: Axis 3 Legend
  function renderReadLegend() {
    dom.readLegend.innerHTML = "";
    reads.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "read-chip";
      btn.dataset.readId = r.id;
      btn.dataset.readIndex = String(r.index);
      btn.style.setProperty("--chip-color", READ_COLOR_VARS[r.index].color);
      btn.style.setProperty("--chip-soft", READ_COLOR_VARS[r.index].soft);
      btn.setAttribute("aria-pressed", String(state.readFilter === r.index));
      btn.innerHTML = `
        <span class="chip-swatch" aria-hidden="true"></span>
        <span class="chip-id">${escapeHtml(r.id)}</span>
        <span class="chip-name">${escapeHtml(r.name)}</span>
        <span class="chip-cue">${escapeHtml(r.shortCue)}</span>
      `;
      btn.addEventListener("click", () => {
        if (state.readFilter === r.index) {
          state.readFilter = null;
        } else {
          state.readFilter = r.index;
        }
        state.selection = { kind: "read", index: r.index };
        syncUI();
      });
      dom.readLegend.appendChild(btn);
    });
  }

  // Rendering: Auxiliary Geometry Tags
  function renderGeoLegend() {
    dom.geoLegend.innerHTML = "";
    geometryTags.forEach((g) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "geo-chip";
      btn.dataset.geoId = g.id;
      btn.innerHTML = `<code>${escapeHtml(g.id)}</code><span>${escapeHtml(g.name)}</span>`;
      btn.addEventListener("click", () => {
        state.selection = { kind: "geo", id: g.id };
        syncUI();
      });
      dom.geoLegend.appendChild(btn);
    });
  }

  // Rendering: Main 7×5×4 Empty Periodic Grid
  function renderGrid() {
    dom.grid.innerHTML = "";

    // Row 0 of layout: Group super-headers
    const superCorner = document.createElement("div");
    superCorner.className = "corner-super";
    superCorner.innerHTML = `
      <span class="axis-tag">Coordinate System</span>
      <span class="axis-direction">7 rows × 5 cols × 4 reads</span>
    `;
    dom.grid.appendChild(superCorner);

    const superGroups = [
      { cls: "raw", label: "W0 · Raw Storage" },
      { cls: "affine", label: "W1–W3 · Affine & Parallel-Scan Capable" },
      { cls: "nonlinear", label: "W4 · Arbitrary" },
    ];
    superGroups.forEach((g) => {
      const el = document.createElement("div");
      el.className = `col-super ${g.cls}`;
      el.textContent = g.label;
      dom.grid.appendChild(el);
    });

    // Row 1 of layout: Corner + Column headers W0–W4
    const corner = document.createElement("div");
    corner.className = "grid-corner";
    corner.innerHTML = `
      <div class="corner-top">Axis 2 · Write Rule →</div>
      <div class="corner-bottom">↓ Axis 1 · Memory Size</div>
    `;
    dom.grid.appendChild(corner);

    writes.forEach((w) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "col-header";
      btn.setAttribute("role", "columnheader");
      btn.dataset.writeIndex = String(w.index);
      if (w.id === "W2") btn.classList.add("b-order-col");
      if (w.id === "W3") btn.classList.add("b-scan-col");

      const mathShort =
        w.id === "W0"
          ? "append / shift"
          : w.id === "W1"
          ? "A s + b(x)"
          : w.id === "W2"
          ? "D(x) s + b(x)"
          : w.id === "W3"
          ? "A(x) s + b(x)"
          : "F(s, x)";

      btn.innerHTML = `
        <div class="hdr-top">
          <span class="hdr-id">${escapeHtml(w.id)}</span>
          <span class="hdr-badge">${w.associativeScan ? "scan ✓" : "seq"}</span>
        </div>
        <div class="hdr-name">${escapeHtml(w.name)}</div>
        <div class="hdr-cue">${escapeHtml(w.shortCue)}</div>
        <div class="hdr-math">${escapeHtml(mathShort)}</div>
      `;
      btn.addEventListener("click", () => {
        state.selection = { kind: "write", index: w.index };
        syncUI();
      });
      btn.addEventListener("mouseenter", () => setCrossHover(null, w.index));
      btn.addEventListener("mouseleave", clearCrossHover);
      dom.grid.appendChild(btn);
    });

    // Data rows P0–P6 with structural dividers
    periods.forEach((p) => {
      // Row Header
      const rBtn = document.createElement("button");
      rBtn.type = "button";
      rBtn.className = "row-header";
      rBtn.setAttribute("role", "rowheader");
      rBtn.dataset.periodIndex = String(p.index);
      rBtn.innerHTML = `
        <div class="hdr-top">
          <span class="hdr-id">${escapeHtml(p.id)}</span>
          <span class="hdr-notation">${escapeHtml(p.notation)}</span>
        </div>
        <div class="hdr-name">${escapeHtml(p.name)}</div>
        <div class="hdr-cue">${escapeHtml(p.shortCue)}</div>
        <div class="hdr-math">${escapeHtml(p.interval)}</div>
      `;
      rBtn.addEventListener("click", () => {
        state.selection = { kind: "period", index: p.index };
        syncUI();
      });
      rBtn.addEventListener("mouseenter", () => setCrossHover(p.index, null));
      rBtn.addEventListener("mouseleave", clearCrossHover);
      dom.grid.appendChild(rBtn);

      // Empty Macro Cells (each with 2×2 Readout sub-slots R0–R3)
      writes.forEach((w) => {
        const cell = document.createElement("div");
        cell.className = "macro-cell";
        if (p.id === "P0") cell.classList.add("is-stateless");
        if (w.id === "W2") cell.classList.add("b-order-col");
        if (w.id === "W3") cell.classList.add("b-scan-col");
        cell.dataset.periodIndex = String(p.index);
        cell.dataset.writeIndex = String(w.index);
        cell.setAttribute("role", "gridcell");

        reads.forEach((r) => {
          const entry = entryMap.get(`${p.index}:${w.index}:${r.index}`);
          const isCollapsed = p.index === 0 && (w.index === 1 || w.index === 2);
          const isImpossible = p.index === 0 && (w.index === 3 || w.index === 4);
          const slot = document.createElement("button");
          slot.type = "button";
          slot.className = "micro-slot";
          if (entry) {
            slot.classList.add("occupied");
            cell.classList.add("has-occupied");
          } else if (isCollapsed) {
            slot.classList.add("collapsed");
            cell.classList.add("is-collapsed");
          } else if (isImpossible) {
            slot.classList.add("impossible");
            cell.classList.add("is-impossible");
          }
          slot.dataset.period = String(p.index);
          slot.dataset.write = String(w.index);
          slot.dataset.read = String(r.index);
          slot.textContent = entry
            ? entry.symbol
            : isCollapsed
            ? "≡W0"
            : isImpossible
            ? "∅"
            : r.id;
          slot.title = entry
            ? `${p.id} · ${w.id} · ${r.id} — ${entry.name} (${entry.mechanism})`
            : isCollapsed
            ? `${p.id} · ${w.id} · ${r.id} — Redundant / collapsed to W0 under ω = min`
            : isImpossible
            ? `${p.id} · ${w.id} · ${r.id} — Strictly impossible (∅ on terminal object {•})`
            : `${p.id} · ${w.id} · ${r.id} — ${p.name} / ${w.name} / ${r.name} (Empty)`;
          slot.setAttribute(
            "aria-label",
            entry
              ? `${entry.name}, ${entry.mechanism}, at ${p.id} ${p.name}, ${w.id} ${w.name}, ${r.id} ${r.name}`
              : isCollapsed
              ? `Collapsed slot ${p.id} ${w.id} ${r.id}: redundant with W0 under minimal precedence`
              : isImpossible
              ? `Impossible slot ${p.id} ${w.id} ${r.id}: strictly empty on zero-bit state`
              : `Empty slot ${p.id} ${p.name}, ${w.id} ${w.name}, ${r.id} ${r.name}`
          );

          slot.addEventListener("click", () => {
            state.focusCoord = { p: p.index, w: w.index, r: r.index };
            state.selection = {
              kind: "slot",
              p: p.index,
              w: w.index,
              r: r.index,
            };
            syncUI();
          });
          slot.addEventListener("mouseenter", () => setCrossHover(p.index, w.index));
          slot.addEventListener("mouseleave", clearCrossHover);
          slot.addEventListener("focus", () => {
            state.focusCoord = { p: p.index, w: w.index, r: r.index };
            setCrossHover(p.index, w.index);
          });
          slot.addEventListener("blur", clearCrossHover);

          cell.appendChild(slot);
        });

        dom.grid.appendChild(cell);
      });

      // Quiet divider after P0 (Stateless)
      if (p.id === "P0") {
        const sep = document.createElement("div");
        sep.className = "sep-row";
        sep.setAttribute("aria-hidden", "true");
        sep.innerHTML = `
          <span class="sep-line"></span>
          <span class="sep-label">Starting from O(1) memory ↓</span>
          <span class="sep-line"></span>
        `;
        dom.grid.appendChild(sep);
      }

      // Horizontal Pigeonhole Boundary after P3
      if (p.id === "P3") {
        const boundary = boundaries.find((b) => b.id === "lossless-recall");
        const bRow = document.createElement("div");
        bRow.className = "boundary-row";
        bRow.innerHTML = `
          <span class="sep-line"></span>
          <button type="button" class="boundary-pill" data-boundary-id="${escapeHtml(boundary.id)}">
            <span>${escapeHtml(boundary.name)} · Above: lossy · Below: exact recall possible</span>
          </button>
          <span class="sep-line"></span>
        `;
        bRow.querySelector("button").addEventListener("click", () => {
          state.selection = { kind: "boundary", id: boundary.id };
          syncUI();
        });
        dom.grid.appendChild(bRow);
      }
    });

    // Bottom vertical-boundary label pills
    const vBar = document.createElement("div");
    vBar.className = "v-boundary-bar";

    const orderB = boundaries.find((b) => b.id === "order-matters");
    const scanB = boundaries.find((b) => b.id === "parallel-scan");

    vBar.innerHTML = `
      <div class="vb-pill-wrap order">
        <button type="button" class="vb-pill order" data-boundary-id="${escapeHtml(orderB.id)}">
          <span>┆</span>
          <span>Order matters →</span>
        </button>
      </div>
      <div class="vb-pill-wrap scan">
        <button type="button" class="vb-pill scan" data-boundary-id="${escapeHtml(scanB.id)}">
          <span>┆</span>
          <span>Sequential only →</span>
        </button>
      </div>
    `;
    vBar.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selection = { kind: "boundary", id: btn.dataset.boundaryId };
        syncUI();
      });
    });
    dom.grid.appendChild(vBar);
  }

  // Crosshair hover highlighting
  function setCrossHover(pIdx, wIdx) {
    clearCrossHover();
    if (pIdx !== null) {
      dom.grid
        .querySelector(`.row-header[data-period-index="${pIdx}"]`)
        ?.classList.add("cross-hover");
      dom.grid
        .querySelectorAll(`.macro-cell[data-period-index="${pIdx}"]`)
        .forEach((el) => el.classList.add("cross-hover"));
    }
    if (wIdx !== null) {
      dom.grid
        .querySelector(`.col-header[data-write-index="${wIdx}"]`)
        ?.classList.add("cross-hover");
      dom.grid
        .querySelectorAll(`.macro-cell[data-write-index="${wIdx}"]`)
        .forEach((el) => el.classList.add("cross-hover"));
    }
  }

  function clearCrossHover() {
    dom.grid
      .querySelectorAll(".cross-hover")
      .forEach((el) => el.classList.remove("cross-hover"));
  }

  // Rendering: Contextual Inspector Drawer
  function renderInspector() {
    const sel = state.selection;
    if (!sel) {
      dom.inspectorBody.innerHTML = renderOverviewHtml();
      dom.inspectorBody
        .querySelectorAll("[data-jump]")
        .forEach((btn) =>
          btn.addEventListener("click", () => {
            const target = btn.dataset.jump;
            if (target === "period") state.selection = { kind: "period", index: 1 };
            if (target === "write") state.selection = { kind: "write", index: 3 };
            if (target === "read") state.selection = { kind: "read", index: 1 };
            if (target === "boundary")
              state.selection = { kind: "boundary", id: "lossless-recall" };
            syncUI();
          })
        );
      return;
    }

    if (sel.kind === "period") {
      const p = periods[sel.index];
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Axis 1 · Memory Growth (Row)</div>
          <div class="insp-coord" style="margin-top:8px">${escapeHtml(p.id)} · ${escapeHtml(p.notation)}</div>
          <h2 class="insp-title">${escapeHtml(p.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(p.shortCue)}</p>
        </div>

        ${buildGrowthCurveSvg(p.curveKey)}

        <div class="insp-block">
          <div class="insp-block-label">In Plain English</div>
          <p class="insp-prose">${escapeHtml(p.plainSummary)}</p>
          <p class="insp-analogy">${escapeHtml(p.analogy)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Formal Definition (Pᵢ = Cᵢ \ Cᵢ₋₁)</div>
          <pre class="insp-math">${escapeHtml(p.mathDefinition)}</pre>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Guaranteed Property</div>
          <div class="law-list">
            <div class="law-row">
              <span class="law-key">Worst-case lossless recall</span>
              <span class="law-val ${p.losslessRecall ? "yes" : "no"}">${
        p.losslessRecall ? "Possible" : "Impossible"
      }</span>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (sel.kind === "write") {
      const w = writes[sel.index];
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Axis 2 · Update Rule (Column)</div>
          <div class="insp-coord" style="margin-top:8px">${escapeHtml(w.id)} · ${escapeHtml(w.groupLabel)}</div>
          <h2 class="insp-title">${escapeHtml(w.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(w.shortCue)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">In Plain English</div>
          <p class="insp-prose">${escapeHtml(w.plainSummary)}</p>
          <p class="insp-analogy">${escapeHtml(w.analogy)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Formal Definition</div>
          <pre class="insp-math">${escapeHtml(w.mathDefinition)}</pre>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Guaranteed Properties</div>
          <div class="law-list">
            <div class="law-row">
              <span class="law-key">Exact O(log n) parallel scan</span>
              <span class="law-val ${w.associativeScan ? "yes" : "no"}">${
        w.associativeScan ? "Yes" : "No (general)"
      }</span>
            </div>
            <div class="law-row">
              <span class="law-key">Order-sensitive (non-abelian)</span>
              <span class="law-val neutral">${w.nonCommutative ? "Yes (necessary, not sufficient for non-solvable)" : "No"}</span>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (sel.kind === "read") {
      const r = reads[sel.index];
      const clr = READ_COLOR_VARS[r.index];
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Axis 3 · Read Rule (Sub-slot)</div>
          <div class="insp-coord" style="margin-top:8px; color:${clr.color}; background:${clr.soft}">${escapeHtml(r.id)} · Sub-slot</div>
          <h2 class="insp-title">${escapeHtml(r.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(r.shortCue)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">In Plain English</div>
          <p class="insp-prose">${escapeHtml(r.plainSummary)}</p>
          <p class="insp-analogy">${escapeHtml(r.analogy)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Formal Definition</div>
          <pre class="insp-math">${escapeHtml(r.mathDefinition)}</pre>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Chart Highlight</div>
          <p class="insp-prose">
            ${
              state.readFilter === r.index
                ? `Showing all 35 <strong>${escapeHtml(r.id)}</strong> sub-slots highlighted across the empty grid.`
                : `Click <strong>${escapeHtml(r.id)}</strong> in the top strip to highlight matching sub-slots.`
            }
          </p>
        </div>
      `;
      return;
    }

    if (sel.kind === "boundary") {
      const b = boundaries.find((item) => item.id === sel.id);
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Structural Boundary</div>
          <h2 class="insp-title">${escapeHtml(b.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(b.shortLabel)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Why This Line Exists</div>
          <p class="insp-prose">${escapeHtml(b.plainSummary)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Formal Basis</div>
          <pre class="insp-math">${escapeHtml(b.mathDefinition)}</pre>
        </div>
      `;
      return;
    }

    if (sel.kind === "geo") {
      const g = geometryTags.find((item) => item.id === sel.id);
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Auxiliary Shape Tag (Stage 2)</div>
          <div class="insp-coord" style="margin-top:8px">${escapeHtml(g.id)} · ${escapeHtml(g.scaling)}</div>
          <h2 class="insp-title">${escapeHtml(g.name)}</h2>
          <p class="insp-subtitle">Metadata tag describing the shape of memory in model width <em>d</em>.</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">In Plain English</div>
          <p class="insp-prose">${escapeHtml(g.plain)}</p>
          <p class="insp-prose" style="color:var(--ink-muted); font-size:12.5px">
            Kept as a compact tag instead of a 4th grid axis so the empty periodic table stays clean and readable.
          </p>
        </div>
      `;
      return;
    }

    if (sel.kind === "slot") {
      const p = periods[sel.p];
      const w = writes[sel.w];
      const r = reads[sel.r];
      const clr = READ_COLOR_VARS[r.index];
      const entry = entryMap.get(`${p.index}:${w.index}:${r.index}`);
      const sentence = buildSlotSentence(p, w, r);
      const geo = entry
        ? geometryTags.find((g) => g.id === entry.geometry)
        : null;
      const isCollapsed = p.index === 0 && (w.index === 1 || w.index === 2);
      const isImpossible = p.index === 0 && (w.index === 3 || w.index === 4);

      if (isCollapsed) {
        dom.inspectorBody.innerHTML = `
          <div>
            <div class="insp-kicker">Collapsed Coordinate · ≡ W0</div>
            <div class="insp-coord" style="margin-top:8px">
              <span>${escapeHtml(p.id)}</span>
              <span style="opacity:0.4">·</span>
              <span>${escapeHtml(w.id)}</span>
              <span style="opacity:0.4">·</span>
              <span>${escapeHtml(r.id)}</span>
            </div>
            <h2 class="insp-title">Collapsed to ${escapeHtml(p.id)} · W0 · ${escapeHtml(r.id)}</h2>
            <p class="insp-subtitle">Redundant under minimal-precedence classification.</p>
          </div>
          <div class="insp-block">
            <div class="insp-block-label">Exact Mathematical Reason</div>
            <p class="insp-prose">
              At zero bits (<code>|S| = 1</code>, the terminal object <code>{•}</code> or <code>ℝ⁰ = {0}</code>), the unique map <code>W(•, x) = •</code> <strong>trivially satisfies</strong> both <code>W1</code> (<code>A = 0₀ₓ₀, b = 0</code>) and <code>W2</code> (<code>0·0 = 0·0</code>). It is not impossible — it is already claimed by <strong>W0</strong> first under <code>ω(M) = min</code>.
            </p>
          </div>
          <div class="insp-block">
            <div class="insp-block-label">Canonical Home</div>
            <button type="button" class="axis-mini-card" data-jump-slot="0:0:${r.index}">
              <span class="axis-mini-top"><span>Go to ${escapeHtml(p.id)} · W0 · ${escapeHtml(r.id)}</span><code>ω = 0</code></span>
              <span class="axis-mini-desc">Every stateless operator lands here.</span>
            </button>
          </div>
        `;
        dom.inspectorBody
          .querySelector("[data-jump-slot]")
          ?.addEventListener("click", () => {
            state.selection = { kind: "slot", p: 0, w: 0, r: r.index };
            syncUI();
          });
        return;
      }

      if (isImpossible) {
        dom.inspectorBody.innerHTML = `
          <div>
            <div class="insp-kicker">Strictly Impossible · ∅</div>
            <div class="insp-coord" style="margin-top:8px; color:var(--b-recall); background:var(--b-recall-bg)">
              <span>${escapeHtml(p.id)}</span>
              <span style="opacity:0.4">·</span>
              <span>${escapeHtml(w.id)}</span>
              <span style="opacity:0.4">·</span>
              <span>${escapeHtml(r.id)}</span>
            </div>
            <h2 class="insp-title">Strictly Empty (∅)</h2>
            <p class="insp-subtitle">Cannot exist on a 1-element state space.</p>
          </div>
          <div class="insp-block">
            <div class="insp-block-label">Exact Mathematical Reason</div>
            <p class="insp-prose">
              ${
                w.index === 3
                  ? "A 1-element state space <code>{•}</code> (or <code>ℝ⁰</code>) has only <strong>one endomorphism</strong>, so non-commutativity (<code>[A(x), A(x')] ≠ 0</code>) can never hold."
                  : "<code>W4</code> is defined as maps strictly outside <code>W0–W3</code>. Because the unique map <code>W(•, x) = •</code> is already in <code>W0–W2</code>, <code>P0 · W4</code> is mathematically empty."
              }
            </p>
            <p class="insp-caveat">
              Note: Per-token looping/equilibrium (like DEQ or iterative MLP) resets before the next token, so cross-token state stays <code>S(n) = 0</code> and iteration belongs in <strong>R3</strong> (<code>P0 · W0 · R3</code>), not <code>W4</code>.
            </p>
          </div>
        `;
        return;
      }

      if (entry) {
        dom.inspectorBody.innerHTML = `
          <div>
            <div class="insp-kicker">Indexed Element</div>
            <div class="entry-head">
              <div class="entry-symbol" style="color:${clr.color}; background:${clr.soft}">${escapeHtml(entry.symbol)}</div>
              <div>
                <h2 class="insp-title" style="margin:0">${escapeHtml(entry.name)}</h2>
                <p class="insp-subtitle" style="margin:2px 0 0">${escapeHtml(entry.mechanism)}</p>
              </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:10px">
              <div class="insp-coord">
                <span>${escapeHtml(p.id)}</span>
                <span style="opacity:0.4">·</span>
                <span>${escapeHtml(w.id)}</span>
                <span style="opacity:0.4">·</span>
                <span style="color:${clr.color}">${escapeHtml(r.id)}</span>
              </div>
              <div class="insp-indexed-badge" style="color:${clr.color}; background:${clr.soft}; border-color:color-mix(in srgb, ${clr.color} 38%, transparent)">● Indexed</div>
            </div>
            <p class="insp-origin">${escapeHtml(entry.origin)}</p>
          </div>

          <div class="insp-block">
            <div class="insp-block-label">In Plain English</div>
            <p class="insp-prose">${escapeHtml(entry.plainSummary)}</p>
          </div>

          <div class="insp-block">
            <div class="insp-block-label">Core Equations</div>
            <pre class="insp-math">${escapeHtml(entry.equation)}</pre>
          </div>

          <div class="insp-block">
            <div class="insp-block-label">Why It Lives Here</div>
            <ul class="reason-list">
              ${entry.placementReason.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
            </ul>
          </div>

          <div class="insp-block">
            <div class="insp-block-label">Metadata</div>
            <div class="future-grid">
              <div class="future-pill"><strong>Shape</strong>${
                entry.geometry === "none"
                  ? "∅ · Stateless"
                  : geo
                  ? `${escapeHtml(geo.id)} · ${escapeHtml(geo.name)}`
                  : escapeHtml(entry.geometry)
              }</div>
              <div class="future-pill"><strong>Retention</strong>${escapeHtml(entry.retention)}</div>
              <div class="future-pill"><strong>Coupling</strong>${escapeHtml(entry.coupling)}</div>
              <div class="future-pill"><strong>Compute</strong>${escapeHtml(entry.computeCost)}</div>
            </div>
          </div>

          <div class="insp-block">
            <div class="insp-block-label">Same-Slot Isotopes</div>
            <div class="isotope-row">
              ${entry.isotopes.map((iso) => `<span class="isotope-pill">${escapeHtml(iso)}</span>`).join("")}
            </div>
          </div>

          ${renderUsedInMolecules(entry.id)}

          <div class="insp-block">
            <div class="insp-block-label">Precision Note</div>
            <p class="insp-caveat">${escapeHtml(entry.caveat)}</p>
          </div>
        `;
        return;
      }

      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Coordinate Slot</div>
          <div class="insp-coord" style="margin-top:8px">
            <span>${escapeHtml(p.id)}</span>
            <span style="opacity:0.4">·</span>
            <span>${escapeHtml(w.id)}</span>
            <span style="opacity:0.4">·</span>
            <span style="color:${clr.color}">${escapeHtml(r.id)}</span>
          </div>
          <h2 class="insp-title">${escapeHtml(p.name)} / ${escapeHtml(w.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(r.name)} readout</p>
          <div class="insp-empty-badge" style="margin-top:10px">○ Empty slot · Ready for Stage 2</div>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">What Belongs Here</div>
          <p class="insp-prose">${escapeHtml(sentence)}</p>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Coordinate Breakdown</div>
          <div class="law-list">
            <button type="button" class="axis-mini-card" data-open-kind="period" data-open-val="${p.index}">
              <span class="axis-mini-top"><span>${escapeHtml(p.name)}</span><code>${escapeHtml(p.id)} · ${escapeHtml(p.notation)}</code></span>
              <span class="axis-mini-desc">${escapeHtml(p.shortCue)}</span>
            </button>
            <button type="button" class="axis-mini-card" data-open-kind="write" data-open-val="${w.index}">
              <span class="axis-mini-top"><span>${escapeHtml(w.name)}</span><code>${escapeHtml(w.id)}</code></span>
              <span class="axis-mini-desc">${escapeHtml(w.shortCue)}</span>
            </button>
            <button type="button" class="axis-mini-card" data-open-kind="read" data-open-val="${r.index}">
              <span class="axis-mini-top"><span>${escapeHtml(r.name)}</span><code style="color:${clr.color}">${escapeHtml(r.id)}</code></span>
              <span class="axis-mini-desc">${escapeHtml(r.shortCue)}</span>
            </button>
          </div>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Laws Derived Automatically</div>
          <div class="law-list">
            <div class="law-row">
              <span class="law-key">Lossless exact recall</span>
              <span class="law-val ${p.losslessRecall ? "yes" : "no"}">${
        p.losslessRecall ? "Possible" : "Impossible"
      }</span>
            </div>
            <div class="law-row">
              <span class="law-key">Exact parallel scan</span>
              <span class="law-val ${w.associativeScan ? "yes" : "no"}">${
        w.associativeScan ? "Yes" : "No (general)"
      }</span>
            </div>
            <div class="law-row">
              <span class="law-key">Order-sensitive update</span>
              <span class="law-val neutral">${w.nonCommutative ? "Yes" : "No"}</span>
            </div>
          </div>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Stage 2 Record Fields (Empty)</div>
          <div class="future-grid">
            <div class="future-pill"><strong>Shape</strong>Unassigned</div>
            <div class="future-pill"><strong>Retention</strong>Unassigned</div>
            <div class="future-pill"><strong>Coupling</strong>Unassigned</div>
            <div class="future-pill"><strong>Status</strong>Empty slot</div>
          </div>
        </div>
      `;

      dom.inspectorBody.querySelectorAll("[data-open-kind]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selection = {
            kind: btn.dataset.openKind,
            index: Number(btn.dataset.openVal),
          };
          syncUI();
        });
      });
    }
  }

  function renderUsedInMolecules(elementId) {
    const linked = molecules.filter((m) =>
      (m.coreElementIds || []).includes(elementId)
    );
    if (linked.length === 0) return "";
    return `
      <div class="insp-block">
        <div class="insp-block-label">Used In Architectures (Molecules)</div>
        ${linked
          .map(
            (m) => `
          <div class="axis-mini-card" style="cursor:default">
            <span class="axis-mini-top"><span>${escapeHtml(m.name)}</span><code>${escapeHtml(m.origin.split(" · ")[0])}</code></span>
            <pre class="insp-math" style="margin-top:6px; padding:6px 8px; font-size:10.5px">${escapeHtml(m.formula)}</pre>
            <span class="axis-mini-desc" style="margin-top:5px; line-height:1.45">${escapeHtml(m.summary)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderOverviewHtml() {
    const hasEntries = entries.length > 0;
    const kicker = hasEntries ? `Atlas Overview · ${entries.length} Indexed` : "Welcome · Stage 1";
    const title = hasEntries ? "Coordinate Map & Index" : "An Empty Map, Ready to Fill";
    const symList = entries.map((e) => `<code>${escapeHtml(e.symbol)}</code>`).join(", ");
    const desc = hasEntries
      ? `<strong>${entries.length}</strong> of ${schema.coordinates.validSlots} valid slots hold a founding primitive. Click any filled badge (${symList}) or axis header to inspect details.`
      : `Every cell on the left is intentionally blank. Before indexing individual models, this frame defines <strong>three complete, named axes</strong> so anyone can tell what belongs in any slot.`;

    return `
      <div>
        <div class="insp-kicker">${escapeHtml(kicker)}</div>
        <h2 class="insp-title">${escapeHtml(title)}</h2>
        <p class="insp-prose" style="margin-top:8px">
          ${desc}
        </p>
      </div>

      <div class="insp-block">
        <div class="insp-block-label">Explore the Three Axes</div>
        <div class="overview-steps">
          <button type="button" class="overview-btn" data-jump="period">
            <span class="overview-num">1</span>
            <div>
              <strong>Memory Growth · Rows (P0–P6)</strong>
              <span>How big memory gets as sequences get longer.</span>
            </div>
          </button>
          <button type="button" class="overview-btn" data-jump="write">
            <span class="overview-num">2</span>
            <div>
              <strong>Write Rule · Columns (W0–W4)</strong>
              <span>How new tokens combine with existing memory.</span>
            </div>
          </button>
          <button type="button" class="overview-btn" data-jump="read">
            <span class="overview-num">3</span>
            <div>
              <strong>Read Rule · Sub-slots (R0–R3)</strong>
              <span>How information is pulled back out of memory.</span>
            </div>
          </button>
          <button type="button" class="overview-btn" data-jump="boundary">
            <span class="overview-num">!</span>
            <div>
              <strong>Structural Boundaries</strong>
              <span>Hard limits on recall, ordering, and parallelism.</span>
            </div>
          </button>
        </div>
      </div>

      <div class="insp-block">
        <div class="insp-block-label">Coordinate Formula</div>
        <pre class="insp-math">Φ(M) = (π(M), ω(M), ρ(M))\n     ∈ {0..6} × {0..4} × {0..3}</pre>
        <p class="insp-prose" style="font-size:12px; color:var(--ink-muted)">
          ${entries.length} of ${schema.coordinates.validSlots} valid slots indexed (${schema.coordinates.statefulSlots} stateful + 4 in <code>P0·W0</code>; ${schema.coordinates.collapsedSlots} <code>≡W0</code> collapsed in <code>W1–W2</code>, ${schema.coordinates.impossibleSlots} <code>∅</code> impossible in <code>W3–W4</code>).
        </p>
      </div>
    `;
  }

  // Sync visual states to `state`
  function syncUI() {
    // Mode & Theme
    dom.html.dataset.mode = state.mode;
    dom.html.dataset.theme = state.theme;
    dom.btnModePlain.classList.toggle("active", state.mode === "plain");
    dom.btnModePlain.setAttribute("aria-pressed", String(state.mode === "plain"));
    dom.btnModeMath.classList.toggle("active", state.mode === "math");
    dom.btnModeMath.setAttribute("aria-pressed", String(state.mode === "math"));
    dom.themeIcon.innerHTML = state.theme === "dark" ? SUN_ICON : MOON_ICON;

    // Boundaries toggle
    dom.body.classList.toggle("show-boundaries", state.showBoundaries);
    dom.btnBoundaries.classList.toggle("active", state.showBoundaries);
    dom.btnBoundaries.setAttribute("aria-pressed", String(state.showBoundaries));

    // Readout filter chips
    dom.grid.classList.toggle("filter-read", state.readFilter !== null);
    dom.clearReadBtn.hidden = state.readFilter === null;
    dom.readLegend.querySelectorAll(".read-chip").forEach((chip) => {
      const idx = Number(chip.dataset.readIndex);
      const active = state.readFilter === idx;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    dom.grid.querySelectorAll(".micro-slot").forEach((slot) => {
      const idx = Number(slot.dataset.read);
      slot.classList.toggle("match-read", state.readFilter === idx);
    });

    // Clear previous selections
    dom.grid
      .querySelectorAll(".selected, .has-selected")
      .forEach((el) => el.classList.remove("selected", "has-selected"));
    dom.geoLegend
      .querySelectorAll(".selected")
      .forEach((el) => el.classList.remove("selected"));

    // Highlight active selection
    const sel = state.selection;
    if (sel?.kind === "period") {
      dom.grid
        .querySelector(`.row-header[data-period-index="${sel.index}"]`)
        ?.classList.add("selected");
    } else if (sel?.kind === "write") {
      dom.grid
        .querySelector(`.col-header[data-write-index="${sel.index}"]`)
        ?.classList.add("selected");
    } else if (sel?.kind === "boundary") {
      dom.grid
        .querySelectorAll(`[data-boundary-id="${sel.id}"]`)
        .forEach((el) => el.classList.add("selected"));
    } else if (sel?.kind === "geo") {
      dom.geoLegend
        .querySelector(`[data-geo-id="${sel.id}"]`)
        ?.classList.add("selected");
    } else if (sel?.kind === "slot") {
      dom.grid
        .querySelector(`.row-header[data-period-index="${sel.p}"]`)
        ?.classList.add("selected");
      dom.grid
        .querySelector(`.col-header[data-write-index="${sel.w}"]`)
        ?.classList.add("selected");
      dom.grid
        .querySelector(
          `.macro-cell[data-period-index="${sel.p}"][data-write-index="${sel.w}"]`
        )
        ?.classList.add("has-selected");
      dom.grid
        .querySelector(
          `.micro-slot[data-period="${sel.p}"][data-write="${sel.w}"][data-read="${sel.r}"]`
        )
        ?.classList.add("selected");
    }

    renderInspector();
  }

  // Guide Modal Population & Controls
  function populateGuide() {
    dom.guideProofList.innerHTML = schema.completenessNotes.proof
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    dom.guideLimitsList.innerHTML = schema.completenessNotes.limits
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
  }

  function openGuide() {
    dom.guideModal.hidden = false;
    dom.btnCloseGuide.focus();
  }

  function closeGuide() {
    dom.guideModal.hidden = true;
  }

  // Wire Controls
  function wireEvents() {
    dom.btnModePlain.addEventListener("click", () => {
      state.mode = "plain";
      savePref("tsa-mode", state.mode);
      syncUI();
    });

    dom.btnModeMath.addEventListener("click", () => {
      state.mode = "math";
      savePref("tsa-mode", state.mode);
      syncUI();
    });

    dom.btnBoundaries.addEventListener("click", () => {
      state.showBoundaries = !state.showBoundaries;
      savePref("tsa-boundaries", state.showBoundaries);
      syncUI();
    });

    dom.btnTheme.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      savePref("tsa-theme", state.theme);
      syncUI();
    });

    dom.clearReadBtn.addEventListener("click", () => {
      state.readFilter = null;
      if (state.selection?.kind === "read") state.selection = null;
      syncUI();
    });

    dom.btnGuide.addEventListener("click", openGuide);
    dom.btnCloseGuide.addEventListener("click", closeGuide);
    dom.guideModal.addEventListener("click", (ev) => {
      if (ev.target === dom.guideModal) closeGuide();
    });

    // Keyboard navigation
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (!dom.guideModal.hidden) {
          closeGuide();
          return;
        }
        state.readFilter = null;
        state.selection = null;
        syncUI();
        return;
      }

      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      if (ev.target.tagName === "INPUT" || ev.target.tagName === "TEXTAREA") return;

      if (ev.key === "?") {
        ev.preventDefault();
        dom.guideModal.hidden ? openGuide() : closeGuide();
        return;
      }
      if (!dom.guideModal.hidden) return;

      if (ev.key === "m" || ev.key === "M") {
        state.mode = state.mode === "plain" ? "math" : "plain";
        savePref("tsa-mode", state.mode);
        syncUI();
        return;
      }
      if (ev.key === "b" || ev.key === "B") {
        state.showBoundaries = !state.showBoundaries;
        savePref("tsa-boundaries", state.showBoundaries);
        syncUI();
        return;
      }
      if (ev.key === "t" || ev.key === "T") {
        state.theme = state.theme === "dark" ? "light" : "dark";
        savePref("tsa-theme", state.theme);
        syncUI();
        return;
      }
      if (["1", "2", "3", "4"].includes(ev.key)) {
        const idx = Number(ev.key) - 1;
        state.readFilter = state.readFilter === idx ? null : idx;
        state.selection = { kind: "read", index: idx };
        syncUI();
        return;
      }

      // Arrow-key movement across the 7×5×4 lattice
      const arrowMoves = {
        ArrowRight: () => {
          state.focusCoord.w = Math.min(writes.length - 1, state.focusCoord.w + 1);
        },
        ArrowLeft: () => {
          state.focusCoord.w = Math.max(0, state.focusCoord.w - 1);
        },
        ArrowDown: () => {
          state.focusCoord.p = Math.min(periods.length - 1, state.focusCoord.p + 1);
        },
        ArrowUp: () => {
          state.focusCoord.p = Math.max(0, state.focusCoord.p - 1);
        },
      };

      if (arrowMoves[ev.key]) {
        ev.preventDefault();
        arrowMoves[ev.key]();
        const { p, w, r } = state.focusCoord;
        state.selection = { kind: "slot", p, w, r };
        syncUI();
        const el = dom.grid.querySelector(
          `.micro-slot[data-period="${p}"][data-write="${w}"][data-read="${r}"]`
        );
        el?.focus();
      }
    });
  }

  // Init
  dom.slotCounter.textContent = `${schema.entries.length} / ${schema.coordinates.validSlots} valid slots indexed`;
  renderReadLegend();
  renderGeoLegend();
  renderGrid();
  populateGuide();
  wireEvents();
  syncUI();
})();
