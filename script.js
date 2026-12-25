// ════════════════════════════════════════════════════════════════
// TUNISIAN VALUES — HOME PAGE INTERACTIVITY
// ════════════════════════════════════════════════════════════════
(function () {
  const axesOrder =
    typeof axes !== "undefined"
      ? axes
      : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];

  let activeAxis = axesOrder[0] || "pana";

  function tr(key, fallback) {
    if (window.TV && typeof window.TV.tr === "function") {
      const v = window.TV.tr(key);
      if (v && v !== key) return v;
    }
    return fallback;
  }

  function renderPortraitsStrip() {
    const strip = document.getElementById("hero-portraits-strip");
    if (!strip || typeof personalities === "undefined") return;
    const preferredIds = [
      "habib_bourguiba",
      "moncef_bey",
      "ahmed_mestiri",
      "maya_jribi",
      "chokri_belaid",
      "kais_saied",
    ];
    const picked = [];
    preferredIds.forEach((id) => {
      const found = personalities.find((p) => p.id === id && p.image);
      if (found) picked.push(found);
    });
    personalities.forEach((p) => {
      if (picked.length < 6 && p.image && !picked.includes(p)) picked.push(p);
    });

    const extra = Math.max(0, personalities.length - picked.length);
    strip.innerHTML =
      picked
        .map(
          (p) => `
          <img
            src="${p.image}"
            alt="${p.name}"
            title="${p.name}"
            class="w-10 h-10 rounded-full object-cover ring-2 ring-[#0b0d14] bg-slate-800 shadow-md"
            onerror="this.style.display='none'"
          />`,
        )
        .join("") +
      (extra > 0
        ? `<span class="w-10 h-10 rounded-full ring-2 ring-[#0b0d14] bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-[11px] font-semibold text-slate-100 tabular-nums">+${extra}</span>`
        : "");
  }

  function renderPartiesBento() {
    const countEl = document.getElementById("bento-party-count");
    const strip = document.getElementById("bento-parties-strip");
    if (typeof ideologies === "undefined") return;
    if (countEl) countEl.textContent = String(ideologies.length);
    if (!strip) return;
    const withLogos = ideologies.filter((p) => p.image).slice(0, 6);
    strip.className = "flex flex-wrap items-center gap-2";
    strip.innerHTML =
      withLogos
        .map(
          (p) => `
          <div class="w-10 h-10 glass-tile p-1.5 flex items-center justify-center flex-shrink-0" style="border-radius:12px;" title="${p.name}">
            <img src="${p.image}" alt="${p.name}" class="w-full h-full object-contain" onerror="this.parentElement.style.display='none'" />
          </div>`,
        )
        .join("") +
      (ideologies.length > withLogos.length
        ? `<span class="h-10 px-3 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-xs font-semibold text-slate-100 tabular-nums flex-shrink-0">+${ideologies.length - withLogos.length}</span>`
        : "");
  }

  function renderMiniHemicycle() {
    const svg = document.getElementById("mini-hemicycle-svg");
    if (!svg) return;
    const cx = 90;
    const cy = 92;
    const rows = [
      { r: 34, n: 10 },
      { r: 48, n: 14 },
      { r: 62, n: 18 },
      { r: 76, n: 22 },
    ];
    const palette = [
      "#e11d48",
      "#fb7185",
      "#f97316",
      "#a855f7",
      "#38bdf8",
      "#10b981",
      "#34d399",
    ];
    let dots = [];
    rows.forEach((row) => {
      for (let i = 0; i < row.n; i++) {
        const angle = Math.PI - (Math.PI * (i + 0.5)) / row.n;
        dots.push({
          x: cx + row.r * Math.cos(angle),
          y: cy - row.r * Math.sin(angle),
          angle,
        });
      }
    });
    dots.sort((a, b) => b.angle - a.angle);
    svg.innerHTML =
      `<line x1="${cx}" y1="${cy - 28}" x2="${cx}" y2="${cy - 82}" stroke="rgba(255,255,255,0.2)" stroke-width="1.2" stroke-dasharray="3 3" />` +
      dots
        .map((d, idx) => {
          const ci = Math.min(
            palette.length - 1,
            Math.floor((idx / dots.length) * palette.length),
          );
          return `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="3.4" fill="${palette[ci]}" opacity="0.92" />`;
        })
        .join("");
  }

  function renderAxisExplorer() {
    const chipsEl = document.getElementById("axis-explorer-chips");
    if (!chipsEl || typeof axesConfig === "undefined") return;

    chipsEl.innerHTML = axesOrder
      .map((ax) => {
        const name = tr("ax_" + ax, axesConfig[ax]?.name || ax);
        return `<button type="button" data-axis-chip="${ax}" class="tv-axis-chip ${ax === activeAxis ? "active" : ""}">${name}</button>`;
      })
      .join("");

    chipsEl.querySelectorAll("[data-axis-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAxis = btn.getAttribute("data-axis-chip");
        updateAxisPanel();
        chipsEl.querySelectorAll("[data-axis-chip]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-axis-chip") === activeAxis);
        });
      });
    });

    updateAxisPanel();
  }

  function updateAxisPanel() {
    const cfg = typeof axesConfig !== "undefined" ? axesConfig[activeAxis] : null;
    if (!cfg) return;
    const leftEl = document.getElementById("axis-exp-left");
    const rightEl = document.getElementById("axis-exp-right");
    const barEl = document.getElementById("axis-exp-bar");
    const descEl = document.getElementById("axis-exp-desc");
    const panel = document.getElementById("axis-explorer-panel");

    const cL = window.tvAxisColor ? window.tvAxisColor(cfg.leftColor) : cfg.leftColor;
    const cR = window.tvAxisColor ? window.tvAxisColor(cfg.rightColor) : cfg.rightColor;

    if (panel) panel.style.opacity = "0.6";
    setTimeout(() => {
      if (leftEl) {
        leftEl.textContent = tr("ax_" + activeAxis + "_left", cfg.leftLabel);
        leftEl.style.color = cL;
      }
      if (rightEl) {
        rightEl.textContent = tr("ax_" + activeAxis + "_right", cfg.rightLabel);
        rightEl.style.color = cR;
      }
      if (barEl) {
        barEl.style.background = `linear-gradient(90deg, ${cL} 0%, rgba(148,163,184,0.35) 50%, ${cR} 100%)`;
      }
      if (descEl) {
        descEl.textContent = tr("ax_desc_" + activeAxis, "");
      }
      if (panel) panel.style.opacity = "1";
    }, 60);
  }

  function renderIntlStrip() {
    const el = document.getElementById("intl-flags-strip");
    if (!el || typeof window.tvFlagHTML !== "function") return;
    const items = [
      { code: "tn", label: "Tunisie" },
      { code: "fr", label: "France" },
      { code: "be", label: "Belgique" },
      { code: "qc", label: "Québec" },
    ];
    el.innerHTML = items
      .map(
        (it) => `
        <div class="glass-sub px-3.5 py-3 flex items-center gap-3">
          ${window.tvFlagHTML(it.code, "tv-flag-md")}
          <span class="text-xs sm:text-sm font-medium text-slate-100 truncate">${it.label}</span>
        </div>`,
      )
      .join("");
  }

  function renderSavedProfileTeaser() {
    const card = document.getElementById("saved-profile-card");
    const tile = document.getElementById("saved-party-tile");
    const nameEl = document.getElementById("saved-party-name");
    if (!card || !tile || !nameEl) return;

    try {
      const saved = localStorage.getItem("tv_latest_results");
      if (!saved) return;
      const rawParsed = JSON.parse(saved);
      const parsed =
        rawParsed && rawParsed.axes && typeof normalizeStoredProfile === "function"
          ? normalizeStoredProfile(rawParsed)
          : rawParsed;
      if (!parsed || !parsed.axes || typeof ideologies === "undefined" || typeof cosineSimilarity !== "function") return;

      const uv = {};
      axesOrder.forEach((ax) => {
        const a = parsed.axes[ax] || { s: 0, n: 0, m: 0 };
        const s = parseFloat(a.s || 0);
        const n = parseFloat(a.n || 0);
        const m = parseFloat(a.m || 0);
        let l = 0, r = 0;
        if (m > 0) {
          const neutral = (n / m) * 100;
          const dm = m - n;
          if (dm > 0) {
            const dp = 100 - neutral;
            l = ((s + dm) / (2 * dm)) * dp;
            r = dp - l;
          }
        }
        uv[ax] = pctToVector(l, r);
      });

      const ua = parsed.answers || {};
      const popRes =
        typeof getEffectivePopulism === "function" && typeof questions !== "undefined"
          ? getEffectivePopulism(ua, parsed.stages, questions)
          : { ready: typeof questions !== "undefined", score: typeof questions !== "undefined" ? calculatePopulismScore(ua, questions) : 0 };
      const popReady = Boolean(popRes.ready);
      const pop = popRes.score || 0;
      const weights = {};
      axesOrder.forEach((ax) => (weights[ax] = 1));

      let best = null;
      ideologies.forEach((party) => {
        const rv = typeof getEntityRangeVector === "function" ? getEntityRangeVector(party, popReady) : party.range_vector;
        const pm = {};
        axesOrder.forEach((ax) => {
          pm[ax] = (rv[ax][0] + rv[ax][1]) / 2;
        });
        let vet = false;
        ["demo", "reli", "econ"].forEach((ax) => {
          const mn = Math.min(rv[ax][0], rv[ax][1]);
          const mx = Math.max(rv[ax][0], rv[ax][1]);
          const dist = uv[ax] < mn ? mn - uv[ax] : uv[ax] > mx ? uv[ax] - mx : 0;
          if (dist > 100) vet = true;
        });
        if (party.vetos) {
          for (const q in party.vetos) {
            const rule = party.vetos[q];
            const triggered =
              typeof evaluateVetoRule === "function"
                ? evaluateVetoRule(ua, q, rule)
                : ua[q] !== undefined && ((rule.type === "greater" && ua[q] > rule.val) || (rule.type === "less" && ua[q] < rule.val));
            if (triggered) vet = true;
          }
        }
        const sim = cosineSimilarity(uv, pm, weights);
        const base = (sim + 1) * 50;
        let pen = 0;
        axesOrder.forEach((ax) => {
          const mn = Math.min(rv[ax][0], rv[ax][1]);
          const mx = Math.max(rv[ax][0], rv[ax][1]);
          const dist = uv[ax] < mn ? mn - uv[ax] : uv[ax] > mx ? uv[ax] - mx : 0;
          pen += dist * 0.2;
        });
        const popPenalty = popReady ? Math.round(Math.abs(pop - party.populism) * 0.12) : 0;
        const score = vet ? 0 : Math.max(0, Math.min(100, Math.round(base - pen) - popPenalty));
        if (!best || score > best.score) best = { party, score };
      });

      if (best && best.party) {
        nameEl.textContent =
          best.score >= 50
            ? best.party.name
            : tr("results_independent", "Indépendant / Sans Affiliation");
        tile.innerHTML =
          best.score >= 50 && best.party.image
            ? `<img src="${best.party.image}" alt="${best.party.name}" class="w-full h-full object-contain" />`
            : `<svg class="w-6 h-6 text-slate-500" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 16.5a9.5 9.5 0 0 1 19 0"/><path d="M6.2 16.5a5.8 5.8 0 0 1 11.6 0"/><path d="M9.9 16.5a2.1 2.1 0 0 1 4.2 0"/></svg>`;
        card.classList.remove("hidden");
      }
    } catch (e) {
      // Ignore invalid localStorage payload
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPortraitsStrip();
    renderPartiesBento();
    renderMiniHemicycle();
    renderAxisExplorer();
    renderIntlStrip();
    renderSavedProfileTeaser();
  });

  document.addEventListener("tv:langchange", () => {
    renderAxisExplorer();
    renderSavedProfileTeaser();
  });
})();
