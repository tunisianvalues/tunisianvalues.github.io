// ════════════════════════════════════════════════════════════════
// TUNISIAN VALUES — SHARED UI SHELL
// Exact 3:2 inline vector flags, Ambient Refraction, Desktop Top Nav & Mobile Dock, Open Link Modal
// ════════════════════════════════════════════════════════════════
(function () {
  // Official vector flags from flag-icons (Bootstrap/Lipis 4:3) + Wikimedia Flag of Quebec, with local fallbacks
  const FLAG_SOURCES = {
    tn: {
      src: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/tn.svg",
      fallback: "images/flag_tn.svg",
      alt: "Tunisie",
    },
    fr: {
      src: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/fr.svg",
      fallback: "images/flag_fr.svg",
      alt: "France",
    },
    be: {
      src: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/be.svg",
      fallback: "images/flag_be.svg",
      alt: "Belgique",
    },
    gb: {
      src: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/gb.svg",
      fallback: "",
      alt: "English",
    },
    qc: {
      src: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Flag_of_Quebec.svg",
      fallback: "images/flag_qc.svg",
      alt: "Québec",
    },
  };

  window.tvFlagHTML = function (code, sizeClass) {
    const raw = String(code || "").toLowerCase();
    const alias = { uk: "gb", en: "gb", "ca-qc": "qc" };
    const key = alias[raw] || raw;
    const sz = sizeClass || "tv-flag-sm";
    const entry = FLAG_SOURCES[key];
    if (entry) {
      const errAttr = entry.fallback
        ? `onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${entry.fallback}';}"`
        : "";
      return `<span class="tv-flag ${sz}" aria-hidden="true"><img src="${entry.src}" alt="${entry.alt}" referrerpolicy="no-referrer" ${errAttr} class="w-full h-full object-cover block" /></span>`;
    }
    const iso = encodeURIComponent(key);
    return `<span class="tv-flag ${sz}" aria-hidden="true"><img src="https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/${iso}.svg" alt="${iso}" referrerpolicy="no-referrer" class="w-full h-full object-cover block" /></span>`;
  };

  // Brighten dark axis colors for WCAG readability on dark obsidian glass
  const DARK_SAFE_COLORS = {
    "#4b5563": "#94a3b8",
    "#1e293b": "#f43f5e",
    "#64748b": "#cbd5e1",
    "#047857": "#10b981",
    "#15803d": "#22c55e",
    "#b91c1c": "#ef4444",
    "#dc2626": "#f43f5e",
    "#2563eb": "#60a5fa",
    "#4f46e5": "#818cf8",
    "#9333ea": "#c084fc",
    "#db2777": "#f472b6",
    "#d97706": "#fbbf24",
    "#eab308": "#facc15",
    "#0ea5e9": "#38bdf8",
  };

  window.tvAxisColor = function (hex) {
    if (!hex) return "#e2e8f0";
    return DARK_SAFE_COLORS[hex.toLowerCase()] || hex;
  };

  // Inject ambient background orbs if missing
  function ensureAmbient() {
    if (document.querySelector(".tv-ambient")) return;
    const amb = document.createElement("div");
    amb.className = "tv-ambient";
    amb.setAttribute("aria-hidden", "true");
    amb.innerHTML = `
      <div class="tv-orb tv-orb-1"></div>
      <div class="tv-orb tv-orb-2"></div>
      <div class="tv-orb tv-orb-3"></div>
      <div class="tv-orb tv-orb-4"></div>
    `;
    document.body.insertBefore(amb, document.body.firstChild);
  }

  // Extract share payload from full URL, #s=..., ?s=..., or bare v2~...
  function extractSharePayload(raw) {
    if (!raw || typeof raw !== "string") return "";
    let s = raw.trim();
    if (!s) return "";

    try {
      if (/^https?:\/\//i.test(s) || s.includes("#") || s.includes("?")) {
        const fakeBase = "https://tunisianvalues.github.io/";
        const u = new URL(s, fakeBase);
        const h = u.hash ? u.hash.substring(1) : "";
        if (h) {
          if (h.startsWith("s=")) return h.substring(2).trim();
          if (h.startsWith("share=")) return h.substring(6).trim();
          return h.trim();
        }
        const qs = u.searchParams.get("s") || u.searchParams.get("share");
        if (qs) return qs.trim();
      }
    } catch (e) {
      // Fallback to raw parsing below
    }

    if (s.startsWith("#s=")) return s.substring(3).trim();
    if (s.startsWith("#share=")) return s.substring(7).trim();
    if (s.startsWith("s=")) return s.substring(2).trim();
    if (s.startsWith("share=")) return s.substring(6).trim();
    if (s.startsWith("#")) return s.substring(1).trim();
    return s;
  }

  window.tvExtractSharePayload = extractSharePayload;

  function tr(key, fallback) {
    if (window.TV && typeof window.TV.tr === "function") {
      const v = window.TV.tr(key);
      if (v && v !== key) return v;
    }
    return fallback;
  }

  // Global Open Link Modal
  function ensureOpenLinkModal() {
    if (document.getElementById("tv-open-link-modal")) return;
    const modal = document.createElement("div");
    modal.id = "tv-open-link-modal";
    modal.className = "tv-modal-overlay hidden";
    modal.innerHTML = `
      <div class="tv-modal-box">
        <div class="p-5 sm:p-6 flex items-start justify-between gap-4 border-b border-white/10">
          <div>
            <h3 class="text-lg font-semibold text-slate-50" data-tv="open_link_title">${tr("open_link_title", "Ouvrir un lien de résultats")}</h3>
            <p class="text-xs text-slate-400 mt-1" data-tv="open_link_sub">${tr("open_link_sub", "Collez une URL complète, un fragment #s=… ou un code v3~…")}</p>
          </div>
          <button type="button" id="tv-open-link-close" class="icon-btn-glass flex-shrink-0" style="width:34px;height:34px;" aria-label="Fermer">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div class="p-5 sm:p-6 space-y-4">
          <textarea id="tv-open-link-input" rows="3" class="tv-input resize-none text-xs sm:text-sm" placeholder="${tr("open_link_placeholder", "https://…/results.html#s=v3~… ou v3~…")}" data-tv="open_link_placeholder"></textarea>
          <p id="tv-open-link-error" class="hidden text-xs text-rose-400 font-medium"></p>
          <div class="flex items-center justify-end gap-2.5 pt-1">
            <button type="button" id="tv-open-link-cancel" class="btn-glass px-5 py-2.5 text-sm" data-tv="btn_cancel">${tr("btn_cancel", "Annuler")}</button>
            <button type="button" id="tv-open-link-submit" class="btn-crimson px-6 py-2.5 text-sm" data-tv="open_link_submit">${tr("open_link_submit", "Afficher le profil")}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    };

    const submit = () => {
      const input = document.getElementById("tv-open-link-input");
      const errEl = document.getElementById("tv-open-link-error");
      const payload = extractSharePayload(input ? input.value : "");
      if (!payload || payload.length < 6) {
        if (errEl) {
          errEl.textContent = tr("open_link_error", "Lien ou code invalide. Vérifiez qu'il contient #s=… ou v3~…");
          errEl.classList.remove("hidden");
        }
        return;
      }
      if (typeof window.decodeResultsShare === "function") {
        const check = window.decodeResultsShare(payload);
        if (check && check.outdated) {
          if (errEl) {
            errEl.textContent = tr("open_link_outdated", "Ce lien de partage n'est plus à jour. Veuillez refaire le test pour générer un nouveau lien.");
            errEl.classList.remove("hidden");
          }
          return;
        }
        if (!check || !check.axes) {
          if (errEl) {
            errEl.textContent = tr("open_link_error", "Lien ou code invalide. Vérifiez qu'il contient #s=… ou v3~…");
            errEl.classList.remove("hidden");
          }
          return;
        }
      }
      if (errEl) errEl.classList.add("hidden");
      window.location.href = `results.html#s=${payload}`;
    };

    document.getElementById("tv-open-link-close").addEventListener("click", close);
    document.getElementById("tv-open-link-cancel").addEventListener("click", close);
    document.getElementById("tv-open-link-submit").addEventListener("click", submit);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.getElementById("tv-open-link-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
    });
  }

  window.TVOpenLinkModal = {
    open() {
      ensureOpenLinkModal();
      const modal = document.getElementById("tv-open-link-modal");
      const input = document.getElementById("tv-open-link-input");
      const errEl = document.getElementById("tv-open-link-error");
      if (errEl) errEl.classList.add("hidden");
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      if (input) setTimeout(() => input.focus(), 80);
    },
  };

  function getNavItems() {
    const isResultsFamily =
      window.location.pathname.endsWith("results.html") ||
      window.location.pathname.endsWith("hemicycle.html") ||
      window.location.pathname.endsWith("detail.html");
    let cleanSuffix = isResultsFamily ? (window.location.search || "") + (window.location.hash || "") : "";
    if (window.location.pathname.endsWith("detail.html")) {
      const p = new URLSearchParams(window.location.search);
      p.delete("type");
      p.delete("id");
      const qs = p.toString();
      cleanSuffix = (qs ? "?" + qs : "") + (window.location.hash || "");
    }

    return [
      {
        id: "home",
        href: "index.html",
        labelKey: "nav_home",
        fallback: "Accueil",
        icon: `<svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z"/></svg>`,
      },
      {
        id: "test",
        href: "instructions.html",
        labelKey: "nav_test",
        fallback: "Test",
        icon: `<svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>`,
      },
      {
        id: "results",
        href: "results.html" + cleanSuffix,
        labelKey: "nav_results",
        fallback: "Résultats",
        icon: `<svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19h16M7 16V9m5 7V5m5 11v-4"/></svg>`,
      },
      {
        id: "hemicycle",
        href: "hemicycle.html" + cleanSuffix,
        labelKey: "nav_hemicycle",
        fallback: "Hémicycle",
        icon: `<svg class="tv-dock-icon-hemi w-4 h-3.5 flex-shrink-0" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2.5 16.5a9.5 9.5 0 0 1 19 0"/><path d="M6.2 16.5a5.8 5.8 0 0 1 11.6 0"/><path d="M9.9 16.5a2.1 2.1 0 0 1 4.2 0"/></svg>`,
      },
    ];
  }

  function syncDockLabels() {
    const dock = document.getElementById("tv-floating-dock");
    if (!dock) return;
    dock.querySelectorAll(".tv-dock-link[data-tv-label-key]").forEach((link) => {
      const key = link.getAttribute("data-tv-label-key");
      const fb = link.getAttribute("data-tv-fallback") || "";
      const label = tr(key, fb);
      link.setAttribute("aria-label", label);
      link.setAttribute("title", label);
    });
  }

  // Adaptive Navigation: Top Liquid Glass Bar on Desktop (≥1024px) + Floating Bottom Dock on Mobile (<1024px)
  function renderAdaptiveNav() {
    const activePage = document.body.getAttribute("data-nav-page");
    if (!activePage || activePage === "none") return;

    const items = getNavItems();

    // 1. Desktop Top Nav inside header slot
    const desktopSlot = document.getElementById("tv-desktop-nav-slot");
    if (desktopSlot && !desktopSlot.dataset.ready) {
      desktopSlot.dataset.ready = "1";
      desktopSlot.className = "tv-desktop-nav";
      desktopSlot.setAttribute("aria-label", "Navigation principale");
      desktopSlot.innerHTML = items
        .map(
          (it) =>
            `<a href="${it.href}" class="tv-desktop-nav-link ${activePage === it.id ? "active" : ""}"${activePage === it.id ? ' aria-current="page"' : ""}>
              ${it.icon}
              <span data-tv="${it.labelKey}">${tr(it.labelKey, it.fallback)}</span>
            </a>`,
        )
        .join("");
    }

    // 2. Mobile/Tablet Floating Bottom Dock (<1024px only via CSS)
    if (!document.getElementById("tv-floating-dock")) {
      const wrap = document.createElement("nav");
      wrap.id = "tv-floating-dock";
      wrap.className = "tv-dock-outer";
      wrap.setAttribute("aria-label", "Navigation principale mobile");
      wrap.innerHTML = `<div class="tv-dock">${items
        .map((it) => {
          const label = tr(it.labelKey, it.fallback);
          const isActive = activePage === it.id;
          return `<a href="${it.href}" class="tv-dock-link ${isActive ? "active" : ""}" aria-label="${label}" title="${label}" data-tv-label-key="${it.labelKey}" data-tv-fallback="${it.fallback}"${isActive ? ' aria-current="page"' : ""}>
              ${it.icon}
              <span class="tv-dock-label" data-tv="${it.labelKey}">${label}</span>
            </a>`;
        })
        .join("")}</div>`;
      document.body.appendChild(wrap);
    }
  }

  // ── Adaptive Liquid Glass Logo Tile Color Engine ──────────────────
  const _logoPaletteCache = new Map();

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return [h, s, l];
  }

  function hslToRgb(h, s, l) {
    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb = (p, q, t) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }

  function analyzeLogoImage(img) {
    const key = img.currentSrc || img.getAttribute("src") || "";
    if (!key) return null;
    if (_logoPaletteCache.has(key)) return _logoPaletteCache.get(key);

    try {
      const size = 40;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;

      // Check 4 corners to detect baked-in opaque backgrounds
      const cornerIdx = [
        0,
        (size - 1) * 4,
        (size - 1) * size * 4,
        ((size - 1) * size + (size - 1)) * 4,
      ];
      let opaqueCorners = 0;
      cornerIdx.forEach((ci) => {
        if (data[ci + 3] > 215) opaqueCorners++;
      });
      const isOpaque = opaqueCorners >= 3;

      let opaqueCount = 0;
      let darkCount = 0;
      const hueBuckets = new Array(24).fill(null).map(() => ({ w: 0, r: 0, g: 0, b: 0 }));
      let sumR = 0, sumG = 0, sumB = 0;

      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a < 45) continue;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

        // Ignore nearly-white pixels when measuring ink contrast of opaque backgrounds
        if (isOpaque && lum > 0.92) continue;

        opaqueCount++;
        sumR += r; sumG += g; sumB += b;

        // Detect very dark or deep-navy inks that lose legibility on dark obsidian glass
        if (lum < 0.16) darkCount++;

        const [h, s, l] = rgbToHsl(r, g, b);
        if (s > 0.22 && l > 0.08 && l < 0.92) {
          const bIdx = Math.min(23, Math.floor(h * 24));
          const weight = (a / 255) * s * (0.45 + 0.55 * (1 - Math.abs(l - 0.5) * 1.6));
          hueBuckets[bIdx].w += weight;
          hueBuckets[bIdx].r += r * weight;
          hueBuckets[bIdx].g += g * weight;
          hueBuckets[bIdx].b += b * weight;
        }
      }

      let bestBucket = hueBuckets[0];
      for (const hb of hueBuckets) {
        if (hb.w > bestBucket.w) bestBucket = hb;
      }

      let rgb;
      if (bestBucket.w > 12) {
        rgb = [
          Math.round(bestBucket.r / bestBucket.w),
          Math.round(bestBucket.g / bestBucket.w),
          Math.round(bestBucket.b / bestBucket.w),
        ];
        // Lift very dark or muted colors slightly so the neon halo glows vividly (original logo img is untouched!)
        let [gh, gs, gl] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
        if (gs < 0.16) {
          rgb = [203, 213, 225];
        } else if (gl < 0.44) {
          rgb = hslToRgb(gh, Math.min(0.95, Math.max(0.72, gs)), 0.55);
        }
      } else {
        rgb = [203, 213, 225];
      }

      const darkRatio = opaqueCount > 0 ? darkCount / opaqueCount : 0;
      const mode = isOpaque ? "opaque" : "pearl";

      const result = { rgb: rgb.join(", "), r: rgb[0], g: rgb[1], b: rgb[2], mode, isOpaque, darkRatio };
      _logoPaletteCache.set(key, result);
      return result;
    } catch (e) {
      return null;
    }
  }

  window.tvAnalyzeLogoImg = analyzeLogoImage;

  window.tvGetLogoPalette = function (src) {
    if (!src) return Promise.resolve(null);
    if (_logoPaletteCache.has(src)) return Promise.resolve(_logoPaletteCache.get(src));
    return new Promise((resolve) => {
      const probe = new Image();
      probe.onload = () => resolve(analyzeLogoImage(probe));
      probe.onerror = () => resolve(null);
      probe.src = src;
    });
  };

  window.tvBuildLogoTileStyle = function (pal, opts) {
    const o = opts || {};
    const size = o.size || 56;
    const radius = o.radius != null ? o.radius : Math.round(size * 0.25);
    const pad = o.pad != null ? o.pad : Math.max(3, Math.round(size * 0.1));
    const base = `width:${size}px;height:${size}px;border-radius:${radius}px;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;box-sizing:border-box;`;
    const rgb = pal && pal.rgb ? pal.rgb : "203, 213, 225";
    if (pal && pal.mode === "opaque") {
      return `${base}padding:0;background:rgba(241,245,249,0.85);border:1px solid rgba(${rgb},0.68);box-shadow:0 0 18px -2px rgba(${rgb},0.62),0 0 32px -6px rgba(${rgb},0.44),0 10px 22px -10px rgba(0,0,0,0.58);`;
    }
    return `${base}padding:${pad}px;background:radial-gradient(circle at 50% 44%,rgba(255,255,255,0.95) 0%,rgba(248,250,252,0.84) 52%,rgba(${rgb},0.38) 100%),rgba(241,245,249,0.8);border:1px solid rgba(${rgb},0.7);border-top-color:rgba(255,255,255,0.9);box-shadow:0 0 18px -2px rgba(${rgb},0.68),0 0 34px -6px rgba(${rgb},0.5),0 10px 22px -10px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.92),inset 0 -8px 16px -8px rgba(${rgb},0.42);`;
  };

  window.tvAdaptLogoTile = function (tile) {
    if (!tile || !tile.classList || !tile.classList.contains("glass-tile")) return;
    const img = tile.querySelector("img");
    if (!img) {
      tile.removeAttribute("data-logo-mode");
      tile.style.removeProperty("--logo-rgb");
      return;
    }
    const apply = () => {
      if (!img.naturalWidth) return;
      const pal = analyzeLogoImage(img);
      if (!pal) return;
      tile.style.setProperty("--logo-rgb", pal.rgb);
      tile.setAttribute("data-logo-mode", pal.mode);
    };
    const srcKey = img.currentSrc || img.getAttribute("src") || "";
    if (!srcKey) return;
    if (img.complete && img.naturalWidth > 0) {
      apply();
    } else if (img.dataset.tvAdaptSrc !== srcKey) {
      img.dataset.tvAdaptSrc = srcKey;
      img.addEventListener("load", apply, { once: true });
    }
  };

  window.tvAdaptAllLogoTiles = function (root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(".glass-tile").forEach(window.tvAdaptLogoTile);
  };

  let _logoObserver = null;
  function startLogoObserver() {
    window.tvAdaptAllLogoTiles(document);
    if (_logoObserver || typeof MutationObserver === "undefined") return;
    _logoObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && m.target && m.target.tagName === "IMG") {
          const tile = m.target.closest(".glass-tile");
          if (tile) window.tvAdaptLogoTile(tile);
        } else if (m.addedNodes && m.addedNodes.length) {
          m.addedNodes.forEach((node) => {
            if (node.nodeType !== 1) return;
            if (node.classList && node.classList.contains("glass-tile")) {
              window.tvAdaptLogoTile(node);
            } else if (node.closest && node.closest(".glass-tile")) {
              window.tvAdaptLogoTile(node.closest(".glass-tile"));
            }
            if (node.querySelectorAll) {
              node.querySelectorAll(".glass-tile").forEach(window.tvAdaptLogoTile);
            }
          });
        }
      }
    });
    _logoObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src"],
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    ensureAmbient();
    renderAdaptiveNav();
    startLogoObserver();
  });

  document.addEventListener("tv:langchange", syncDockLabels);
})();
