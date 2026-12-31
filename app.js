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
    computeReadLegend: document.getElementById("computeReadLegend"),
    computeActiveMol: document.getElementById("computeActiveMol"),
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
      if (val >= 1e18) return `${+(val / 1e18).toPrecision(2)} EB`;
      if (val >= 1e15) return `${+(val / 1e15).toPrecision(2)} PB`;
      if (val >= 1e12) return `${+(val / 1e12).toPrecision(2)} TB`;
      if (val >= 1e9) return `${+(val / 1e9).toPrecision(2)} GB`;
      if (val >= 1e6) return `${+(val / 1e6).toPrecision(2)} MB`;
      if (val >= 1e3) return `${+(val / 1e3).toPrecision(2)} KB`;
      return `${Math.round(val)} B`;
    }
    if (val >= 1e18) return `${+(val / 1e18).toPrecision(2)}E`;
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
      if (val >= 1e18) return `${(val / 1e18).toFixed(val >= 1e19 ? 0 : 1)} EB`;
      if (val >= 1e15) return `${(val / 1e15).toFixed(val >= 1e16 ? 0 : 1)} PB`;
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
    if (val >= 1e18) return `${(val / 1e18).toFixed(val >= 1e19 ? 0 : 1)}E`;
    if (val >= 1e15) return `${(val / 1e15).toFixed(val >= 1e16 ? 0 : 1)}P`;
    if (val >= 1e12) return `${(val / 1e12).toFixed(val >= 1e13 ? 0 : 2)}T`;
    if (val >= 1e9) return `${(val / 1e9).toFixed(val >= 1e10 ? 0 : 1)}B`;
    if (val >= 1e6) return `${(val / 1e6).toFixed(val >= 1e7 ? 0 : 1)}M`;
    if (val >= 1e3) return `${(val / 1e3).toFixed(0)}k`;
    return `${Math.round(val)}`;
  }

  function evalCostTerms(terms = {}, n, d) {
    const logN = Math.max(1, Math.log2(Math.max(2, n)));
    return (
      (terms.n3 || 0) * n * n * n +
      (terms.n2d || 0) * n * n * d +
      (terms.nd2 || 0) * n * d * d +
      (terms.n2 || 0) * n * n +
      (terms.nlognd || 0) * n * logN * d +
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
    if (depth.kind === "t_log2n") return Math.max(1, (depth.steps || 32) * Math.ceil(Math.log2(n)));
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

  function estimateMonoWidth(text, fontSize = 10) {
    let units = 0;
    for (const ch of String(text)) {
      if (ch === " ") units += 0.52;
      else if (ch === "·" || ch === "." || ch === "(" || ch === ")" || ch === "=") units += 0.52;
      else if (ch === "ₕ") units += 0.45;
      else if (/[A-Z0-9]/.test(ch)) units += 0.66;
      else units += 0.62;
    }
    return units * fontSize + 5;
  }

  function rectOverlapArea(a, b, pad = 2) {
    const ox = Math.min(a.x2 + pad, b.x2 + pad) - Math.max(a.x1 - pad, b.x1 - pad);
    if (ox <= 0) return 0;
    const oy = Math.min(a.y2 + pad, b.y2 + pad) - Math.max(a.y1 - pad, b.y1 - pad);
    return oy > 0 ? ox * oy : 0;
  }

  function circleToRectDistSq(cx, cy, r) {
    const nx = Math.max(r.x1, Math.min(cx, r.x2));
    const ny = Math.max(r.y1, Math.min(cy, r.y2));
    const dx = cx - nx;
    const dy = cy - ny;
    return dx * dx + dy * dy;
  }

  function orient(ax, ay, bx, by, cx, cy) {
    return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  }

  function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
    const o1 = orient(ax, ay, bx, by, cx, cy);
    const o2 = orient(ax, ay, bx, by, dx, dy);
    const o3 = orient(cx, cy, dx, dy, ax, ay);
    const o4 = orient(cx, cy, dx, dy, bx, by);
    return o1 * o2 < 0 && o3 * o4 < 0;
  }

  function segmentHitsRect(x1, y1, x2, y2, r) {
    if (
      (x1 >= r.x1 && x1 <= r.x2 && y1 >= r.y1 && y1 <= r.y2) ||
      (x2 >= r.x1 && x2 <= r.x2 && y2 >= r.y1 && y2 <= r.y2)
    ) {
      return true;
    }
    return (
      segmentsIntersect(x1, y1, x2, y2, r.x1, r.y1, r.x2, r.y1) ||
      segmentsIntersect(x1, y1, x2, y2, r.x2, r.y1, r.x2, r.y2) ||
      segmentsIntersect(x1, y1, x2, y2, r.x2, r.y2, r.x1, r.y2) ||
      segmentsIntersect(x1, y1, x2, y2, r.x1, r.y2, r.x1, r.y1)
    );
  }

  function closestPointOnRect(px, py, r) {
    return {
      x: Math.max(r.x1, Math.min(px, r.x2)),
      y: Math.max(r.y1, Math.min(py, r.y2)),
    };
  }

  function makeBoxFromAnchor(ax, ay, w, h, anchor) {
    const x1 = anchor === "end" ? ax - w : anchor === "middle" ? ax - w / 2 : ax;
    const y2 = ay + 2.5;
    const y1 = y2 - h;
    return { x1, y1, x2: x1 + w, y2, ax, ay, w, h, anchor };
  }

  function buildLabelCandidates(px, py, w, h, bounds, isHorizontalRow) {
    const cands = [];
    const seen = new Set();
    const push = (dx, dy, anchor, tier) => {
      const box = makeBoxFromAnchor(px + dx, py + dy, w, h, anchor);
      // Clamp horizontally/vertically inside plot inner bounds
      let shiftX = 0;
      let shiftY = 0;
      if (box.x1 < bounds.x1) shiftX = bounds.x1 - box.x1;
      else if (box.x2 > bounds.x2) shiftX = bounds.x2 - box.x2;
      if (box.y1 < bounds.y1) shiftY = bounds.y1 - box.y1;
      else if (box.y2 > bounds.y2) shiftY = bounds.y2 - box.y2;
      const cx1 = box.x1 + shiftX;
      const cy1 = box.y1 + shiftY;
      const key = `${Math.round(cx1 / 2)}:${Math.round(cy1 / 2)}`;
      if (seen.has(key)) return;
      seen.add(key);
      const ax = anchor === "end" ? cx1 + w : anchor === "middle" ? cx1 + w / 2 : cx1;
      const ay = cy1 + h - 2.5;
      const cp = closestPointOnRect(px, py, { x1: cx1, y1: cy1, x2: cx1 + w, y2: cy1 + h });
      const dist = Math.hypot(cp.x - px, cp.y - py);
      cands.push({
        x1: cx1,
        y1: cy1,
        x2: cx1 + w,
        y2: cy1 + h,
        ax,
        ay,
        anchor,
        w,
        h,
        dist,
        tier,
      });
    };

    // Tier 0: tight cardinal & diagonal (clean, no leader needed)
    push(10, 4, "start", 0);
    push(-10, 4, "end", 0);
    push(0, -11, "middle", 0.2);
    push(0, 17, "middle", 0.3);
    push(10, -10, "start", 0.5);
    push(-10, -10, "end", 0.5);
    push(10, 16, "start", 0.6);
    push(-10, 16, "end", 0.6);

    // Tier 1+: vertical/radial rings for dense clusters & horizontal D-stacks
    const rings = isHorizontalRow
      ? [28, 44, 60, 78, 98, 120, 144]
      : [24, 38, 54, 72, 92, 114, 138];
    rings.forEach((rad, ri) => {
      const steps = ri < 2 ? 12 : ri < 5 ? 16 : 20;
      for (let i = 0; i < steps; i++) {
        const ang = (i / steps) * Math.PI * 2;
        const dx = Math.cos(ang) * rad;
        const dy = Math.sin(ang) * rad;
        const anchor = dx > 10 ? "start" : dx < -10 ? "end" : "middle";
        push(dx, dy + 3.5, anchor, 1 + ri * 0.5);
      }
      // Extra vertical stack offsets for horizontal rows (A vs D / B vs D)
      if (isHorizontalRow) {
        const stackOffs = [-rad, -rad - 14, rad + 12, rad + 26];
        stackOffs.forEach((sy) => {
          push(0, sy, "middle", 1.1 + ri * 0.5);
          push(22, sy, "start", 1.3 + ri * 0.5);
          push(-22, sy, "end", 1.3 + ri * 0.5);
        });
      }
    });

    // Wide horizontal fan fallbacks along left/right edges when clusters are extreme
    [-64, -46, -28, -10, 10, 28, 46, 64].forEach((sy) => {
      push(-130, sy, "end", 5);
      push(130, sy, "start", 5);
    });

    return cands;
  }

  function layoutComputeLabels(items, bounds, obstacles, isHorizontalRow) {
    // Sort crowded points first so tight clusters claim clean slots before outliers
    const indexed = items.map((it, idx) => {
      let density = 0;
      items.forEach((other, j) => {
        if (idx === j) return;
        const d = Math.hypot(it.px - other.px, it.py - other.py);
        if (d < 90) density += 1 / Math.max(8, d);
      });
      const w = estimateMonoWidth(it.text, 9.8);
      const h = 14;
      return {
        ...it,
        idx,
        w,
        h,
        density,
        candidates: buildLabelCandidates(it.px, it.py, w, h, bounds, isHorizontalRow),
      };
    });

    const order = [...indexed].sort((a, b) => b.density - a.density || a.py - b.py || a.px - b.px);
    const placements = new Array(items.length);

    function scoreCandidate(item, cand, skipIdx) {
      let cost = cand.dist * 1.35 + cand.tier * 3.0;
      const dotR = 10.5;
      const dotRSq = dotR * dotR;

      // Avoid crossing any dot (including other points — hard penalty)
      for (let j = 0; j < indexed.length; j++) {
        const o = indexed[j];
        const ds = circleToRectDistSq(o.px, o.py, cand);
        if (j === item.idx) {
          if (ds < 58) cost += 16000 + (58 - ds) * 80;
        } else if (ds < dotRSq) {
          cost += 18000 + (dotRSq - ds) * 80;
        } else if (ds < 225) {
          cost += (225 - ds) * 1.8;
        }
      }

      // Avoid fixed reference labels / corner hints (soft priority: always yield to dots & dot labels)
      for (let k = 0; k < obstacles.length; k++) {
        const area = rectOverlapArea(cand, obstacles[k], 3);
        if (area > 0) cost += 900 + area * 8;
      }

      // Avoid already-placed labels + discourage leader crossings
      const cpSelf = closestPointOnRect(item.px, item.py, cand);
      const selfHasLeader = cand.dist > 14;
      for (let j = 0; j < placements.length; j++) {
        if (j === skipIdx || !placements[j]) continue;
        const other = placements[j];
        const area = rectOverlapArea(cand, other, 3);
        if (area > 0) cost += 16000 + area * 40;

        if (selfHasLeader && segmentHitsRect(item.px, item.py, cpSelf.x, cpSelf.y, other)) {
          cost += 650;
        }
        const oItem = indexed[j];
        if (other.dist > 14) {
          const cpO = closestPointOnRect(oItem.px, oItem.py, other);
          if (segmentHitsRect(oItem.px, oItem.py, cpO.x, cpO.y, cand)) cost += 650;
          if (selfHasLeader && segmentsIntersect(item.px, item.py, cpSelf.x, cpSelf.y, oItem.px, oItem.py, cpO.x, cpO.y)) {
            cost += 480;
          }
        }
      }

      // Strongly discourage runaway leader lines
      if (cand.dist > 68) cost += (cand.dist - 68) * 6.0;
      if (cand.dist > 110) cost += (cand.dist - 110) * 12.0;
      return cost;
    }

    // Phase 1: greedy density-ordered placement
    for (const item of order) {
      let best = item.candidates[0];
      let bestCost = Infinity;
      for (const cand of item.candidates) {
        const c = scoreCandidate(item, cand, item.idx);
        if (c < bestCost) {
          bestCost = c;
          best = cand;
        }
      }
      placements[item.idx] = best;
    }

    // Phase 2: coordinate-descent refinement (5 passes)
    for (let pass = 0; pass < 5; pass++) {
      let moved = false;
      for (const item of order) {
        const current = placements[item.idx];
        let best = current;
        let bestCost = scoreCandidate(item, current, item.idx);
        for (const cand of item.candidates) {
          const c = scoreCandidate(item, cand, item.idx);
          if (c < bestCost - 0.5) {
            bestCost = c;
            best = cand;
          }
        }
        if (best !== current) {
          placements[item.idx] = best;
          moved = true;
        }
      }
      if (!moved) break;
    }

    return placements;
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

    const W = 880;
    const H = 432;
    const padL = 80;
    const padR = 34;
    const padT = 38;
    const padB = 56;
    const pw = W - padL - padR;
    const ph = H - padT - padB;

    const mapX = (logVal) => padL + ((logVal - xDom.min) / (xDom.max - xDom.min)) * pw;
    const mapY = (logVal) => padT + ph - ((logVal - yDom.min) / (yDom.max - yDom.min)) * ph;

    // Plot pixel coordinates up front so reference labels & dot labels share obstacle avoidance
    const pxPts = pts.map((pt) => ({
      ...pt,
      px: mapX(Math.log10(pt[xId])),
      py: mapY(Math.log10(pt[yId])),
      text: pt.alg.name,
    }));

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

    // Subtle symbolic reference curves / markers (toggleable) + obstacle boxes for label placement
    let refSvg = "";
    const labelObstacles = [];
    if (state.showRefCurves) {
      const lg = (v) => Math.log10(Math.max(1, v));
      if (pair === "AB") {
        const intensities = [
          { ratio: 1, label: isPlain ? "1 op/byte · memory-limited" : "1 FLOP/B · mem-bound" },
          { ratio: 64, label: isPlain ? "64 ops/byte · math-heavy" : "64 FLOP/B · compute-bound" },
        ];
        intensities.forEach((it) => {
          const linePts = [];
          for (let bExp = yDom.min; bExp <= yDom.max; bExp += 0.25) {
            const aExp = bExp + lg(it.ratio);
            if (aExp >= xDom.min && aExp <= xDom.max) {
              linePts.push({ x: mapX(aExp), y: mapY(bExp) });
            }
          }
          if (linePts.length >= 2) {
            const ptsStr = linePts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
            refSvg += `<polyline points="${ptsStr}" fill="none" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.72" />`;

            // Slope-aligned label placed at the quietest interior segment along the diagonal
            const pFirst = linePts[0];
            const pLast = linePts[linePts.length - 1];
            const rad = Math.atan2(pLast.y - pFirst.y, pLast.x - pFirst.x);
            const angle = (rad * 180) / Math.PI;
            const tw = estimateMonoWidth(it.label, 9.2);
            const th = 12;
            const bbW = Math.abs(tw * Math.cos(rad)) + Math.abs(th * Math.sin(rad));
            const bbH = Math.abs(tw * Math.sin(rad)) + Math.abs(th * Math.cos(rad));
            let bestT = it.ratio === 64 ? 0.34 : 0.42;
            let bestScore = -1;
            [0.2, 0.28, 0.36, 0.44, 0.52, 0.6, 0.68].forEach((t) => {
              const mx = pFirst.x + (pLast.x - pFirst.x) * t;
              const my = pFirst.y + (pLast.y - pFirst.y) * t;
              if (mx < padL + bbW * 0.55 || mx > padL + pw - bbW * 0.55 || my < padT + bbH * 0.55 + 12 || my > padT + ph - bbH * 0.55 - 24) return;
              let minD = Infinity;
              pxPts.forEach((dp) => {
                const dd = Math.hypot(dp.px - mx, dp.py - my);
                if (dd < minD) minD = dd;
              });
              if (minD > bestScore) {
                bestScore = minD;
                bestT = t;
              }
            });
            const lx = pFirst.x + (pLast.x - pFirst.x) * bestT;
            const ly = pFirst.y + (pLast.y - pFirst.y) * bestT + (it.ratio === 64 ? 13 : -7);
            refSvg += `<text class="compute-ref-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" transform="rotate(${angle.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})" font-size="9.2" fill="var(--ink-muted)" font-family="var(--font-mono)" paint-order="stroke" stroke="var(--bg-surface)" stroke-width="3.2" opacity="0.92">${escapeHtml(it.label)}</text>`;
            // Reserve 3 small guard boxes along the sloped text centerline (avoids oversized rotated AABB)
            const ux = Math.cos(rad);
            const uy = Math.sin(rad);
            [-0.32, 0, 0.32].forEach((f) => {
              const gx = lx + ux * tw * f;
              const gy = ly + uy * tw * f - 3;
              labelObstacles.push({ x1: gx - 16, y1: gy - 7, x2: gx + 16, y2: gy + 7 });
            });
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
            const ly = ln.y === 0 ? Math.min(padT + ph - 8, py - 6) : Math.max(padT + 13, py - 7);
            const lw = estimateMonoWidth(ln.label, 9.2);
            const lx = rightAlign ? padL + pw - 8 : padL + 8;
            refSvg += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${padL + pw}" y2="${py.toFixed(1)}" stroke="var(--cd)" stroke-width="1.15" stroke-dasharray="5 5" opacity="0.46" />`;
            refSvg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${rightAlign ? "end" : "start"}" font-size="9.2" fill="var(--cd)" font-family="var(--font-mono)" paint-order="stroke" stroke="var(--bg-surface)" stroke-width="3" opacity="0.92">${escapeHtml(ln.label)}</text>`;
            labelObstacles.push(makeBoxFromAnchor(lx, ly, lw, 12, rightAlign ? "end" : "start"));
          }
        });
      }

      const xRefsRaw =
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
      // Sort xRefs left-to-right and stagger onto a second row if two top labels would collide
      const xRefs = xRefsRaw
        .filter((xr) => xr.x >= xDom.min && xr.x <= xDom.max)
        .map((xr) => {
          const px = mapX(xr.x);
          const w = estimateMonoWidth(xr.label, 9.2);
          const clampedX = Math.max(padL + w / 2 + 2, Math.min(padL + pw - w / 2 - 2, px));
          return { ...xr, px, labelX: clampedX, w, row: 0 };
        })
        .sort((a, b) => a.labelX - b.labelX);
      const rowRight = [-Infinity, -Infinity];
      xRefs.forEach((xr) => {
        const left = xr.labelX - xr.w / 2 - 4;
        if (left < rowRight[0]) {
          xr.row = 1;
          rowRight[1] = Math.max(rowRight[1], xr.labelX + xr.w / 2 + 4);
        } else {
          xr.row = 0;
          rowRight[0] = xr.labelX + xr.w / 2 + 4;
        }
        const ly = xr.row === 0 ? padT - 9 : padT - 22;
        refSvg += `<line x1="${xr.px.toFixed(1)}" y1="${padT}" x2="${xr.px.toFixed(1)}" y2="${padT + ph}" stroke="var(--ca)" stroke-width="1.0" stroke-dasharray="3 4" opacity="0.32" />`;
        refSvg += `<text x="${xr.labelX.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9.2" fill="var(--ca)" font-family="var(--font-mono)" opacity="0.9">${escapeHtml(xr.label)}</text>`;
      });
    }

    // Corner Pareto hint (registered as obstacle so dot labels avoid it)
    const cornerLabel = isPlain
      ? `↙ Better: lower ${xDom.short.toLowerCase()} & ${yDom.short.toLowerCase()}`
      : `↙ Pareto optimum (lower ${xId} & lower ${yId})`;
    const cornerX = padL + 10;
    const cornerY = padT + ph - 10;
    const cornerSvg = `
      <text x="${cornerX}" y="${cornerY}" font-family="var(--font-mono)" font-size="9.3" fill="var(--r1)" font-weight="600" opacity="0.9"
        paint-order="stroke" stroke="var(--bg-surface)" stroke-width="3.2">
        ${escapeHtml(cornerLabel)}
      </text>
    `;
    labelObstacles.push(makeBoxFromAnchor(cornerX, cornerY, estimateMonoWidth(cornerLabel, 9.3), 12, "start"));

    // Empty state centered cleanly inside the plot frame (only when no algorithms exist)
    const cx = padL + pw / 2;
    const cy = padT + ph / 2;
    const emptySvg =
      pxPts.length === 0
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

    // Filter match helper (Read Algebra and/or Molecule filter shared with State view)
    const hasFilter = state.readFilter !== null || state.moleculeFilter !== null;
    const matchesFilter = (entry) => {
      if (state.readFilter !== null && entry.read !== state.readFilter) return false;
      if (state.moleculeFilter && !entry.molecules?.includes(state.moleculeFilter)) return false;
      return true;
    };

    // Allotrope links — connect algorithms belonging to the same primitive
    let linksSvg = "";
    const byEntry = new Map();
    pxPts.forEach((pt) => {
      const list = byEntry.get(pt.entry.id) || [];
      list.push(pt);
      byEntry.set(pt.entry.id, list);
    });
    byEntry.forEach((list) => {
      if (list.length < 2) return;
      const ordered = [...list].sort((a, b) => a[yId] - b[yId] || a[xId] - b[xId]);
      const dim = hasFilter && !matchesFilter(ordered[0].entry);
      const clr = READ_COLOR_VARS[ordered[0].entry.read].color;
      for (let i = 0; i < ordered.length - 1; i++) {
        const a = ordered[i];
        const b = ordered[i + 1];
        linksSvg += `<line class="compute-link${dim ? " is-dimmed" : ""}" data-entry-id="${escapeHtml(a.entry.id)}" x1="${a.px.toFixed(1)}" y1="${a.py.toFixed(1)}" x2="${b.px.toFixed(1)}" y2="${b.py.toFixed(1)}" stroke="${clr}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.62" />`;
      }
    });

    // Non-dominated Pareto frontier polyline (lower X & lower Y)
    let paretoSvg = "";
    if (pxPts.length >= 2) {
      const sorted = [...pxPts].sort((a, b) => a[xId] - b[xId] || a[yId] - b[yId]);
      const frontier = [];
      let bestY = Infinity;
      sorted.forEach((pt) => {
        if (pt[yId] < bestY * 0.999) {
          frontier.push(pt);
          bestY = pt[yId];
        }
      });
      if (frontier.length >= 2) {
        const fPts = frontier.map((pt) => `${pt.px.toFixed(1)},${pt.py.toFixed(1)}`).join(" ");
        paretoSvg = `<polyline points="${fPts}" fill="none" stroke="var(--r1)" stroke-width="1.6" opacity="0.48" />`;
      }
    }

    // Automatic collision-free label placement (works across all 3 pairs × 4 lengths × 3 widths)
    const plotBounds = {
      x1: padL + 6,
      y1: padT + 6,
      x2: padL + pw - 6,
      y2: padT + ph - 6,
    };
    const isHorizontalRow = pair === "AD" || pair === "BD";
    const placements = layoutComputeLabels(pxPts, plotBounds, labelObstacles, isHorizontalRow);

    // Three-layer SVG: leader lines → dots → interactive haloed labels on top
    let leadersSvg = "";
    let ptsSvg = "";
    let labelsSvg = "";
    const sel = state.selection;
    const ptMetaByAlg = new Map();

    pxPts.forEach((pt, idx) => {
      const pl = placements[idx];
      const clr = READ_COLOR_VARS[pt.entry.read].color;
      const clrSoft = READ_COLOR_VARS[pt.entry.read].soft;
      const dim = hasFilter && !matchesFilter(pt.entry);
      const isSelected =
        sel?.kind === "slot" &&
        sel.p === pt.entry.period &&
        sel.w === pt.entry.write &&
        sel.r === pt.entry.read &&
        (!sel.algId || sel.algId === pt.alg.id);

      const cp = closestPointOnRect(pt.px, pt.py, pl);
      const gap = Math.hypot(cp.x - pt.px, cp.y - pt.py);
      if (gap > 14) {
        const ux = (cp.x - pt.px) / gap;
        const uy = (cp.y - pt.py) / gap;
        const lx1 = pt.px + ux * 7.8;
        const ly1 = pt.py + uy * 7.8;
        const lx2 = cp.x - ux * 3.0;
        const ly2 = cp.y - uy * 3.0;
        leadersSvg += `<line class="compute-leader${dim ? " is-dimmed" : ""}" data-entry-id="${escapeHtml(pt.entry.id)}" data-alg-id="${escapeHtml(pt.alg.id)}" x1="${lx1.toFixed(1)}" y1="${ly1.toFixed(1)}" x2="${lx2.toFixed(1)}" y2="${ly2.toFixed(1)}" stroke="var(--ink-faint)" stroke-width="0.95" opacity="0.62" />`;
      }

      const ariaDesc = `${pt.alg.fullName}. A = ${fmtValHuman("A", pt.A)} ops, B = ${fmtValHuman("B", pt.B)}, D = ${fmtValHuman("D", pt.D)} steps`;
      ptsSvg += `
        <g class="compute-pt${isSelected ? " selected" : ""}${dim ? " is-dimmed" : ""}" data-entry-id="${escapeHtml(pt.entry.id)}" data-alg-id="${escapeHtml(pt.alg.id)}" role="button" tabindex="0" aria-label="${escapeHtml(ariaDesc)}">
          <circle class="pt-ring" cx="${pt.px.toFixed(1)}" cy="${pt.py.toFixed(1)}" r="11" fill="${clr}" opacity="0.16" />
          <circle class="pt-core" cx="${pt.px.toFixed(1)}" cy="${pt.py.toFixed(1)}" r="5.5" fill="${clr}" stroke="var(--bg-surface)" stroke-width="1.8" />
        </g>
      `;
      labelsSvg += `
        <text class="compute-label${isSelected ? " selected" : ""}${dim ? " is-dimmed" : ""}"
          data-entry-id="${escapeHtml(pt.entry.id)}" data-alg-id="${escapeHtml(pt.alg.id)}"
          x="${pl.ax.toFixed(1)}" y="${pl.ay.toFixed(1)}" text-anchor="${pl.anchor}"
          font-family="var(--font-mono)" font-size="9.8" font-weight="700" fill="var(--ink-primary)"
          paint-order="stroke" stroke="var(--bg-surface)" stroke-width="3.4" stroke-linejoin="round"
          tabindex="-1">
          ${escapeHtml(pt.alg.name)}
        </text>
      `;

      ptMetaByAlg.set(pt.alg.id, {
        pt,
        clr,
        clrSoft,
        coord: `P${pt.entry.period}·W${pt.entry.write}·R${pt.entry.read}`,
        intensity: pt.A / Math.max(1, pt.B),
      });
    });

    dom.computeCanvasWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Quantitative log-log compute plot: ${escapeHtml(xDom.label)} versus ${escapeHtml(yDom.label)}">
        <rect x="${padL}" y="${padT}" width="${pw}" height="${ph}" rx="4" fill="var(--bg-surface)" stroke="var(--border-soft)" stroke-width="1" />
        ${gridSvg}
        ${refSvg}
        ${paretoSvg}
        ${linksSvg}
        ${leadersSvg}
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
      <div class="compute-tooltip" id="computeTooltip" role="tooltip" aria-hidden="true"></div>
    `;

    const svgEl = dom.computeCanvasWrap.querySelector("svg");
    const tooltip = dom.computeCanvasWrap.querySelector("#computeTooltip");

    const showHover = (entryId, algId, targetEl) => {
      const meta = ptMetaByAlg.get(algId);
      if (!meta || !tooltip) return;
      dom.computeCanvasWrap.querySelectorAll(".compute-pt, .compute-label, .compute-leader").forEach((el) => {
        const sameAlg = el.dataset.algId === algId;
        const sameEntry = el.dataset.entryId === entryId;
        el.classList.toggle("is-hovered", sameAlg);
        el.classList.toggle("is-dimmed", !sameEntry);
      });
      dom.computeCanvasWrap.querySelectorAll(".compute-link").forEach((el) => {
        const sameEntry = el.dataset.entryId === entryId;
        el.classList.toggle("is-sibling", sameEntry);
        el.classList.toggle("is-dimmed", !sameEntry);
      });

      const { pt, clr, clrSoft, coord, intensity } = meta;
      const aiText = intensity >= 100 ? `${Math.round(intensity)}` : intensity >= 10 ? intensity.toFixed(1) : intensity.toFixed(2);
      tooltip.innerHTML = `
        <div class="ct-head">
          <span class="ct-title">${escapeHtml(pt.alg.name)}</span>
          <span class="ct-badge" style="color:${clr};background:${clrSoft}">${escapeHtml(pt.entry.symbol)} · ${coord}</span>
        </div>
        <div class="ct-sub">${escapeHtml(pt.alg.fullName)}</div>
        <div class="ct-grid">
          <div class="ct-metric"><span>Math (A)</span><code>${fmtValHuman("A", pt.A)}</code></div>
          <div class="ct-metric"><span>Bytes (B)</span><code>${fmtValHuman("B", pt.B)}</code></div>
          <div class="ct-metric"><span>Depth (D)</span><code>${fmtValHuman("D", pt.D)}</code></div>
          <div class="ct-metric"><span>A / B</span><code>${aiText} op/B</code></div>
        </div>
        <div class="ct-hint">Click to inspect · same-primitive allotropes highlighted</div>
      `;
      tooltip.classList.add("visible");
      tooltip.setAttribute("aria-hidden", "false");

      // Position tooltip opposite the label/cluster so both the dot and its own label stay visible
      const wrapRect = dom.computeCanvasWrap.getBoundingClientRect();
      const svgRect = svgEl.getBoundingClientRect();
      const dotX = (pt.px / W) * svgRect.width + (svgRect.left - wrapRect.left);
      const dotY = (pt.py / H) * svgRect.height + (svgRect.top - wrapRect.top);
      const tw = tooltip.offsetWidth || 240;
      const th = tooltip.offsetHeight || 110;
      const pl = placements[pxPts.findIndex((item) => item.alg.id === algId)];
      const preferRight = pl ? pl.ax < pt.px : dotX < wrapRect.width * 0.5;
      let left = preferRight ? dotX + 20 : dotX - tw - 20;
      if (left + tw > wrapRect.width - 8) left = dotX - tw - 20;
      if (left < 8) left = dotX + 20;
      left = Math.max(8, Math.min(wrapRect.width - tw - 8, left));
      // Vertically nudge away from dot cluster row when space allows
      let top = dotY > wrapRect.height * 0.52 ? dotY - th - 16 : dotY + 18;
      if (top < 8) top = dotY + 18;
      if (top + th > wrapRect.height - 8) top = dotY - th - 16;
      top = Math.max(8, Math.min(wrapRect.height - th - 8, top));
      tooltip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
    };

    const clearHover = () => {
      if (tooltip) {
        tooltip.classList.remove("visible");
        tooltip.setAttribute("aria-hidden", "true");
      }
      dom.computeCanvasWrap.querySelectorAll(".compute-pt, .compute-label, .compute-leader").forEach((el) => {
        el.classList.remove("is-hovered");
        const e = entries.find((item) => item.id === el.dataset.entryId);
        el.classList.toggle("is-dimmed", hasFilter && (!e || !matchesFilter(e)));
      });
      dom.computeCanvasWrap.querySelectorAll(".compute-link").forEach((el) => {
        el.classList.remove("is-sibling");
        const e = entries.find((item) => item.id === el.dataset.entryId);
        el.classList.toggle("is-dimmed", hasFilter && (!e || !matchesFilter(e)));
      });
    };

    const bindInteractive = (el) => {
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
      el.addEventListener("mouseenter", () => showHover(el.dataset.entryId, el.dataset.algId, el));
      el.addEventListener("mouseleave", clearHover);
      el.addEventListener("focus", () => showHover(el.dataset.entryId, el.dataset.algId, el));
      el.addEventListener("blur", clearHover);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open();
        }
      });
    };

    dom.computeCanvasWrap.querySelectorAll(".compute-pt, .compute-label").forEach(bindInteractive);

    if (dom.computeSummary) {
      const mWord = molecules.length === 1 ? "molecule" : "molecules";
      const shownCount = hasFilter ? pxPts.filter((p) => matchesFilter(p.entry)).length : pxPts.length;
      dom.computeSummary.textContent = hasFilter
        ? `Showing ${shownCount} / ${pxPts.length} algorithms across ${entries.length} primitives:`
        : `${pxPts.length} algorithms across ${entries.length} primitives (${molecules.length} ${mWord}):`;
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

  function renderReadLegendInto(container, toggleSelection) {
    if (!container) return;
    container.innerHTML = "";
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
        if (toggleSelection) state.selection = { kind: "read", index: r.index };
        syncUI();
      });
      container.appendChild(btn);
    });
  }

  function renderReadLegend() {
    renderReadLegendInto(dom.readLegend, true);
    renderReadLegendInto(dom.computeReadLegend, false);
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
        const realizations = algs.flatMap((a) =>
          (a.realizations || []).map((rz) => ({ algName: a.name, ...rz }))
        );
        const level3Html = realizations.length
          ? `<div class="realization-list">
               ${realizations
                 .map(
                   (rz) => `
                 <div class="realization-card">
                   <div class="realization-head">
                     <strong>${escapeHtml(rz.hardware)} · ${escapeHtml(rz.precision)}</strong>
                     <span class="realization-metric">${escapeHtml(rz.throughput)}</span>
                   </div>
                   <div class="realization-meta"><code>${escapeHtml(rz.algName)}</code> · ${escapeHtml(rz.notes)} <em>(${escapeHtml(rz.source)})</em></div>
                 </div>`
                 )
                 .join("")}
             </div>`
          : `<div class="level-slot-box">
               <strong>No isolated kernel benchmarks yet</strong>
               ${
                 entry.molecules?.includes("transformer-2017")
                   ? `Paper context: 8× NVIDIA P100 GPUs (end-to-end training of the full Transformer molecule, not isolated ${escapeHtml(entry.symbol)} kernel throughput/energy).`
                   : `No empirical hardware runs attached yet for ${escapeHtml(entry.symbol)} (throughput, latency, memory, energy across GPUs/accelerators).`
               }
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
            <div class="insp-block-label">Level 3 · Realization (Measured Properties${realizations.length ? ` · ${realizations.length}` : ""})</div>
            ${level3Html}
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
        const realizations = algs.flatMap((a) =>
          (a.realizations || []).map((rz) => ({ algName: a.name, ...rz }))
        );
        const level3Html = realizations.length
          ? `<div class="realization-list">
               ${realizations
                 .map(
                   (rz) => `
                 <div class="realization-card">
                   <div class="realization-head">
                     <strong>${escapeHtml(rz.hardware)} · ${escapeHtml(rz.precision)}</strong>
                     <span class="realization-metric">${escapeHtml(rz.throughput)}</span>
                   </div>
                   <div class="realization-meta"><code>${escapeHtml(rz.algName)}</code> · ${escapeHtml(rz.notes)} <em>(${escapeHtml(rz.source)})</em></div>
                 </div>`
                 )
                 .join("")}
             </div>`
          : `<div class="level-slot-box">
               <strong>No isolated kernel benchmarks yet</strong>
               ${
                 entry.molecules?.includes("transformer-2017")
                   ? `Paper context: 8× NVIDIA P100 GPUs (end-to-end training of the full Transformer molecule, not isolated ${escapeHtml(entry.symbol)} kernel throughput/energy).`
                   : `No empirical hardware runs attached yet for ${escapeHtml(entry.symbol)} (throughput, latency, memory, energy across GPUs/accelerators).`
               }
             </div>`;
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
        const realizations = algs.flatMap((a) =>
          (a.realizations || []).map((rz) => ({ algName: a.name, ...rz }))
        );
        const level3Html = realizations.length
          ? `<div class="realization-list">
               ${realizations
                 .map(
                   (rz) => `
                 <div class="realization-card">
                   <div class="realization-head">
                     <strong>${escapeHtml(rz.hardware)} · ${escapeHtml(rz.precision)}</strong>
                     <span class="realization-metric">${escapeHtml(rz.throughput)}</span>
                   </div>
                   <div class="realization-meta"><code>${escapeHtml(rz.algName)}</code> · ${escapeHtml(rz.notes)} <em>(${escapeHtml(rz.source)})</em></div>
                 </div>`
                 )
                 .join("")}
             </div>`
          : `<div class="level-slot-box">
               <strong>No isolated kernel benchmarks yet</strong>
               ${
                 entry.molecules?.includes("transformer-2017")
                   ? `Paper context: 8× NVIDIA P100 GPUs (end-to-end training of the full Transformer molecule, not isolated ${escapeHtml(entry.symbol)} kernel throughput/energy).`
                   : `No empirical hardware runs attached yet for ${escapeHtml(entry.symbol)} (throughput, latency, memory, energy across GPUs/accelerators).`
               }
             </div>`;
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
        <div class="insp-kicker">6-Axis Unified Atlas · v0.29.0</div>
        <h2 class="insp-title">125 Models, 23 Atoms</h2>
        <p class="insp-prose" style="margin-top:8px">
          <strong>${entries.length} primitives</strong> · <strong>${algorithmCount} algorithms</strong> · <strong>${realizationCount} realizations</strong> · <strong>${molecules.length} molecules</strong> — mathematical-rigor pass: added <code>Tri · Attn</code> alongside <code>Tri · Mult</code>, explicit HBM tile re-read terms on <code>FA-1/2/3/4</code> &amp; <code>dLLM</code>, exact FP32 <code>S+P</code> traffic on <code>Sda · Prefill</code>, explicit <code>O(n log n·d)</code> bandwidth on <code>LogLA</code>, ODE/FFT/amortized caveats, and disambiguated <code>P1</code> cell names.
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
      const active = b.dataset.pair === state.computePair;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-n]").forEach((b) => {
      const active = Number(b.dataset.n) === state.n;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-d]").forEach((b) => {
      const active = Number(b.dataset.d) === state.d;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    // Read filter state (synced across State & Compute legends)
    dom.grid.classList.toggle("filter-read", state.readFilter !== null);
    dom.clearReadBtn.hidden = state.readFilter === null;
    [dom.readLegend, dom.computeReadLegend].forEach((container) => {
      container?.querySelectorAll(".read-chip").forEach((chip) => {
        const idx = Number(chip.dataset.readIndex);
        const active = state.readFilter === idx;
        chip.classList.toggle("active", active);
        chip.setAttribute("aria-pressed", String(active));
      });
    });

    // Active molecule filter pill on Compute view
    if (dom.computeActiveMol) {
      const mol = state.moleculeFilter ? molecules.find((m) => m.id === state.moleculeFilter) : null;
      dom.computeActiveMol.hidden = !mol;
      if (mol) {
        dom.computeActiveMol.textContent = `● ${mol.name} ×`;
      }
    }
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

    dom.computeActiveMol?.addEventListener("click", () => {
      state.moleculeFilter = null;
      if (state.selection?.kind === "molecule") state.selection = null;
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
        state.moleculeFilter = null;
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
