(() => {
  "use strict";

  const schema = window.ATLAS_SCHEMA;
  if (!schema) {
    throw new Error("ATLAS_SCHEMA failed to load from data.js");
  }

  const { periods, writes, reads } = schema.stateAxes;
  const computeAxes = schema.computeAxes;
  const boundaries = schema.boundaries;
  const geometryTags = schema.geometryTags;
  const abstractionLevels = schema.abstractionLevels;
  const chemistryAnalogy = schema.chemistryAnalogy;
  const entries = schema.entries || [];
  const molecules = schema.molecules || [];

  const entryMap = new Map();
  let algorithmCount = 0;
  let realizationCount = 0;
  entries.forEach((e) => {
    entryMap.set(`${e.period}:${e.write}:${e.read}`, e);
    const algs = e.algorithms || [];
    algorithmCount += algs.length;
    algs.forEach((a) => {
      realizationCount += (a.realizations || []).length;
    });
  });

  const MOON_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const SUN_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`;

  const READ_COLOR_VARS = [
    { color: "var(--r0)", soft: "var(--r0-soft)" },
    { color: "var(--r1)", soft: "var(--r1-soft)" },
    { color: "var(--r2)", soft: "var(--r2-soft)" },
    { color: "var(--r3)", soft: "var(--r3-soft)" },
  ];

  const COMPUTE_COLOR_VARS = {
    A: { color: "var(--ca)", soft: "var(--ca-soft)" },
    B: { color: "var(--cb)", soft: "var(--cb-soft)" },
    D: { color: "var(--cd)", soft: "var(--cd-soft)" },
  };

  // Application state
  const state = {
    view: loadPref("uca-view", "state"), // 'state' | 'compute'
    mode: loadPref("uca-mode", "plain"), // 'plain' | 'math'
    theme: loadPref("uca-theme", "light"), // 'light' | 'dark'
    showBoundaries: loadPref("uca-boundaries", "true") !== "false",
    readFilter: null,
    computePair: "AB", // 'AB' | 'AD' | 'BD'
    n: 16384,
    d: 2048,
    showRefCurves: true,
    selection: null,
    focusCoord: { p: 1, w: 0, r: 0 },
  };

  const dom = {
    html: document.documentElement,
    body: document.body,
    grid: document.getElementById("atlasGrid"),
    readLegend: document.getElementById("readLegend"),
    computeLegend: document.getElementById("computeLegend"),
    geoLegend: document.getElementById("geoLegend"),
    clearReadBtn: document.getElementById("btnClearRead"),
    computeCanvasWrap: document.getElementById("computeCanvasWrap"),
    levelsStrip: document.getElementById("levelsStrip"),
    inspectorBody: document.getElementById("inspectorBody"),
    btnViewState: document.getElementById("btnViewState"),
    btnViewCompute: document.getElementById("btnViewCompute"),
    btnModePlain: document.getElementById("btnModePlain"),
    btnModeMath: document.getElementById("btnModeMath"),
    btnBoundaries: document.getElementById("btnBoundaries"),
    btnRefCurves: document.getElementById("btnRefCurves"),
    btnGuide: document.getElementById("btnGuide"),
    btnCloseGuide: document.getElementById("btnCloseGuide"),
    btnTheme: document.getElementById("btnTheme"),
    themeIcon: document.getElementById("themeIcon"),
    guideModal: document.getElementById("guideModal"),
    guideLevelsList: document.getElementById("guideLevelsList"),
    guideChemBody: document.querySelector("#guideChemTable tbody"),
    guideProofList: document.getElementById("guideProofList"),
    guideLimitsList: document.getElementById("guideLimitsList"),
    slotCounter: document.getElementById("slotCounter"),
  };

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
      // Ignore storage failures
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

  function fmtPow10(exp) {
    const sup = {
      "-": "⁻",
      0: "⁰",
      1: "¹",
      2: "²",
      3: "³",
      4: "⁴",
      5: "⁵",
      6: "⁶",
      7: "⁷",
      8: "⁸",
      9: "⁹",
    };
    const str = String(Math.round(exp))
      .split("")
      .map((ch) => sup[ch] || ch)
      .join("");
    return `10${str}`;
  }

  function fmtHumanN(n) {
    if (n >= 1048576) return "1M";
    if (n >= 1024) return `${n / 1024}k`;
    return String(n);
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
    const H = 92;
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

    const refPts = [];
    const mainPts = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const n = 1 + t * 63;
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
          <span>Illustrative shape (not to scale)</span>
          <span>1 → 64 tokens</span>
        </div>
      </div>
    `;
  }

  // Axis ranges for quantitative log-log Compute Canvas
  function getAxisDomain(axisId, n, d) {
    const logN = Math.log10(n);
    const logD = Math.log10(d);
    if (axisId === "A") {
      // Total arithmetic FLOPs: roughly from n*d to n^2*d + buffer
      const min = Math.floor(Math.max(4, logN + logD - 0.5));
      const max = Math.ceil(Math.max(min + 6, 2 * logN + logD + 0.5));
      return { min, max, label: "Arithmetic A · FLOPs / ops (log₁₀)", short: "A (FLOPs)" };
    }
    if (axisId === "B") {
      // Data movement bytes (BF16 = 2 bytes baseline): roughly n*d*2 to n^2*2
      const min = Math.floor(Math.max(3, logN + logD - 0.5));
      const max = Math.ceil(Math.max(min + 6, 2 * logN + logD + 0.5));
      return { min, max, label: "Bandwidth B · Bytes moved (log₁₀)", short: "B (Bytes)" };
    }
    // Depth D: 1 .. n sequential steps
    const min = 0;
    const max = Math.ceil(logN + 0.3);
    return { min, max, label: "Depth D · Sequential steps (log₁₀)", short: "D (Depth)" };
  }

  function renderComputeCanvas() {
    const pair = state.computePair;
    const xId = pair[0];
    const yId = pair[1];
    const n = state.n;
    const d = state.d;

    const xDom = getAxisDomain(xId, n, d);
    const yDom = getAxisDomain(yId, n, d);

    const W = 860;
    const H = 408;
    const padL = 74;
    const padR = 32;
    const padT = 28;
    const padB = 56;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const mapX = (logVal) => padL + ((logVal - xDom.min) / (xDom.max - xDom.min)) * pw;
    const mapY = (logVal) => padT + ph - ((logVal - yDom.min) / (yDom.max - yDom.min)) * ph;

    // Gridlines
    const xStep = Math.max(1, Math.ceil((xDom.max - xDom.min) / 8));
    const yStep = Math.max(1, Math.ceil((yDom.max - yDom.min) / 7));

    let gridSvg = "";
    for (let x = xDom.min; x <= xDom.max; x += xStep) {
      const px = mapX(x);
      gridSvg += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${padT + ph}" stroke="var(--border-hair)" stroke-width="1" />`;
      gridSvg += `<text x="${px.toFixed(1)}" y="${padT + ph + 18}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)" font-family="var(--font-mono)">${fmtPow10(x)}</text>`;
    }
    for (let y = yDom.min; y <= yDom.max; y += yStep) {
      const py = mapY(y);
      gridSvg += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${padL + pw}" y2="${py.toFixed(1)}" stroke="var(--border-hair)" stroke-width="1" />`;
      gridSvg += `<text x="${padL - 10}" y="${(py + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--ink-muted)" font-family="var(--font-mono)">${fmtPow10(y)}</text>`;
    }

    // Subtle symbolic reference curves / markers (toggleable)
    let refSvg = "";
    if (state.showRefCurves) {
      const lg = (v) => Math.log10(Math.max(1, v));
      if (pair === "AB") {
        // Constant arithmetic intensity diagonals: A / B = 1, 16, 256 FLOP/byte
        const intensities = [
          { ratio: 1, label: "1 FLOP/B (mem-bound)" },
          { ratio: 64, label: "64 FLOP/B" },
        ];
        intensities.forEach((it) => {
          const pts = [];
          for (let bExp = yDom.min; bExp <= yDom.max; bExp += 0.25) {
            const aExp = bExp + lg(it.ratio);
            if (aExp >= xDom.min && aExp <= xDom.max) {
              pts.push(`${mapX(aExp).toFixed(1)},${mapY(bExp).toFixed(1)}`);
            }
          }
          if (pts.length >= 2) {
            const last = pts[pts.length - 1].split(",");
            refSvg += `<polyline points="${pts.join(" ")}" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.7" />`;
            refSvg += `<text x="${Number(last[0]) - 6}" y="${Number(last[1]) - 6}" text-anchor="end" font-size="9.5" fill="var(--ink-muted)" font-family="var(--font-mono)">${it.label}</text>`;
          }
        });
      } else {
        // Horizontal reference depths: D = O(1), O(log2 n), O(n)
        const lines = [
          { y: 0, label: "D = O(1) pointwise" },
          { y: lg(Math.log2(n)), label: `D = O(log₂ n) ≈ ${Math.round(Math.log2(n))} steps` },
          { y: lg(n), label: `D = O(n) = ${fmtHumanN(n)} seq steps` },
        ];
        lines.forEach((ln) => {
          if (ln.y >= yDom.min && ln.y <= yDom.max) {
            const py = mapY(ln.y);
            const rightAlign = ln.y === 0;
            refSvg += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${padL + pw}" y2="${py.toFixed(1)}" stroke="var(--cd)" stroke-width="1.15" stroke-dasharray="5 5" opacity="0.48" />`;
            refSvg += `<text x="${rightAlign ? padL + pw - 8 : padL + 8}" y="${Math.max(padT + 12, py - 6).toFixed(1)}" text-anchor="${rightAlign ? "end" : "start"}" font-size="9.5" fill="var(--cd)" font-family="var(--font-mono)" opacity="0.88">${ln.label}</text>`;
          }
        });
      }

      // Vertical reference markers for O(n·d²), O(n²·d) when A or B is X-axis
      const xRefs =
        xId === "A"
          ? [
              { x: lg(n * d), label: "O(nd)" },
              { x: lg(n * d * d), label: "O(nd²)" },
              { x: lg(n * n * d), label: "O(n²d)" },
            ]
          : [
              { x: lg(2 * n * d), label: "O(nd)" },
              { x: lg(2 * n * n), label: "O(n²)" },
              { x: lg(2 * n * d * d), label: "O(nd²)" },
            ];
      xRefs.forEach((xr) => {
        if (xr.x >= xDom.min && xr.x <= xDom.max) {
          const px = mapX(xr.x);
          refSvg += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${padT + ph}" stroke="var(--ca)" stroke-width="1.0" stroke-dasharray="3 4" opacity="0.34" />`;
          refSvg += `<text x="${px.toFixed(1)}" y="${padT - 8}" text-anchor="middle" font-size="9.5" fill="var(--ca)" font-family="var(--font-mono)" opacity="0.82">${xr.label}</text>`;
        }
      });
    }

    // Empty state centered cleanly inside the plot frame
    const cx = padL + pw / 2;
    const cy = padT + ph / 2;
    const emptySvg =
      algorithmCount === 0
        ? `
          <g>
            <rect x="${(cx - 270).toFixed(1)}" y="${(cy - 36).toFixed(1)}" width="540" height="72" rx="10"
              fill="var(--bg-surface)" fill-opacity="1" stroke="var(--border-soft)" stroke-dasharray="4 4" stroke-width="1.2" />
            <text x="${cx.toFixed(1)}" y="${(cy - 8).toFixed(1)}" text-anchor="middle"
              font-family="var(--font-display)" font-size="16" font-weight="600" fill="var(--ink-primary)">
              Blank Compute Canvas · 0 algorithms plotted
            </text>
            <text x="${cx.toFixed(1)}" y="${(cy + 15).toFixed(1)}" text-anchor="middle"
              font-family="var(--font-sans)" font-size="11.5" fill="var(--ink-muted)">
              Add a Primitive + Algorithm (allotrope) to plot quantitative (A, B, D) positions &amp; Pareto frontier.
            </text>
          </g>
        `
        : "";

    // Pareto better-corner hint
    const cornerSvg = `
      <text x="${padL + 10}" y="${padT + ph - 10}" font-family="var(--font-mono)" font-size="9.5" fill="var(--r1)" font-weight="600" opacity="0.82">
        ↙ Pareto optimum (lower ${xId} &amp; lower ${yId})
      </text>
    `;

    dom.computeCanvasWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Quantitative log-log compute plot: ${escapeHtml(xDom.label)} versus ${escapeHtml(yDom.label)}">
        <rect x="${padL}" y="${padT}" width="${pw}" height="${ph}" rx="4" fill="var(--bg-surface)" stroke="var(--border-soft)" stroke-width="1" />
        ${gridSvg}
        ${refSvg}
        ${cornerSvg}
        ${emptySvg}
        <!-- Axis titles -->
        <text x="${(padL + pw / 2).toFixed(1)}" y="${H - 14}" text-anchor="middle"
          font-family="var(--font-sans)" font-size="12" font-weight="600" fill="var(--ink-secondary)">
          ${escapeHtml(xDom.label)}  ·  n = ${fmtHumanN(n)}, d = ${d}
        </text>
        <text transform="translate(19 ${(padT + ph / 2).toFixed(1)}) rotate(-90)" text-anchor="middle"
          font-family="var(--font-sans)" font-size="12" font-weight="600" fill="var(--ink-secondary)">
          ${escapeHtml(yDom.label)}
        </text>
      </svg>
    `;
  }

  function renderComputeLegend() {
    dom.computeLegend.innerHTML = "";
    computeAxes.forEach((ax) => {
      const clr = COMPUTE_COLOR_VARS[ax.id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "read-chip";
      btn.dataset.computeId = ax.id;
      btn.style.setProperty("--chip-color", clr.color);
      btn.style.setProperty("--chip-soft", clr.soft);
      btn.innerHTML = `
        <span class="chip-swatch" aria-hidden="true"></span>
        <span class="chip-id">${escapeHtml(ax.id)}</span>
        <span class="chip-name">${escapeHtml(ax.name)}</span>
        <span class="chip-cue">${escapeHtml(ax.unit)}</span>
      `;
      btn.addEventListener("click", () => {
        state.selection = { kind: "computeAxis", id: ax.id };
        syncUI();
      });
      dom.computeLegend.appendChild(btn);
    });
  }

  function renderLevelsStrip() {
    dom.levelsStrip.innerHTML = "";
    abstractionLevels.forEach((lvl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "level-card";
      btn.dataset.levelId = lvl.id;
      btn.innerHTML = `
        <div class="level-head">
          <span class="level-badge">Level ${lvl.level}</span>
          <span class="level-analogy">${escapeHtml(lvl.analogy)}</span>
        </div>
        <div class="level-title">${escapeHtml(lvl.title)}</div>
        <p class="level-desc">${escapeHtml(lvl.plain)}</p>
      `;
      btn.addEventListener("click", () => {
        state.selection = { kind: "level", id: lvl.id };
        syncUI();
      });
      dom.levelsStrip.appendChild(btn);
    });
  }

  function renderReadLegend() {
    dom.readLegend.innerHTML = "";
    reads.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "read-chip";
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
        state.readFilter = state.readFilter === r.index ? null : r.index;
        state.selection = { kind: "read", index: r.index };
        syncUI();
      });
      dom.readLegend.appendChild(btn);
    });
  }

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

  function renderGrid() {
    dom.grid.innerHTML = "";

    const superCorner = document.createElement("div");
    superCorner.className = "corner-super";
    superCorner.innerHTML = `
      <span class="axis-tag">State Atlas · P × W × R</span>
      <span class="axis-direction">7 rows × 5 cols × 4 reads</span>
    `;
    dom.grid.appendChild(superCorner);

    [
      { cls: "raw", label: "W0 · Raw Storage" },
      { cls: "affine", label: "W1–W3 · Affine & Parallel-Scan Capable" },
      { cls: "nonlinear", label: "W4 · Arbitrary" },
    ].forEach((g) => {
      const el = document.createElement("div");
      el.className = `col-super ${g.cls}`;
      el.textContent = g.label;
      dom.grid.appendChild(el);
    });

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

    periods.forEach((p) => {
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
            ? `${p.id} · ${w.id} · ${r.id} — ${entry.name}`
            : isCollapsed
            ? `${p.id} · ${w.id} · ${r.id} — Redundant / collapsed to W0 under ω = min`
            : isImpossible
            ? `${p.id} · ${w.id} · ${r.id} — Strictly impossible (∅ on terminal object {•})`
            : `${p.id} · ${w.id} · ${r.id} — ${p.name} / ${w.name} / ${r.name} (Empty)`;

          slot.addEventListener("click", () => {
            state.focusCoord = { p: p.index, w: w.index, r: r.index };
            state.selection = { kind: "slot", p: p.index, w: w.index, r: r.index };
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

    const vBar = document.createElement("div");
    vBar.className = "v-boundary-bar";
    const orderB = boundaries.find((b) => b.id === "order-matters");
    const scanB = boundaries.find((b) => b.id === "parallel-scan");
    vBar.innerHTML = `
      <div class="vb-pill-wrap order">
        <button type="button" class="vb-pill order" data-boundary-id="${escapeHtml(orderB.id)}">
          <span>┆</span><span>Order matters →</span>
        </button>
      </div>
      <div class="vb-pill-wrap scan">
        <button type="button" class="vb-pill scan" data-boundary-id="${escapeHtml(scanB.id)}">
          <span>┆</span><span>Sequential only →</span>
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

  // Unified Inspector Drawer (shared by both State and Compute views)
  function renderInspector() {
    const sel = state.selection;
    if (!sel) {
      dom.inspectorBody.innerHTML = renderOverviewHtml();
      dom.inspectorBody.querySelectorAll("[data-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const t = btn.dataset.jump;
          if (t === "period") {
            state.view = "state";
            state.selection = { kind: "period", index: 1 };
          } else if (t === "write") {
            state.view = "state";
            state.selection = { kind: "write", index: 3 };
          } else if (t === "compute") {
            state.view = "compute";
            state.selection = { kind: "computeAxis", id: "A" };
          } else if (t === "levels") {
            state.selection = { kind: "level", id: "algorithm" };
          }
          syncUI();
        });
      });
      return;
    }

    if (sel.kind === "period") {
      const p = periods[sel.index];
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">State Atlas · Axis 1 (Row)</div>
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
              <span class="law-val ${p.losslessRecall ? "yes" : "no"}">${p.losslessRecall ? "Possible" : "Impossible"}</span>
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
          <div class="insp-kicker">State Atlas · Axis 2 (Column)</div>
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
              <span class="law-val ${w.associativeScan ? "yes" : "no"}">${w.associativeScan ? "Yes" : "No (general)"}</span>
            </div>
            <div class="law-row">
              <span class="law-key">Order-sensitive (non-abelian)</span>
              <span class="law-val neutral">${w.nonCommutative ? "Yes (necessary, not sufficient)" : "No"}</span>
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
          <div class="insp-kicker">State Atlas · Axis 3 (Sub-slot)</div>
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
      `;
      return;
    }

    if (sel.kind === "computeAxis") {
      const ax = computeAxes.find((c) => c.id === sel.id);
      const clr = COMPUTE_COLOR_VARS[ax.id];
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Compute Atlas · Quantitative Axis</div>
          <div class="insp-coord" style="margin-top:8px; color:${clr.color}; background:${clr.soft}">${escapeHtml(ax.id)} · ${escapeHtml(ax.unit)}</div>
          <h2 class="insp-title">${escapeHtml(ax.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(ax.shortCue)}</p>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">In Plain English</div>
          <p class="insp-prose">${escapeHtml(ax.plainSummary)}</p>
          <p class="insp-analogy">${escapeHtml(ax.analogy)}</p>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">Formal Expression</div>
          <pre class="insp-math">${escapeHtml(ax.mathDefinition)}</pre>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">Level Ownership</div>
          <p class="insp-caveat">
            <strong>${escapeHtml(ax.id)}</strong> belongs to <strong>Level 2 · Algorithm (Allotrope)</strong>, not the Primitive itself — so naive attention and FlashAttention share one element while occupying different points in <code>(A, B, D)</code>.
          </p>
        </div>
      `;
      return;
    }

    if (sel.kind === "level") {
      const lvl = abstractionLevels.find((l) => l.id === sel.id);
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Abstraction Level ${lvl.level} · ${escapeHtml(lvl.analogy)}</div>
          <h2 class="insp-title">${escapeHtml(lvl.title)}</h2>
          <p class="insp-subtitle">One unified schema, three separated layers.</p>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">What Belongs Here</div>
          <p class="insp-prose">${escapeHtml(lvl.plain)}</p>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">Schema Fields</div>
          <pre class="insp-math">${escapeHtml(lvl.fields.join(" · "))}</pre>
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
          <div class="insp-kicker">State Shape Tag</div>
          <div class="insp-coord" style="margin-top:8px">${escapeHtml(g.id)} · ${escapeHtml(g.scaling)}</div>
          <h2 class="insp-title">${escapeHtml(g.name)}</h2>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">In Plain English</div>
          <p class="insp-prose">${escapeHtml(g.plain)}</p>
        </div>
      `;
      return;
    }

    if (sel.kind === "slot") {
      const p = periods[sel.p];
      const w = writes[sel.w];
      const r = reads[sel.r];
      const clr = READ_COLOR_VARS[r.index];
      const isCollapsed = p.index === 0 && (w.index === 1 || w.index === 2);
      const isImpossible = p.index === 0 && (w.index === 3 || w.index === 4);

      if (isCollapsed) {
        dom.inspectorBody.innerHTML = `
          <div>
            <div class="insp-kicker">Collapsed Coordinate · ≡ W0</div>
            <div class="insp-coord" style="margin-top:8px">${escapeHtml(p.id)} · ${escapeHtml(w.id)} · ${escapeHtml(r.id)}</div>
            <h2 class="insp-title">Collapsed to ${escapeHtml(p.id)} · W0 · ${escapeHtml(r.id)}</h2>
            <p class="insp-subtitle">Redundant under minimal-precedence classification.</p>
          </div>
          <div class="insp-block">
            <div class="insp-block-label">Exact Mathematical Reason</div>
            <p class="insp-prose">
              At zero bits (<code>|S| = 1</code>, the terminal object <code>{•}</code> or <code>ℝ⁰ = {0}</code>), the unique map <code>W(•, x) = •</code> trivially satisfies <code>W1</code> and <code>W2</code> — so it is already claimed by <strong>W0</strong> first under <code>ω = min</code>.
            </p>
          </div>
        `;
        return;
      }

      if (isImpossible) {
        dom.inspectorBody.innerHTML = `
          <div>
            <div class="insp-kicker">Strictly Impossible · ∅</div>
            <div class="insp-coord" style="margin-top:8px; color:var(--b-recall); background:var(--b-recall-bg)">${escapeHtml(p.id)} · ${escapeHtml(w.id)} · ${escapeHtml(r.id)}</div>
            <h2 class="insp-title">Strictly Empty (∅)</h2>
            <p class="insp-subtitle">Cannot exist on a 1-element state space.</p>
          </div>
          <div class="insp-block">
            <div class="insp-block-label">Exact Mathematical Reason</div>
            <p class="insp-prose">
              ${
                w.index === 3
                  ? "A 1-element state space has only one endomorphism, so non-commutativity (<code>[A(x), A(x')] ≠ 0</code>) can never hold."
                  : "<code>W4</code> contains only maps strictly outside <code>W0–W3</code>, so it is empty on a 1-element state space."
              }
            </p>
          </div>
        `;
        return;
      }

      // Unified 3-level empty-slot inspector template (ready for Primitive + Algorithm + Realization)
      const sentence = buildSlotSentence(p, w, r);
      dom.inspectorBody.innerHTML = `
        <div>
          <div class="insp-kicker">Unified Slot · Empty Frame</div>
          <div class="insp-coord" style="margin-top:8px">
            <span>${escapeHtml(p.id)}</span>
            <span style="opacity:0.4">·</span>
            <span>${escapeHtml(w.id)}</span>
            <span style="opacity:0.4">·</span>
            <span style="color:${clr.color}">${escapeHtml(r.id)}</span>
            <span style="opacity:0.35">⊕</span>
            <span style="color:var(--ink-muted)">(A, B, D)</span>
          </div>
          <h2 class="insp-title">${escapeHtml(p.name)} / ${escapeHtml(w.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(r.name)} readout</p>
          <div class="insp-empty-badge" style="margin-top:10px">○ Empty slot · Ready to populate</div>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Level 1 · Primitive (Element + Isotopes)</div>
          <p class="insp-prose">${escapeHtml(sentence)}</p>
          <div class="law-list">
            <div class="law-row">
              <span class="law-key">Lossless exact recall</span>
              <span class="law-val ${p.losslessRecall ? "yes" : "no"}">${p.losslessRecall ? "Possible" : "Impossible"}</span>
            </div>
            <div class="law-row">
              <span class="law-key">Exact parallel scan</span>
              <span class="law-val ${w.associativeScan ? "yes" : "no"}">${w.associativeScan ? "Yes" : "No (general)"}</span>
            </div>
            <div class="law-row">
              <span class="law-key">Order-sensitive</span>
              <span class="law-val neutral">${w.nonCommutative ? "Yes (necessary)" : "No"}</span>
            </div>
          </div>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Level 2 · Algorithm (Allotropes · A × B × D)</div>
          <div class="future-grid">
            <div class="future-pill"><strong>A · Arithmetic</strong>Unpopulated</div>
            <div class="future-pill"><strong>B · Bandwidth</strong>Unpopulated</div>
            <div class="future-pill"><strong>D · Depth</strong>Unpopulated</div>
            <div class="future-pill"><strong>Strategy</strong>None yet</div>
          </div>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Level 3 · Realization (Measured Properties)</div>
          <div class="level-slot-box">
            <strong>Hardware / Precision / Empirical Metrics</strong>
            No measured runs attached (throughput, latency, energy on RTX 5090, H100, Sapphire, CPU, etc.).
          </div>
        </div>
      `;
    }
  }

  function renderOverviewHtml() {
    return `
      <div>
        <div class="insp-kicker">Unified Computational Atlas · v0.3.0</div>
        <h2 class="insp-title">A Clean Dual-Atlas Frame</h2>
        <p class="insp-prose" style="margin-top:8px">
          Starting fresh with <strong>one schema, two linked views, and three levels of abstraction</strong>. Both views open this exact same inspector.
        </p>
      </div>

      <div class="insp-block">
        <div class="insp-block-label">Master Mapping</div>
        <pre class="insp-math">M ↦ (P, W, R)_State ⊕ (A, B, D)_Compute</pre>
        <p class="insp-prose" style="font-size:12px; color:var(--ink-muted)">
          ${entries.length} / ${schema.mapping.validSlots} primitives · ${algorithmCount} algorithms · ${realizationCount} realizations
        </p>
      </div>

      <div class="insp-block">
        <div class="insp-block-label">Explore</div>
        <div class="overview-steps">
          <button type="button" class="overview-btn" data-jump="period">
            <span class="overview-num">P</span>
            <div>
              <strong>State · Memory Growth (P0–P6)</strong>
              <span>Disjoint filtration Pᵢ = Cᵢ \ Cᵢ₋₁ up to Super-Quasilinear.</span>
            </div>
          </button>
          <button type="button" class="overview-btn" data-jump="write">
            <span class="overview-num">W</span>
            <div>
              <strong>State · Write Algebra (W0–W4)</strong>
              <span>No mixing → affine LTV → non-commutative → nonlinear.</span>
            </div>
          </button>
          <button type="button" class="overview-btn" data-jump="compute">
            <span class="overview-num">A</span>
            <div>
              <strong>Compute · Quantitative (A × B × D)</strong>
              <span>Switch to log-log resource view (Arithmetic, Bandwidth, Depth).</span>
            </div>
          </button>
          <button type="button" class="overview-btn" data-jump="levels">
            <span class="overview-num">3</span>
            <div>
              <strong>3-Level Separation</strong>
              <span>Primitive (Element) → Algorithm (Allotrope) → Realization.</span>
            </div>
          </button>
        </div>
      </div>
    `;
  }

  function syncUI() {
    dom.html.dataset.view = state.view;
    dom.html.dataset.mode = state.mode;
    dom.html.dataset.theme = state.theme;

    dom.btnViewState.classList.toggle("active", state.view === "state");
    dom.btnViewState.setAttribute("aria-pressed", String(state.view === "state"));
    dom.btnViewCompute.classList.toggle("active", state.view === "compute");
    dom.btnViewCompute.setAttribute("aria-pressed", String(state.view === "compute"));

    dom.btnModePlain.classList.toggle("active", state.mode === "plain");
    dom.btnModePlain.setAttribute("aria-pressed", String(state.mode === "plain"));
    dom.btnModeMath.classList.toggle("active", state.mode === "math");
    dom.btnModeMath.setAttribute("aria-pressed", String(state.mode === "math"));
    dom.themeIcon.innerHTML = state.theme === "dark" ? SUN_ICON : MOON_ICON;

    dom.body.classList.toggle("show-boundaries", state.showBoundaries);
    dom.btnBoundaries.classList.toggle("active", state.showBoundaries);
    dom.btnBoundaries.setAttribute("aria-pressed", String(state.showBoundaries));

    dom.btnRefCurves.classList.toggle("active", state.showRefCurves);
    dom.btnRefCurves.setAttribute("aria-pressed", String(state.showRefCurves));

    // Active compute toolbar buttons
    document.querySelectorAll("[data-pair]").forEach((b) => {
      b.classList.toggle("active", b.dataset.pair === state.computePair);
    });
    document.querySelectorAll("[data-n]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.n) === state.n);
    });
    document.querySelectorAll("[data-d]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.d) === state.d);
    });

    // Read filter state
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
    document
      .querySelectorAll(".selected, .has-selected")
      .forEach((el) => el.classList.remove("selected", "has-selected"));

    const sel = state.selection;
    if (sel?.kind === "period") {
      dom.grid
        .querySelector(`.row-header[data-period-index="${sel.index}"]`)
        ?.classList.add("selected");
    } else if (sel?.kind === "write") {
      dom.grid
        .querySelector(`.col-header[data-write-index="${sel.index}"]`)
        ?.classList.add("selected");
    } else if (sel?.kind === "computeAxis") {
      dom.computeLegend
        .querySelector(`[data-compute-id="${sel.id}"]`)
        ?.classList.add("active");
    } else if (sel?.kind === "level") {
      dom.levelsStrip
        .querySelector(`[data-level-id="${sel.id}"]`)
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
        .querySelector(`.macro-cell[data-period-index="${sel.p}"][data-write-index="${sel.w}"]`)
        ?.classList.add("has-selected");
      dom.grid
        .querySelector(`.micro-slot[data-period="${sel.p}"][data-write="${sel.w}"][data-read="${sel.r}"]`)
        ?.classList.add("selected");
    }

    if (sel?.kind !== "computeAxis") {
      dom.computeLegend
        .querySelectorAll(".read-chip.active")
        .forEach((el) => el.classList.remove("active"));
    }

    renderComputeCanvas();
    renderInspector();
  }

  function populateGuide() {
    dom.guideLevelsList.innerHTML = abstractionLevels
      .map(
        (lvl) => `
      <div class="guide-step">
        <span class="step-num">${lvl.level}</span>
        <div>
          <strong>${escapeHtml(lvl.title)} — <em>${escapeHtml(lvl.analogy)}</em></strong>
          <p>${escapeHtml(lvl.plain)}</p>
        </div>
      </div>`
      )
      .join("");

    dom.guideChemBody.innerHTML = chemistryAnalogy
      .map(
        (row) => `
      <tr>
        <td><strong>${escapeHtml(row.term)}</strong></td>
        <td>${escapeHtml(row.meaning)}</td>
        <td><code>${escapeHtml(row.level)}</code></td>
      </tr>`
      )
      .join("");

    dom.guideProofList.innerHTML = schema.completenessNotes.proof
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    dom.guideLimitsList.innerHTML = schema.completenessNotes.limits
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
  }

  function wireEvents() {
    dom.btnViewState.addEventListener("click", () => {
      state.view = "state";
      savePref("uca-view", state.view);
      syncUI();
    });
    dom.btnViewCompute.addEventListener("click", () => {
      state.view = "compute";
      savePref("uca-view", state.view);
      syncUI();
    });

    dom.btnModePlain.addEventListener("click", () => {
      state.mode = "plain";
      savePref("uca-mode", state.mode);
      syncUI();
    });
    dom.btnModeMath.addEventListener("click", () => {
      state.mode = "math";
      savePref("uca-mode", state.mode);
      syncUI();
    });

    dom.btnBoundaries.addEventListener("click", () => {
      state.showBoundaries = !state.showBoundaries;
      savePref("uca-boundaries", state.showBoundaries);
      syncUI();
    });

    dom.btnRefCurves.addEventListener("click", () => {
      state.showRefCurves = !state.showRefCurves;
      syncUI();
    });

    document.querySelectorAll("[data-pair]").forEach((b) => {
      b.addEventListener("click", () => {
        state.computePair = b.dataset.pair;
        syncUI();
      });
    });
    document.querySelectorAll("[data-n]").forEach((b) => {
      b.addEventListener("click", () => {
        state.n = Number(b.dataset.n);
        syncUI();
      });
    });
    document.querySelectorAll("[data-d]").forEach((b) => {
      b.addEventListener("click", () => {
        state.d = Number(b.dataset.d);
        syncUI();
      });
    });

    dom.btnTheme.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      savePref("uca-theme", state.theme);
      syncUI();
    });

    dom.clearReadBtn.addEventListener("click", () => {
      state.readFilter = null;
      if (state.selection?.kind === "read") state.selection = null;
      syncUI();
    });

    dom.btnGuide.addEventListener("click", () => {
      dom.guideModal.hidden = false;
      dom.btnCloseGuide.focus();
    });
    dom.btnCloseGuide.addEventListener("click", () => {
      dom.guideModal.hidden = true;
    });
    dom.guideModal.addEventListener("click", (ev) => {
      if (ev.target === dom.guideModal) dom.guideModal.hidden = true;
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (!dom.guideModal.hidden) {
          dom.guideModal.hidden = true;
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
        dom.guideModal.hidden = !dom.guideModal.hidden;
        return;
      }
      if (!dom.guideModal.hidden) return;

      if (ev.key === "v" || ev.key === "V") {
        state.view = state.view === "state" ? "compute" : "state";
        savePref("uca-view", state.view);
        syncUI();
        return;
      }
      if (ev.key === "m" || ev.key === "M") {
        state.mode = state.mode === "plain" ? "math" : "plain";
        savePref("uca-mode", state.mode);
        syncUI();
        return;
      }
      if (ev.key === "b" || ev.key === "B") {
        state.showBoundaries = !state.showBoundaries;
        savePref("uca-boundaries", state.showBoundaries);
        syncUI();
        return;
      }
      if (ev.key === "t" || ev.key === "T") {
        state.theme = state.theme === "dark" ? "light" : "dark";
        savePref("uca-theme", state.theme);
        syncUI();
        return;
      }
      if (state.view === "state" && ["1", "2", "3", "4"].includes(ev.key)) {
        const idx = Number(ev.key) - 1;
        state.readFilter = state.readFilter === idx ? null : idx;
        state.selection = { kind: "read", index: idx };
        syncUI();
        return;
      }

      if (state.view === "state") {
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
          dom.grid
            .querySelector(`.micro-slot[data-period="${p}"][data-write="${w}"][data-read="${r}"]`)
            ?.focus();
        }
      }
    });
  }

  dom.slotCounter.textContent = `${entries.length} / ${schema.mapping.validSlots} primitives indexed`;
  renderReadLegend();
  renderComputeLegend();
  renderGeoLegend();
  renderLevelsStrip();
  renderGrid();
  populateGuide();
  wireEvents();
  syncUI();
})();
