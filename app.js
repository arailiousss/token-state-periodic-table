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
    moleculeFilter: null,
    computePair: "AB", // 'AB' | 'AD' | 'BD'
    n: 16384,
    d: 2048,
    showRefCurves: true,
    selection: null,
    focusCoord: { p: 4, w: 0, r: 1 },
  };

  const dom = {
    html: document.documentElement,
    body: document.body,
    sixAxisBar: document.getElementById("sixAxisBar"),
    grid: document.getElementById("atlasGrid"),
    readLegend: document.getElementById("readLegend"),
    moleculeLegend: document.getElementById("moleculeLegend"),
    geoLegend: document.getElementById("geoLegend"),
    clearReadBtn: document.getElementById("btnClearRead"),
    computeCanvasWrap: document.getElementById("computeCanvasWrap"),
    computeSummary: document.getElementById("computeSummary"),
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
    guideSixAxesBody: document.querySelector("#guideSixAxesTable tbody"),
    guideLevelsList: document.getElementById("guideLevelsList"),
    guideChemBody: document.querySelector("#guideChemTable tbody"),
    guideProofList: document.getElementById("guideProofList"),
    guideLimitsList: document.getElementById("guideLimitsList"),
    slotCounter: document.getElementById("slotCounter"),
  };

  const SIX_AXES = [
    {
      id: "P",
      group: "state",
      name: "State Growth",
      plainSub: "How much memory it keeps",
      mathSub: "Pᵢ = Cᵢ \\ Cᵢ₋₁",
      question: "How fast does memory grow as the input gets longer?",
      color: "var(--r0)",
      soft: "var(--r0-soft)",
      jump: { kind: "period", index: 1 },
    },
    {
      id: "W",
      group: "state",
      name: "Write Algebra",
      plainSub: "How new tokens update it",
      mathSub: "sₜ = W(sₜ₋₁, xₜ)",
      question: "What kind of rule updates memory when each new token arrives?",
      color: "var(--r2)",
      soft: "var(--r2-soft)",
      jump: { kind: "write", index: 3 },
    },
    {
      id: "R",
      group: "state",
      name: "Read Algebra",
      plainSub: "How answers are read out",
      mathSub: "yₜ = R(sₜ, qₜ)",
      question: "How does the model pull information back out of memory?",
      color: "var(--r1)",
      soft: "var(--r1-soft)",
      jump: { kind: "read", index: 0 },
    },
    {
      id: "A",
      group: "compute",
      name: "Arithmetic Work",
      plainSub: "How much math it runs",
      mathSub: "A(n, d; alg)",
      question: "How many total math operations does an algorithm perform?",
      color: "var(--ca)",
      soft: "var(--ca-soft)",
      jump: { kind: "computeAxis", id: "A" },
    },
    {
      id: "B",
      group: "compute",
      name: "Data Movement",
      plainSub: "How many bytes move",
      mathSub: "B(n, d, b; alg)",
      question: "How much data must travel between slow memory and compute?",
      color: "var(--cb)",
      soft: "var(--cb-soft)",
      jump: { kind: "computeAxis", id: "B" },
    },
    {
      id: "D",
      group: "compute",
      name: "Dependency Depth",
      plainSub: "Longest wait chain",
      mathSub: "D(n; alg)",
      question: "How many steps must wait in line even with infinite hardware?",
      color: "var(--cd)",
      soft: "var(--cd-soft)",
      jump: { kind: "computeAxis", id: "D" },
    },
  ];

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

  function fmtPlainTick(axisId, exp) {
    const val = Math.pow(10, Math.round(exp));
    if (axisId === "B") {
      if (val >= 1e15) return `${+(val / 1e15).toPrecision(2)} PB`;
      if (val >= 1e12) return `${+(val / 1e12).toPrecision(2)} TB`;
      if (val >= 1e9) return `${+(val / 1e9).toPrecision(2)} GB`;
      if (val >= 1e6) return `${+(val / 1e6).toPrecision(2)} MB`;
      if (val >= 1e3) return `${+(val / 1e3).toPrecision(2)} KB`;
      return `${Math.round(val)} B`;
    }
    if (val >= 1e15) return `${+(val / 1e15).toPrecision(2)}P`;
    if (val >= 1e12) return `${+(val / 1e12).toPrecision(2)}T`;
    if (val >= 1e9) return `${+(val / 1e9).toPrecision(2)}B`;
    if (val >= 1e6) return `${+(val / 1e6).toPrecision(2)}M`;
    if (val >= 1e3) return `${+(val / 1e3).toPrecision(2)}k`;
    return `${Math.round(val)}`;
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

  function fmtValHuman(axisId, val) {
    if (axisId === "B") {
      if (val >= 1e12) return `${(val / 1e12).toFixed(val >= 1e13 ? 0 : 1)} TB`;
      if (val >= 1e9) return `${(val / 1e9).toFixed(val >= 1e10 ? 0 : 1)} GB`;
      if (val >= 1e6) return `${(val / 1e6).toFixed(val >= 1e7 ? 0 : 1)} MB`;
      if (val >= 1e3) return `${(val / 1e3).toFixed(0)} KB`;
      return `${Math.round(val)} B`;
    }
    if (axisId === "D") {
      if (val >= 1e6) return `${(val / 1e6).toFixed(1)}M`;
      if (val >= 1e3) return `${(val / 1e3).toFixed(val >= 1e4 ? 0 : 1)}k`;
      return `${Math.round(val)}`;
    }
    if (val >= 1e12) return `${(val / 1e12).toFixed(val >= 1e13 ? 0 : 2)}T`;
    if (val >= 1e9) return `${(val / 1e9).toFixed(val >= 1e10 ? 0 : 1)}B`;
    if (val >= 1e6) return `${(val / 1e6).toFixed(val >= 1e7 ? 0 : 1)}M`;
    if (val >= 1e3) return `${(val / 1e3).toFixed(0)}k`;
    return `${Math.round(val)}`;
  }

  function evalCostTerms(terms = {}, n, d) {
    return (
      (terms.n2d || 0) * n * n * d +
      (terms.nd2 || 0) * n * d * d +
      (terms.n2 || 0) * n * n +
      (terms.d2 || 0) * d * d +
      (terms.nd || 0) * n * d +
      (terms.n || 0) * n +
      (terms.d || 0) * d +
      (terms.c || 0)
    );
  }

  function evalDepth(depth, n) {
    if (!depth) return 1;
    if (depth.kind === "n") return n;
    if (depth.kind === "n_over_c") return Math.max(1, Math.ceil(n / (depth.chunk || 64)));
    if (depth.kind === "log2n") return Math.max(1, Math.ceil(Math.log2(n)));
    return 1;
  }

  function collectPlottedPoints(n, d) {
    const pts = [];
    entries.forEach((e) => {
      (e.algorithms || []).forEach((alg) => {
        pts.push({
          entry: e,
          alg,
          A: Math.max(1, evalCostTerms(alg.arithmetic?.terms, n, d)),
          B: Math.max(1, evalCostTerms(alg.bandwidth?.terms, n, d)),
          D: Math.max(1, evalDepth(alg.depth, n)),
        });
      });
    });
    return pts;
  }

  // Axis ranges for quantitative log-log Compute Canvas
  function getAxisDomain(axisId, n, d, pts = []) {
    const logN = Math.log10(n);
    const logD = Math.log10(d);
    const isPlain = state.mode === "plain";
    let min;
    let max;
    if (axisId === "A") {
      min = Math.floor(Math.max(4, logN + logD - 0.5));
      max = Math.ceil(Math.max(min + 6, 2 * logN + logD + 0.5));
    } else if (axisId === "B") {
      min = Math.floor(Math.max(3, logN + logD - 0.5));
      max = Math.ceil(Math.max(min + 6, 2 * logN + logD + 0.5));
    } else {
      min = 0;
      max = Math.ceil(logN + 0.35);
    }
    pts.forEach((pt) => {
      const lv = Math.log10(Math.max(1, pt[axisId]));
      if (lv < min + 0.15) min = Math.floor(lv - 0.35);
      if (lv > max - 0.15) max = Math.ceil(lv + 0.4);
    });
    min = Math.max(0, min);
    if (axisId === "A") {
      return {
        min,
        max,
        label: isPlain
          ? "Arithmetic Work · Total math operations (log scale)"
          : "Arithmetic Work A · FLOPs / ops (log₁₀)",
        short: "Arithmetic Work",
      };
    }
    if (axisId === "B") {
      return {
        min,
        max,
        label: isPlain
          ? "Data Movement · Total bytes moved (log scale)"
          : "Data Movement B · Bytes moved (log₁₀)",
        short: "Data Movement",
      };
    }
    return {
      min,
      max,
      label: isPlain
        ? "Dependency Depth · Sequential wait steps (log scale)"
        : "Dependency Depth D · Critical-path steps (log₁₀)",
      short: "Dependency Depth",
    };
  }

  function renderComputeCanvas() {
    const pair = state.computePair;
    const xId = pair[0];
    const yId = pair[1];
    const n = state.n;
    const d = state.d;
    const isPlain = state.mode === "plain";

    const pts = collectPlottedPoints(n, d);
    const xDom = getAxisDomain(xId, n, d, pts);
    const yDom = getAxisDomain(yId, n, d, pts);

    const W = 860;
    const H = 408;
    const padL = 78;
    const padR = 32;
    const padT = 28;
    const padB = 56;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const mapX = (logVal) => padL + ((logVal - xDom.min) / (xDom.max - xDom.min)) * pw;
    const mapY = (logVal) => padT + ph - ((logVal - yDom.min) / (yDom.max - yDom.min)) * ph;

    // Gridlines & ticks (human SI/bytes in Plain mode, exact 10^k in Math mode)
    const xStep = Math.max(1, Math.ceil((xDom.max - xDom.min) / 8));
    const yStep = Math.max(1, Math.ceil((yDom.max - yDom.min) / 7));

    let gridSvg = "";
    for (let x = xDom.min; x <= xDom.max; x += xStep) {
      const px = mapX(x);
      const tick = isPlain ? fmtPlainTick(xId, x) : fmtPow10(x);
      gridSvg += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${padT + ph}" stroke="var(--border-hair)" stroke-width="1" />`;
      gridSvg += `<text x="${px.toFixed(1)}" y="${padT + ph + 18}" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)" font-family="var(--font-mono)">${tick}</text>`;
    }
    for (let y = yDom.min; y <= yDom.max; y += yStep) {
      const py = mapY(y);
      const tick = isPlain ? fmtPlainTick(yId, y) : fmtPow10(y);
      gridSvg += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${padL + pw}" y2="${py.toFixed(1)}" stroke="var(--border-hair)" stroke-width="1" />`;
      gridSvg += `<text x="${padL - 10}" y="${(py + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--ink-muted)" font-family="var(--font-mono)">${tick}</text>`;
    }

    // Subtle symbolic reference curves / markers (toggleable)
    let refSvg = "";
    if (state.showRefCurves) {
      const lg = (v) => Math.log10(Math.max(1, v));
      if (pair === "AB") {
        const intensities = [
          { ratio: 1, label: isPlain ? "1 op/byte (memory-limited)" : "1 FLOP/B (mem-bound)" },
          { ratio: 64, label: isPlain ? "64 ops/byte (math-heavy)" : "64 FLOP/B" },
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
            const anchorIdx = it.ratio === 64 ? Math.max(1, Math.floor(pts.length * 0.22)) : pts.length - 1;
            const anchorPt = pts[anchorIdx].split(",");
            const insideY = Number(anchorPt[1]) + 15;
            refSvg += `<polyline points="${pts.join(" ")}" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.72" />`;
            refSvg += `<text x="${Number(anchorPt[0]) - 6}" y="${insideY}" text-anchor="${it.ratio === 64 ? "start" : "end"}" font-size="9.5" fill="var(--ink-muted)" font-family="var(--font-mono)" paint-order="stroke" stroke="var(--bg-surface)" stroke-width="3">${it.label}</text>`;
          }
        });
      } else {
        const lines = [
          { y: 0, label: isPlain ? "Instant (1 step)" : "D = O(1) pointwise" },
          {
            y: lg(Math.log2(n)),
            label: isPlain
              ? `Parallel tree (~${Math.round(Math.log2(n))} steps)`
              : `D = O(log₂ n) ≈ ${Math.round(Math.log2(n))} steps`,
          },
          {
            y: lg(n),
            label: isPlain
              ? `One-by-one (${fmtHumanN(n)} steps)`
              : `D = O(n) = ${fmtHumanN(n)} seq steps`,
          },
        ];
        lines.forEach((ln) => {
          if (ln.y >= yDom.min && ln.y <= yDom.max) {
            const py = mapY(ln.y);
            const rightAlign = ln.y === 0;
            refSvg += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${padL + pw}" y2="${py.toFixed(1)}" stroke="var(--cd)" stroke-width="1.15" stroke-dasharray="5 5" opacity="0.48" />`;
            refSvg += `<text x="${rightAlign ? padL + pw - 8 : padL + 8}" y="${Math.max(padT + 12, py - 6).toFixed(1)}" text-anchor="${rightAlign ? "end" : "start"}" font-size="9.5" fill="var(--cd)" font-family="var(--font-mono)" opacity="0.9">${ln.label}</text>`;
          }
        });
      }

      const xRefs =
        xId === "A"
          ? [
              { x: lg(n * d), label: isPlain ? "1× per token" : "O(nd)" },
              { x: lg(n * d * d), label: isPlain ? "width²/token" : "O(nd²)" },
              { x: lg(n * n * d), label: isPlain ? "all token pairs" : "O(n²d)" },
            ]
          : [
              { x: lg(2 * n * d), label: isPlain ? "stream tokens" : "O(nd)" },
              { x: lg(2 * n * n), label: isPlain ? "full pair table" : "O(n²)" },
              { x: lg(2 * n * d * d), label: isPlain ? "width²/token" : "O(nd²)" },
            ];
      xRefs.forEach((xr) => {
        if (xr.x >= xDom.min && xr.x <= xDom.max) {
          const px = mapX(xr.x);
          refSvg += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${padT + ph}" stroke="var(--ca)" stroke-width="1.0" stroke-dasharray="3 4" opacity="0.34" />`;
          refSvg += `<text x="${px.toFixed(1)}" y="${padT - 8}" text-anchor="middle" font-size="9.5" fill="var(--ca)" font-family="var(--font-mono)" opacity="0.88">${xr.label}</text>`;
        }
      });
    }

    // Empty state centered cleanly inside the plot frame (only when no algorithms exist)
    const cx = padL + pw / 2;
    const cy = padT + ph / 2;
    const emptySvg =
      pts.length === 0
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
              ${isPlain
                ? "Lower-left is better: less math, less data moved, and shorter wait chains."
                : "Add a Primitive + Algorithm (allotrope) to plot (A, B, D) & Pareto frontier."}
            </text>
          </g>
        `
        : "";

    // Allotrope links — link star from canonical prefill/seq anchor so decode variants form clean vertical branches
    let linksSvg = "";
    const byEntry = new Map();
    pts.forEach((pt) => {
      const list = byEntry.get(pt.entry.id) || [];
      list.push(pt);
      byEntry.set(pt.entry.id, list);
    });
    byEntry.forEach((list) => {
      if (list.length < 2) return;
      const ordered = [...list].sort((a, b) => a[yId] - b[yId] || a[xId] - b[xId]);
      for (let i = 0; i < ordered.length - 1; i++) {
        const a = ordered[i];
        const b = ordered[i + 1];
        const x1 = mapX(Math.log10(a[xId]));
        const y1 = mapY(Math.log10(a[yId]));
        const x2 = mapX(Math.log10(b[xId]));
        const y2 = mapY(Math.log10(b[yId]));
        const clr = READ_COLOR_VARS[a.entry.read].color;
        linksSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${clr}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.65" />`;
      }
    });

    // Non-dominated Pareto frontier polyline (lower X & lower Y)
    let paretoSvg = "";
    if (pts.length >= 2) {
      const sorted = [...pts].sort((a, b) => a[xId] - b[xId] || a[yId] - b[yId]);
      const frontier = [];
      let bestY = Infinity;
      sorted.forEach((pt) => {
        if (pt[yId] < bestY * 0.999) {
          frontier.push(pt);
          bestY = pt[yId];
        }
      });
      if (frontier.length >= 2) {
        const fPts = frontier
          .map((pt) => `${mapX(Math.log10(pt[xId])).toFixed(1)},${mapY(Math.log10(pt[yId])).toFixed(1)}`)
          .join(" ");
        paretoSvg = `<polyline points="${fPts}" fill="none" stroke="var(--r1)" stroke-width="1.4" opacity="0.45" />`;
      }
    }

    // Interactive plotted points (two-layer SVG: all circles below, all labels on top so no dot ever masks a label)
    let ptsSvg = "";
    let labelsSvg = "";
    const sel = state.selection;
    const labelOffsets = {
      "emb-gather-2017": { dx: 0, dy: -13, anchor: "middle" },
      "engram-prefetch-2026": { dx: 0, dy: -15, anchor: "middle" },
      "ln-post-2017": { dx: 11, dy: -12, anchor: "start" },
      "conv1d-k4-2023": { dx: 11, dy: 14, anchor: "start" },
      "lin-gemm-2017": { dx: 0, dy: -13, anchor: "middle" },
      "ffn-dense-2017": { dx: 11, dy: 4, anchor: "start" },
      "sda-prefill-naive-2017": { dx: 12, dy: 4, anchor: "start" },
      "sda-decode-kv-2017": { dx: 12, dy: 4, anchor: "start" },
      "gqa-decode-2023": { dx: -12, dy: 2, anchor: "end" },
      "mla-decode-2024": { dx: 12, dy: 2, anchor: "start" },
      "mqa-decode-2019": { dx: -12, dy: 4, anchor: "end" },
      "dsa-v32-decode-2025": { dx: -14, dy: -6, anchor: "end" },
      "csa2-v41-fp4-2026": { dx: -14, dy: 10, anchor: "end" },
      "gdn-seq-2025": { dx: -14, dy: 2, anchor: "end" },
      "gdn-chunk-wy-2025": { dx: 12, dy: 40, anchor: "start" },
      "gdp-chunk-wy-2025": { dx: 14, dy: -8, anchor: "start" },
      "swa-decode-2020": { dx: 14, dy: 6, anchor: "start" },
      "mamba1-scan-2023": { dx: -14, dy: 30, anchor: "end" },
      "mamba2-ssd-2024": { dx: -14, dy: -22, anchor: "end" },
      "mamba3-mimo-2026": { dx: -14, dy: 2, anchor: "end" },
      "rwkv4-wkv-2023": { dx: -14, dy: 16, anchor: "end" },
      "rwkv5-eagle-2024": { dx: 14, dy: -22, anchor: "start" },
      "rosa-sam-2025": { dx: 12, dy: 4, anchor: "start" },
    };
    if (pair === "AD" || pair === "BD") {
      labelOffsets["engram-prefetch-2026"] = { dx: 0, dy: -27, anchor: "middle" };
      labelOffsets["ln-post-2017"] = { dx: 0, dy: -14, anchor: "middle" };
      labelOffsets["conv1d-k4-2023"] = { dx: 0, dy: -40, anchor: "middle" };
      labelOffsets["ffn-dense-2017"] = { dx: 11, dy: -12, anchor: "start" };
      labelOffsets["lin-gemm-2017"] = { dx: 0, dy: -14, anchor: "middle" };
      labelOffsets["sda-prefill-naive-2017"] = { dx: 11, dy: 4, anchor: "start" };
      labelOffsets["sda-decode-kv-2017"] = { dx: 11, dy: -12, anchor: "start" };
      labelOffsets["gqa-decode-2023"] = { dx: 12, dy: 6, anchor: "start" };
      labelOffsets["mla-decode-2024"] = { dx: -12, dy: -14, anchor: "end" };
      labelOffsets["mqa-decode-2019"] = { dx: -12, dy: 18, anchor: "end" };
      labelOffsets["dsa-v32-decode-2025"] = { dx: -14, dy: -24, anchor: "end" };
      labelOffsets["csa2-v41-fp4-2026"] = { dx: -14, dy: 28, anchor: "end" };
      labelOffsets["gdn-seq-2025"] = { dx: -12, dy: 4, anchor: "end" };
      labelOffsets["gdn-chunk-wy-2025"] = { dx: 12, dy: 18, anchor: "start" };
      labelOffsets["gdp-chunk-wy-2025"] = { dx: 12, dy: -4, anchor: "start" };
      labelOffsets["swa-decode-2020"] = { dx: -14, dy: 28, anchor: "end" };
      labelOffsets["mamba1-scan-2023"] = { dx: -12, dy: 4, anchor: "end" };
      labelOffsets["mamba2-ssd-2024"] = { dx: -12, dy: -10, anchor: "end" };
      labelOffsets["mamba3-mimo-2026"] = { dx: -12, dy: 10, anchor: "end" };
      labelOffsets["rwkv4-wkv-2023"] = { dx: 12, dy: -10, anchor: "start" };
      labelOffsets["rwkv5-eagle-2024"] = { dx: 0, dy: -22, anchor: "middle" };
      labelOffsets["rosa-sam-2025"] = { dx: 14, dy: 4, anchor: "start" };
    }
    if (pair === "BD") {
      labelOffsets["emb-gather-2017"] = { dx: -14, dy: -14, anchor: "end" };
      labelOffsets["engram-prefetch-2026"] = { dx: -14, dy: -27, anchor: "end" };
      labelOffsets["ln-post-2017"] = { dx: -14, dy: -40, anchor: "end" };
      labelOffsets["conv1d-k4-2023"] = { dx: -14, dy: -53, anchor: "end" };
      labelOffsets["lin-gemm-2017"] = { dx: 10, dy: -14, anchor: "start" };
      labelOffsets["ffn-dense-2017"] = { dx: 11, dy: -14, anchor: "start" };
      labelOffsets["sda-decode-kv-2017"] = { dx: 11, dy: -4, anchor: "start" };
      labelOffsets["gqa-decode-2023"] = { dx: 11, dy: 15, anchor: "start" };
      labelOffsets["mla-decode-2024"] = { dx: -11, dy: -12, anchor: "end" };
      labelOffsets["mqa-decode-2019"] = { dx: -11, dy: 14, anchor: "end" };
      labelOffsets["dsa-v32-decode-2025"] = { dx: 0, dy: -18, anchor: "middle" };
      labelOffsets["csa2-v41-fp4-2026"] = { dx: -14, dy: 30, anchor: "end" };
      labelOffsets["gdn-seq-2025"] = { dx: -12, dy: 4, anchor: "end" };
      labelOffsets["gdn-chunk-wy-2025"] = { dx: 0, dy: 24, anchor: "middle" };
      labelOffsets["gdp-chunk-wy-2025"] = { dx: 12, dy: -12, anchor: "start" };
      labelOffsets["swa-decode-2020"] = { dx: -12, dy: 16, anchor: "end" };
      labelOffsets["mamba1-scan-2023"] = { dx: -12, dy: 4, anchor: "end" };
      labelOffsets["mamba2-ssd-2024"] = { dx: -12, dy: -10, anchor: "end" };
      labelOffsets["mamba3-mimo-2026"] = { dx: -12, dy: 10, anchor: "end" };
      labelOffsets["rwkv4-wkv-2023"] = { dx: 12, dy: -10, anchor: "start" };
      labelOffsets["rwkv5-eagle-2024"] = { dx: 0, dy: -22, anchor: "middle" };
      labelOffsets["rosa-sam-2025"] = { dx: 14, dy: 4, anchor: "start" };
    }

    pts.forEach((pt) => {
      const px = mapX(Math.log10(pt[xId]));
      const py = mapY(Math.log10(pt[yId]));
      const clr = READ_COLOR_VARS[pt.entry.read].color;
      const isSelected =
        sel?.kind === "slot" &&
        sel.p === pt.entry.period &&
        sel.w === pt.entry.write &&
        sel.r === pt.entry.read &&
        (!sel.algId || sel.algId === pt.alg.id);
      const off = labelOffsets[pt.alg.id] || { dx: 11, dy: 4, anchor: "start" };
      const labelX = Math.max(padL + 8, Math.min(padL + pw - 8, px + off.dx));
      const labelY = Math.max(padT + 14, Math.min(padT + ph - 16, py + off.dy));
      const tip = `${pt.alg.fullName}\nA = ${fmtValHuman("A", pt.A)} ops · B = ${fmtValHuman("B", pt.B)} · D = ${fmtValHuman("D", pt.D)} steps`;
      ptsSvg += `
        <g class="compute-pt${isSelected ? " selected" : ""}" data-entry-id="${escapeHtml(pt.entry.id)}" data-alg-id="${escapeHtml(pt.alg.id)}" role="button" tabindex="0" aria-label="${escapeHtml(pt.alg.fullName)}">
          <title>${escapeHtml(tip)}</title>
          <circle class="pt-ring" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="12" fill="${clr}" opacity="0.16" />
          <circle class="pt-core" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="${clr}" stroke="var(--bg-surface)" stroke-width="1.8" />
        </g>
      `;
      labelsSvg += `
        <text x="${labelX.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="${off.anchor}"
          font-family="var(--font-mono)" font-size="10.2" font-weight="700" fill="var(--ink-primary)"
          paint-order="stroke" stroke="var(--bg-surface)" stroke-width="3.2" stroke-linejoin="round" style="pointer-events:none">
          ${escapeHtml(pt.alg.name)}
        </text>
      `;
    });

    const cornerLabel = isPlain
      ? `↙ Better: lower ${xDom.short.toLowerCase()} & ${yDom.short.toLowerCase()}`
      : `↙ Pareto optimum (lower ${xId} & lower ${yId})`;
    const cornerY = pair === "AB" ? padT + ph - 10 : padT + ph - 64;
    const cornerSvg = `
      <text x="${padL + 10}" y="${cornerY}" font-family="var(--font-mono)" font-size="9.5" fill="var(--r1)" font-weight="600" opacity="0.88"
        paint-order="stroke" stroke="var(--bg-surface)" stroke-width="3">
        ${escapeHtml(cornerLabel)}
      </text>
    `;

    dom.computeCanvasWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Quantitative log-log compute plot: ${escapeHtml(xDom.label)} versus ${escapeHtml(yDom.label)}">
        <rect x="${padL}" y="${padT}" width="${pw}" height="${ph}" rx="4" fill="var(--bg-surface)" stroke="var(--border-soft)" stroke-width="1" />
        ${gridSvg}
        ${refSvg}
        ${paretoSvg}
        ${linksSvg}
        ${cornerSvg}
        ${emptySvg}
        ${ptsSvg}
        ${labelsSvg}
        <text x="${(padL + pw / 2).toFixed(1)}" y="${H - 14}" text-anchor="middle"
          font-family="var(--font-sans)" font-size="12" font-weight="600" fill="var(--ink-secondary)">
          ${escapeHtml(xDom.label)}  ·  ${isPlain ? `length ${fmtHumanN(n)}, width ${d}` : `n = ${fmtHumanN(n)}, d = ${d}`}
        </text>
        <text transform="translate(19 ${(padT + ph / 2).toFixed(1)}) rotate(-90)" text-anchor="middle"
          font-family="var(--font-sans)" font-size="12" font-weight="600" fill="var(--ink-secondary)">
          ${escapeHtml(yDom.label)}
        </text>
      </svg>
    `;

    dom.computeCanvasWrap.querySelectorAll(".compute-pt").forEach((el) => {
      const open = () => {
        const e = entries.find((item) => item.id === el.dataset.entryId);
        if (!e) return;
        state.selection = {
          kind: "slot",
          p: e.period,
          w: e.write,
          r: e.read,
          algId: el.dataset.algId,
        };
        syncUI();
      };
      el.addEventListener("click", open);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open();
        }
      });
    });

    if (dom.computeSummary) {
      const mWord = molecules.length === 1 ? "molecule" : "molecules";
      dom.computeSummary.textContent = `${pts.length} algorithms across ${entries.length} primitives (${molecules.length} ${mWord}):`;
    }
  }

  function renderSixAxisBar() {
    const groups = [
      { id: "state", title: "State · What It Stores", tag: "P × W × R · categorical" },
      { id: "compute", title: "Compute · What It Costs", tag: "A × B × D · quantitative" },
    ];
    dom.sixAxisBar.innerHTML = "";
    groups.forEach((g, gIdx) => {
      if (gIdx === 1) {
        const plus = document.createElement("div");
        plus.className = "axis-oplus";
        plus.setAttribute("aria-hidden", "true");
        plus.textContent = "⊕";
        dom.sixAxisBar.appendChild(plus);
      }
      const box = document.createElement("div");
      box.className = "axis-group";
      box.dataset.group = g.id;
      box.innerHTML = `
        <div class="axis-group-head">
          <span class="axis-group-title">${escapeHtml(g.title)}</span>
          <span class="axis-group-tag">${escapeHtml(g.tag)}</span>
        </div>
        <div class="axis-group-pills"></div>
      `;
      const row = box.querySelector(".axis-group-pills");
      SIX_AXES.filter((a) => a.group === g.id).forEach((ax) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "axis-pill";
        btn.dataset.axisId = ax.id;
        btn.style.setProperty("--axis-accent", ax.color);
        btn.style.setProperty("--axis-soft", ax.soft);
        btn.title = `${ax.name} — ${ax.question}`;
        btn.innerHTML = `
          <div class="axis-pill-top">
            <span class="axis-swatch" aria-hidden="true"></span>
            <span class="axis-pill-code">${escapeHtml(ax.id)}</span>
            <span class="axis-pill-name">${escapeHtml(ax.name)}</span>
          </div>
          <span class="axis-pill-sub mode-plain-inline">${escapeHtml(ax.plainSub)}</span>
          <span class="axis-pill-sub mode-math-inline mono-inline">${escapeHtml(ax.mathSub)}</span>
        `;
        btn.addEventListener("click", () => {
          state.selection = { ...ax.jump };
          syncUI();
        });
        row.appendChild(btn);
      });
      dom.sixAxisBar.appendChild(box);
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

  function renderMoleculeLegend() {
    if (!dom.moleculeLegend) return;
    dom.moleculeLegend.innerHTML = "";
    molecules.forEach((mol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "molecule-chip";
      btn.dataset.moleculeId = mol.id;
      btn.innerHTML = `<span>●</span><span>${escapeHtml(mol.name)}</span><span style="opacity:0.7">(${mol.components.length})</span>`;
      btn.addEventListener("click", () => {
        const active = state.moleculeFilter === mol.id;
        state.moleculeFilter = active ? null : mol.id;
        state.selection = { kind: "molecule", id: mol.id };
        syncUI();
      });
      dom.moleculeLegend.appendChild(btn);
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

  function inspBackHeader() {
    return `<button type="button" class="insp-back-btn" id="btnInspBack">← All 6 Axes Overview</button>`;
  }

  function wireInspBack() {
    document.getElementById("btnInspBack")?.addEventListener("click", () => {
      state.selection = null;
      syncUI();
    });
  }

  function renderAxisBlocks(plainText, analogy, mathLabel, mathText) {
    const plainBlock = `
      <div class="insp-block">
        <div class="insp-block-label">In Plain English</div>
        <p class="insp-prose">${escapeHtml(plainText)}</p>
        ${analogy ? `<p class="insp-analogy">${escapeHtml(analogy)}</p>` : ""}
      </div>`;
    const mathBlock = `
      <div class="insp-block">
        <div class="insp-block-label">${escapeHtml(mathLabel)}</div>
        <pre class="insp-math">${escapeHtml(mathText)}</pre>
      </div>`;
    return state.mode === "math" ? mathBlock + plainBlock : plainBlock + mathBlock;
  }

  // Unified Inspector Drawer (shared by both State and Compute views)
  function renderInspector() {
    const sel = state.selection;
    if (!sel) {
      dom.inspectorBody.innerHTML = renderOverviewHtml();
      dom.inspectorBody.querySelectorAll("[data-axis-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ax = SIX_AXES.find((a) => a.id === btn.dataset.axisJump);
          if (ax) {
            state.selection = { ...ax.jump };
            syncUI();
          }
        });
      });
      dom.inspectorBody.querySelectorAll("[data-jump='levels']").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selection = { kind: "level", id: "algorithm" };
          syncUI();
        });
      });
      dom.inspectorBody.querySelectorAll("[data-open-mol]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.moleculeFilter = btn.dataset.openMol;
          state.selection = { kind: "molecule", id: btn.dataset.openMol };
          syncUI();
        });
      });
      return;
    }

    if (sel.kind === "period") {
      const p = periods[sel.index];
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
        <div>
          <div class="insp-kicker">Axis 1 of 6 · State Growth (Row)</div>
          <div class="insp-coord" style="margin-top:8px">${escapeHtml(p.id)} · ${escapeHtml(p.notation)}</div>
          <h2 class="insp-title">${escapeHtml(p.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(p.shortCue)}</p>
        </div>
        ${buildGrowthCurveSvg(p.curveKey)}
        ${renderAxisBlocks(p.plainSummary, p.analogy, "Formal Definition (Pᵢ = Cᵢ \\ Cᵢ₋₁)", p.mathDefinition)}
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
      wireInspBack();
      return;
    }

    if (sel.kind === "write") {
      const w = writes[sel.index];
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
        <div>
          <div class="insp-kicker">Axis 2 of 6 · Write Algebra (Column)</div>
          <div class="insp-coord" style="margin-top:8px">${escapeHtml(w.id)} · ${escapeHtml(w.groupLabel)}</div>
          <h2 class="insp-title">${escapeHtml(w.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(w.shortCue)}</p>
        </div>
        ${renderAxisBlocks(w.plainSummary, w.analogy, "Formal Definition", w.mathDefinition)}
        <div class="insp-block">
          <div class="insp-block-label">Guaranteed Properties</div>
          <div class="law-list">
            <div class="law-row">
              <span class="law-key">Exact parallel scan</span>
              <span class="law-val ${w.associativeScan ? "yes" : "no"}">${w.associativeScan ? "Yes" : "No (general)"}</span>
            </div>
            <div class="law-row">
              <span class="law-key">Order-sensitive (non-abelian)</span>
              <span class="law-val neutral">${w.nonCommutative ? "Yes (necessary, not sufficient)" : "No"}</span>
            </div>
          </div>
        </div>
      `;
      wireInspBack();
      return;
    }

    if (sel.kind === "read") {
      const r = reads[sel.index];
      const clr = READ_COLOR_VARS[r.index];
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
        <div>
          <div class="insp-kicker">Axis 3 of 6 · Read Algebra (Sub-slot)</div>
          <div class="insp-coord" style="margin-top:8px; color:${clr.color}; background:${clr.soft}">${escapeHtml(r.id)} · Sub-slot</div>
          <h2 class="insp-title">${escapeHtml(r.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(r.shortCue)}</p>
        </div>
        ${renderAxisBlocks(r.plainSummary, r.analogy, "Formal Definition", r.mathDefinition)}
      `;
      wireInspBack();
      return;
    }

    if (sel.kind === "computeAxis") {
      const ax = computeAxes.find((c) => c.id === sel.id);
      const num = sel.id === "A" ? 4 : sel.id === "B" ? 5 : 6;
      const clr = COMPUTE_COLOR_VARS[ax.id];
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
        <div>
          <div class="insp-kicker">Axis ${num} of 6 · Compute (Quantitative)</div>
          <div class="insp-coord" style="margin-top:8px; color:${clr.color}; background:${clr.soft}">${escapeHtml(ax.id)} · ${escapeHtml(ax.unit)}</div>
          <h2 class="insp-title">${escapeHtml(ax.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(ax.shortCue)}</p>
        </div>
        ${renderAxisBlocks(ax.plainSummary, ax.analogy, "Formal Expression", ax.mathDefinition)}
        <div class="insp-block">
          <div class="insp-block-label">Why It Lives Separately</div>
          <p class="insp-caveat">
            <strong>${escapeHtml(ax.name)}</strong> belongs to <strong>Level 2 · Algorithm</strong>, not the Primitive itself — so naive attention and FlashAttention share one element while sitting at different points in <code>(A, B, D)</code>.
          </p>
        </div>
      `;
      wireInspBack();
      return;
    }

    if (sel.kind === "level") {
      const lvl = abstractionLevels.find((l) => l.id === sel.id);
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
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
      wireInspBack();
      return;
    }

    if (sel.kind === "boundary") {
      const b = boundaries.find((item) => item.id === sel.id);
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
        <div>
          <div class="insp-kicker">Structural Boundary</div>
          <h2 class="insp-title">${escapeHtml(b.name)}</h2>
          <p class="insp-subtitle">${escapeHtml(b.shortLabel)}</p>
        </div>
        ${renderAxisBlocks(b.plainSummary, "", "Formal Basis", b.mathDefinition)}
      `;
      wireInspBack();
      return;
    }

    if (sel.kind === "geo") {
      const g = geometryTags.find((item) => item.id === sel.id);
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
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
      wireInspBack();
      return;
    }

    if (sel.kind === "molecule") {
      const mol = molecules.find((m) => m.id === sel.id);
      if (!mol) return;
      const comps = mol.components
        .map((cid) => entries.find((e) => e.id === cid))
        .filter(Boolean);
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
        <div>
          <div class="insp-kicker">Molecule · Architecture Composition</div>
          <h2 class="insp-title">${escapeHtml(mol.name)}</h2>
          <p class="insp-origin">${escapeHtml(mol.origin)}</p>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">Summary</div>
          <p class="insp-prose">${escapeHtml(mol.summary)}</p>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">Constituent Primitives (${comps.length})</div>
          <div class="entry-comp-list">
            ${comps
              .map(
                (e) => `
              <button type="button" class="entry-comp-btn" data-open-entry="${escapeHtml(e.id)}">
                <div>
                  <strong>${escapeHtml(e.symbol)} · ${escapeHtml(e.name)}</strong>
                </div>
                <code>P${e.period}·W${e.write}·R${e.read}</code>
              </button>`
              )
              .join("")}
          </div>
        </div>
        <div class="insp-block">
          <div class="insp-block-label">Original Paper Configuration</div>
          <pre class="insp-math">${escapeHtml(mol.specs)}</pre>
          <p class="insp-caveat">${escapeHtml(mol.trainingNote)}</p>
          <p class="insp-caveat">${escapeHtml(mol.notes)}</p>
        </div>
      `;
      wireInspBack();
      dom.inspectorBody.querySelectorAll("[data-open-entry]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const e = entries.find((item) => item.id === btn.dataset.openEntry);
          if (!e) return;
          state.selection = { kind: "slot", p: e.period, w: e.write, r: e.read };
          syncUI();
        });
      });
      return;
    }

    if (sel.kind === "slot") {
      const p = periods[sel.p];
      const w = writes[sel.w];
      const r = reads[sel.r];
      const clr = READ_COLOR_VARS[r.index];
      const entry = entryMap.get(`${sel.p}:${sel.w}:${sel.r}`);
      const isCollapsed = p.index === 0 && (w.index === 1 || w.index === 2);
      const isImpossible = p.index === 0 && (w.index === 3 || w.index === 4);

      if (entry) {
        const algs = entry.algorithms || [];
        const plainFirst = state.mode !== "math";
        const eqBlock = `
          <div class="insp-block">
            <div class="insp-block-label">Governing Equation</div>
            <pre class="insp-math">${escapeHtml(entry.equation)}</pre>
          </div>`;
        const plainBlock = `
          <div class="insp-block">
            <div class="insp-block-label">Level 1 · Primitive (${escapeHtml(p.name)} / ${escapeHtml(w.name)} / ${escapeHtml(r.name)})</div>
            <p class="insp-prose">${escapeHtml(entry.plainSummary)}</p>
            <p class="insp-analogy">${escapeHtml(entry.analogy)}</p>
            <p class="insp-caveat"><strong>State profile:</strong> ${escapeHtml(entry.stateProfile.scaling)} — ${escapeHtml(entry.stateProfile.detail)}</p>
            ${entry.caveat ? `<p class="insp-caveat">${escapeHtml(entry.caveat)}</p>` : ""}
          </div>`;
        dom.inspectorBody.innerHTML = `
          ${inspBackHeader()}
          <div>
            <div class="insp-kicker">Canonical Primitive · Level 1–3</div>
            <div class="insp-coord" style="margin-top:8px">
              <span style="color:${clr.color}">${escapeHtml(entry.symbol)}</span>
              <span style="opacity:0.35">·</span>
              <span>${escapeHtml(p.id)} · ${escapeHtml(w.id)} · <span style="color:${clr.color}">${escapeHtml(r.id)}</span></span>
            </div>
            <h2 class="insp-title">${escapeHtml(entry.name)}</h2>
            <p class="insp-subtitle">${escapeHtml(entry.mechanism)}</p>
            <p class="insp-origin">${escapeHtml(entry.origin)}</p>
          </div>

          ${plainFirst ? plainBlock + eqBlock : eqBlock + plainBlock}

          ${
            entry.isotopes?.length
              ? `<div class="insp-block">
                   <div class="insp-block-label">Isotopes / Variants</div>
                   <ul class="isotope-list">${entry.isotopes.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul>
                 </div>`
              : ""
          }

          <div class="insp-block">
            <div class="insp-block-label">Level 2 · Algorithms / Allotropes (at n=${fmtHumanN(state.n)}, d=${state.d})</div>
            <div class="overview-steps">
              ${algs
                .map((alg) => {
                  const A = Math.max(1, evalCostTerms(alg.arithmetic?.terms, state.n, state.d));
                  const B = Math.max(1, evalCostTerms(alg.bandwidth?.terms, state.n, state.d));
                  const D = Math.max(1, evalDepth(alg.depth, state.n));
                  const isActive = sel.algId === alg.id;
                  return `
                  <button type="button" class="alg-card${isActive ? " selected" : ""}" data-select-alg="${escapeHtml(alg.id)}">
                    <div class="alg-head">
                      <strong>${escapeHtml(alg.fullName)}</strong>
                      <span class="alg-badge">${escapeHtml(alg.depth.expr)}</span>
                    </div>
                    <div class="alg-metrics">
                      <div class="alg-metric"><span>A · Ops</span><code>${escapeHtml(fmtValHuman("A", A))}</code></div>
                      <div class="alg-metric"><span>B · Bytes</span><code>${escapeHtml(fmtValHuman("B", B))}</code></div>
                      <div class="alg-metric"><span>D · Steps</span><code>${escapeHtml(fmtValHuman("D", D))}</code></div>
                    </div>
                    <p class="alg-note"><code>${escapeHtml(alg.arithmetic.expr)}</code> · ${escapeHtml(alg.notes)}</p>
                  </button>`;
                })
                .join("")}
            </div>
          </div>

          <div class="insp-block">
            <div class="insp-block-label">Level 3 · Realization (Measured Properties)</div>
            <div class="level-slot-box">
              <strong>No isolated kernel benchmarks yet</strong>
              ${
                entry.molecules?.includes("transformer-2017")
                  ? `Paper context: 8× NVIDIA P100 GPUs (end-to-end training of the full Transformer molecule, not isolated ${escapeHtml(entry.symbol)} kernel throughput/energy).`
                  : `No empirical hardware runs attached yet for ${escapeHtml(entry.symbol)} (throughput, latency, memory, energy across GPUs/accelerators).`
              }
            </div>
          </div>
        `;
        wireInspBack();
        dom.inspectorBody.querySelectorAll("[data-select-alg]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.selection = {
              kind: "slot",
              p: entry.period,
              w: entry.write,
              r: entry.read,
              algId: btn.dataset.selectAlg,
            };
            state.view = "compute";
            savePref("uca-view", state.view);
            syncUI();
          });
        });
        return;
      }

      if (isCollapsed) {
        dom.inspectorBody.innerHTML = `
          ${inspBackHeader()}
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
        wireInspBack();
        return;
      }

      if (isImpossible) {
        dom.inspectorBody.innerHTML = `
          ${inspBackHeader()}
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
        wireInspBack();
        return;
      }

      const sentence = buildSlotSentence(p, w, r);
      dom.inspectorBody.innerHTML = `
        ${inspBackHeader()}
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
          <div class="insp-block-label">Level 1 · Primitive (Axes P, W, R)</div>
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
          <div class="insp-block-label">Level 2 · Algorithm (Axes A, B, D)</div>
          <div class="future-grid">
            <div class="future-pill"><strong>Arithmetic Work</strong>Unpopulated</div>
            <div class="future-pill"><strong>Data Movement</strong>Unpopulated</div>
            <div class="future-pill"><strong>Dependency Depth</strong>Unpopulated</div>
            <div class="future-pill"><strong>Strategy</strong>None yet</div>
          </div>
        </div>

        <div class="insp-block">
          <div class="insp-block-label">Level 3 · Realization (Hardware Runs)</div>
          <div class="level-slot-box">
            <strong>Measured Properties</strong>
            No measured runs attached (throughput, latency, energy on RTX 5090, H100, Sapphire, CPU, etc.).
          </div>
        </div>
      `;
      wireInspBack();
    }
  }

  function renderOverviewHtml() {
    const axisBtn = (ax) => `
      <button type="button" class="axis-mini-card" data-axis-jump="${escapeHtml(ax.id)}">
        <div class="axis-mini-top">
          <span><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${ax.color};margin-right:6px"></span>${escapeHtml(ax.name)}</span>
          <code>${escapeHtml(ax.id)}</code>
        </div>
        <div class="axis-mini-desc">${escapeHtml(ax.question)}</div>
      </button>`;

    return `
      <div>
        <div class="insp-kicker">6-Axis Unified Atlas · v0.14.0</div>
        <h2 class="insp-title">34 Models, 14 Atoms</h2>
        <p class="insp-prose" style="margin-top:8px">
          <strong>${entries.length} primitives</strong> · <strong>${algorithmCount} algorithms</strong> · <strong>${molecules.length} molecules</strong> — adding all of <strong>Kimi</strong> (incl. <code>KDA</code> in <code>P1·W3·R0</code>) and <strong>GLM</strong> (incl. <code>DSA</code> in <code>P4·W0·R2</code>) with zero new slots needed.
        </p>
      </div>

      ${
        molecules.length
          ? `<div class="insp-block">
               <div class="insp-block-label">Indexed Molecule</div>
               <button type="button" class="overview-btn" data-open-mol="${escapeHtml(molecules[0].id)}">
                 <span class="overview-num" style="background:var(--r1-soft);color:var(--r1)">5</span>
                 <div>
                   <strong>${escapeHtml(molecules[0].name)}</strong>
                   <span>Sda · Ffn · Ln · Emb · Lin (Vaswani et al., 2017)</span>
                 </div>
               </button>
             </div>`
          : ""
      }

      <div class="insp-block">
        <div class="insp-block-label">State · What It Stores (Axes 1–3)</div>
        <div class="overview-steps">
          ${SIX_AXES.filter((a) => a.group === "state").map(axisBtn).join("")}
        </div>
      </div>

      <div class="insp-block">
        <div class="insp-block-label">Compute · What It Costs (Axes 4–6)</div>
        <div class="overview-steps">
          ${SIX_AXES.filter((a) => a.group === "compute").map(axisBtn).join("")}
        </div>
      </div>

      <div class="insp-block">
        <div class="insp-block-label">Status &amp; Structure</div>
        <p class="insp-prose" style="font-size:12px; color:var(--ink-muted)">
          ${entries.length} / ${schema.mapping.validSlots} primitives · ${algorithmCount} algorithms · ${realizationCount} realizations
        </p>
        <button type="button" class="overview-btn" data-jump="levels">
          <span class="overview-num">3</span>
          <div>
            <strong>3-Level Separation</strong>
            <span>Primitive → Algorithm → Realization</span>
          </div>
        </button>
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
      const entry = entryMap.get(`${slot.dataset.period}:${slot.dataset.write}:${slot.dataset.read}`);
      const matchMol = Boolean(
        state.moleculeFilter && entry?.molecules?.includes(state.moleculeFilter)
      );
      slot.classList.toggle("molecule-match", matchMol);
    });
    dom.moleculeLegend?.querySelectorAll(".molecule-chip").forEach((chip) => {
      chip.classList.toggle("selected", chip.dataset.moleculeId === state.moleculeFilter);
    });

    // Clear previous selections
    document
      .querySelectorAll(".selected, .has-selected")
      .forEach((el) => el.classList.remove("selected", "has-selected"));
    dom.sixAxisBar
      .querySelectorAll(".axis-pill.active")
      .forEach((el) => el.classList.remove("active"));
    dom.sixAxisBar.querySelectorAll(".axis-group").forEach((grp) => {
      grp.classList.toggle("active-group", grp.dataset.group === state.view);
    });

    const sel = state.selection;
    if (sel?.kind === "period") {
      dom.sixAxisBar.querySelector(`[data-axis-id="P"]`)?.classList.add("active");
      dom.grid
        .querySelector(`.row-header[data-period-index="${sel.index}"]`)
        ?.classList.add("selected");
    } else if (sel?.kind === "write") {
      dom.sixAxisBar.querySelector(`[data-axis-id="W"]`)?.classList.add("active");
      dom.grid
        .querySelector(`.col-header[data-write-index="${sel.index}"]`)
        ?.classList.add("selected");
    } else if (sel?.kind === "read") {
      dom.sixAxisBar.querySelector(`[data-axis-id="R"]`)?.classList.add("active");
    } else if (sel?.kind === "computeAxis") {
      dom.sixAxisBar.querySelector(`[data-axis-id="${sel.id}"]`)?.classList.add("active");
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

    renderComputeCanvas();
    renderInspector();
  }

  function populateGuide() {
    dom.guideSixAxesBody.innerHTML = SIX_AXES.map(
      (ax) => `
      <tr>
        <td><strong><span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${ax.color};margin-right:6px"></span>${escapeHtml(ax.name)}</strong> <code style="margin-left:4px">${escapeHtml(ax.id)}</code></td>
        <td><code>${ax.group === "state" ? "State" : "Compute"}</code></td>
        <td>${escapeHtml(ax.question)}</td>
      </tr>`
    ).join("");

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

    function openGuide() {
      dom.guideModal.hidden = false;
      dom.btnCloseGuide.focus();
    }

    function closeGuide() {
      if (dom.guideModal.hidden) return;
      dom.guideModal.hidden = true;
      dom.btnGuide.focus();
    }

    dom.btnGuide.addEventListener("click", openGuide);
    dom.btnCloseGuide.addEventListener("click", closeGuide);
    dom.guideModal.addEventListener("click", (ev) => {
      if (ev.target === dom.guideModal) closeGuide();
    });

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
      if (ev.key === "Tab" && !dom.guideModal.hidden) {
        const focusable = dom.guideModal.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (ev.shiftKey && document.activeElement === first) {
            ev.preventDefault();
            last.focus();
          } else if (!ev.shiftKey && document.activeElement === last) {
            ev.preventDefault();
            first.focus();
          }
        }
        return;
      }
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      if (ev.target.tagName === "INPUT" || ev.target.tagName === "TEXTAREA") return;
      if (ev.key === "?") {
        ev.preventDefault();
        if (dom.guideModal.hidden) openGuide();
        else closeGuide();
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
  renderSixAxisBar();
  renderReadLegend();
  renderMoleculeLegend();
  renderGeoLegend();
  renderLevelsStrip();
  renderGrid();
  populateGuide();
  wireEvents();
  syncUI();
})();
