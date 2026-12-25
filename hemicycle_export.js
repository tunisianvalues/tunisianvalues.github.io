// ════════════════════════════════════════════════════════════════
// TUNISIAN VALUES — EXPORTATION DARK OBSIDIAN (HÉMICYCLE)
// ════════════════════════════════════════════════════════════════
(function () {
  const modal = document.getElementById("export-modal");
  const previewWrap = document.getElementById("export-preview-wrap");
  const previewInner = document.getElementById("export-preview-inner");
  const capArea = document.getElementById("capture-area");

  const GLASS_CARD_BASE =
    "border-radius:22px;border:1px solid rgba(255,255,255,0.16);border-top-color:rgba(255,255,255,0.3);border-left-color:rgba(255,255,255,0.22);box-shadow:0 24px 56px -20px rgba(0,0,0,0.72),inset 0 1px 0 rgba(255,255,255,0.24),inset 1px 0 0 rgba(255,255,255,0.1);";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let _poppinsFontCSSPromise = null;
  function getPoppinsEmbedCSS() {
    if (_poppinsFontCSSPromise) return _poppinsFontCSSPromise;
    _poppinsFontCSSPromise = (async () => {
      try {
        const res = await fetch("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");
        if (!res.ok) return "";
        const css = await res.text();
        const blocks = css.match(/\/\*\s*latin\s*\*\/[\s\S]*?@font-face\s*\{[^}]+\}/g) || [];
        const embedded = await Promise.all(
          blocks.map(async (block) => {
            const urlMatch = block.match(/url\((https:[^)]+)\)/);
            if (!urlMatch) return block;
            try {
              const fRes = await fetch(urlMatch[1]);
              const blob = await fRes.blob();
              const dataUrl = await new Promise((r) => {
                const fr = new FileReader();
                fr.onloadend = () => r(fr.result);
                fr.readAsDataURL(blob);
              });
              return block.replace(urlMatch[1], dataUrl);
            } catch (e) {
              return "";
            }
          }),
        );
        return embedded.filter(Boolean).join("\n");
      } catch (e) {
        return "";
      }
    })();
    return _poppinsFontCSSPromise;
  }

  function waitForImages(container) {
    const imgs = Array.from(container.querySelectorAll("img"));
    return Promise.all(
      imgs.map(
        (img) =>
          new Promise((resolve) => {
            if (!img.getAttribute("src")) return resolve();
            if (img.complete) {
              if (typeof img.decode === "function") {
                img.decode().then(resolve).catch(resolve);
              } else {
                resolve();
              }
              return;
            }
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          }),
      ),
    );
  }

  function getExportOptions() {
    const optBlocs = document.getElementById("hemi-opt-blocs");
    const optCoalition = document.getElementById("hemi-opt-coalition");
    const optList = document.getElementById("hemi-opt-list");
    return {
      useBlocs: optBlocs ? optBlocs.checked : window._hemicycleViewMode === "blocs",
      includeCoalition: optCoalition ? optCoalition.checked : true,
      showList: optList ? optList.checked : true,
    };
  }

  async function resolvePalettesMap(srcs) {
    const map = {};
    const unique = Array.from(new Set((srcs || []).filter(Boolean)));
    if (typeof window.tvGetLogoPalette !== "function") return map;
    await Promise.all(
      unique.map((src) =>
        window.tvGetLogoPalette(src).then((pal) => {
          map[src] = pal;
        }),
      ),
    );
    return map;
  }

  function logoTileHTML(src, palMap, size, radius, pad) {
    const pal = palMap ? palMap[src] : null;
    const style =
      typeof window.tvBuildLogoTileStyle === "function"
        ? window.tvBuildLogoTileStyle(pal, { size, radius, pad })
        : `width:${size}px;height:${size}px;background:rgba(16,20,34,0.5);border:1px solid rgba(255,255,255,0.2);border-radius:${radius}px;padding:${pad}px;display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;box-sizing:border-box;`;
    const fit = pal && pal.mode === "opaque" ? "cover" : "contain";
    return `<div style="${style}"><img src="${src}" style="width:100%;height:100%;object-fit:${fit};"></div>`;
  }

  function buildParliamentCardHTML(palMap) {
    const parties = window._parliamentParties || [];
    const blocs = window._parliamentBlocs || [];
    if (parties.length === 0) return "";

    const opts = getExportOptions();
    const activeCoalition =
      opts.includeCoalition && typeof window._getActiveHemicycleCoalition === "function"
        ? window._getActiveHemicycleCoalition()
        : null;

    const lang = window.TV && window.TV.getLang ? window.TV.getLang() : "fr";
    const isEn = lang === "en";
    const dateStr = new Date().toLocaleDateString(isEn ? "en-US" : "fr-FR");

    const topItem = opts.useBlocs
      ? blocs.reduce((prev, curr) => (curr.seats > prev.seats ? curr : prev), blocs[0])
      : parties.reduce((prev, curr) => (curr.seats > prev.seats ? curr : prev), parties[0]);

    const topPct = ((topItem.seats / 217) * 100).toFixed(1);
    const topLogo = opts.useBlocs ? topItem.logo : topItem.image;

    const cx = 250;
    const cy = 255;
    const rows = 6;
    const rMin = 105;
    const rMax = 230;

    const radii = [];
    let sumR = 0;
    for (let r = 0; r < rows; r++) {
      const rad = rMin + (r * (rMax - rMin)) / (rows - 1);
      radii.push(rad);
      sumR += rad;
    }

    const seatsPerRow = [];
    let distributed = 0;
    for (let r = 0; r < rows; r++) {
      const count = Math.round((radii[r] / sumR) * 217);
      seatsPerRow.push(count);
      distributed += count;
    }
    seatsPerRow[rows - 1] += 217 - distributed;

    const dots = [];
    for (let r = 0; r < rows; r++) {
      const rad = radii[r];
      const count = seatsPerRow[r];
      for (let i = 0; i < count; i++) {
        const angle = Math.PI - (Math.PI * (i + 0.5)) / count;
        dots.push({ x: cx + rad * Math.cos(angle), y: cy - rad * Math.sin(angle), angle });
      }
    }
    dots.sort((a, b) => b.angle - a.angle);

    let seatIdx = 0;
    if (opts.useBlocs) {
      blocs.forEach((b) => {
        b.members.forEach((p) => {
          for (let s = 0; s < p.seats; s++) {
            if (seatIdx < dots.length) {
              dots[seatIdx].color = b.color;
              dots[seatIdx].partyId = p.id;
              seatIdx++;
            }
          }
        });
      });
    } else {
      parties.forEach((p) => {
        for (let s = 0; s < p.seats; s++) {
          if (seatIdx < dots.length) {
            dots[seatIdx].color = p.color;
            dots[seatIdx].partyId = p.id;
            seatIdx++;
          }
        }
      });
    }

    const activeCoalIds = activeCoalition ? new Set(activeCoalition.parties.map((p) => p.id)) : null;

    const svgDotsHTML = dots
      .map((d) => {
        const dim = activeCoalIds && !activeCoalIds.has(d.partyId);
        return `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${dim ? "4.2" : "4.8"}" fill="${d.color || "#64748b"}" opacity="${dim ? "0.2" : "1"}" />`;
      })
      .join("");

    const listItems = opts.useBlocs ? [...blocs].sort((a, b) => b.seats - a.seats) : [...parties].sort((a, b) => b.seats - a.seats);
    const rowsHTML = listItems
      .map((item) => {
        const pct = ((item.seats / 217) * 100).toFixed(1);
        const logo = opts.useBlocs ? item.logo : item.image;
        const avatar = logo
          ? logoTileHTML(logo, palMap, 32, 9, 3)
          : `<span style="width:32px;height:32px;border-radius:9px;background:${opts.useBlocs ? item.color : "rgba(255,255,255,0.1)"};display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:700;font-size:11px;flex-shrink:0;">${esc(opts.useBlocs ? item.abbr : item.short.slice(0, 2))}</span>`;
        const subText = opts.useBlocs
          ? `${item.members.map((m) => m.short).join(" · ")} · ${pct}%`
          : `${item.blocName} · ${pct}%`;

        return `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;margin-bottom:7px;border-radius:14px;background:linear-gradient(145deg,rgba(255,255,255,0.065),rgba(16,20,34,0.44));border:1px solid rgba(255,255,255,0.11);border-top-color:rgba(255,255,255,0.2);">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${avatar}
              <div style="min-width:0;">
                <div style="font-size:12.5px;font-weight:600;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(item.name)}</div>
                <div style="font-size:10px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(subText)}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:9px;flex-shrink:0;">
              <span style="width:9px;height:9px;border-radius:50%;background:${item.color};box-shadow:0 0 8px ${item.color};"></span>
              <span style="font-size:15.5px;font-weight:700;color:#ffffff;min-width:26px;text-align:right;">${item.seats}</span>
            </div>
          </div>`;
      })
      .join("");

    const lblHeaderSub = isEn
      ? `My Parliament · 217 seats${opts.useBlocs ? " · Parliamentary Blocs" : ""}`
      : `Mon Hémicycle · 217 sièges${opts.useBlocs ? " · Par blocs" : ""}`;
    const lblFirstGroup = opts.useBlocs
      ? isEn
        ? "Largest parliamentary bloc"
        : "Premier bloc parlementaire"
      : isEn
      ? "Largest party"
      : "Premier parti";
    const lblSeats = isEn ? "seats" : "sièges";
    const lblGroups = opts.useBlocs
      ? isEn
        ? "Parliamentary blocs"
        : "Blocs parlementaires"
      : isEn
      ? "Parliamentary groups"
      : "Groupes parlementaires";

    const centerNumber = activeCoalition ? String(activeCoalition.totalSeats) : "109";
    const centerLabel = activeCoalition
      ? (activeCoalition.totalSeats >= 109 ? (isEn ? "COALITION · MAJORITY" : "COALITION · MAJORITÉ") : isEn ? "COALITION" : "COALITION")
      : isEn
      ? "MAJORITY"
      : "MAJORITÉ";
    const centerNumColor = activeCoalition && activeCoalition.totalSeats >= 109 ? "#6ee7b7" : "#F8FAFC";

    let coalitionBannerHTML = "";
    if (activeCoalition) {
      const cIsMaj = activeCoalition.totalSeats >= 109;
      const cBarSegs = activeCoalition.parties
        .map((p) => {
          const w = ((p.seats / Math.max(1, activeCoalition.totalSeats)) * 100).toFixed(1);
          const col = opts.useBlocs ? p.blocColor : p.color;
          return `<div style="width:${w}%;background:${col};height:100%;"></div>`;
        })
        .join("");

      const cLogoHTML = activeCoalition.logo
        ? logoTileHTML(activeCoalition.logo, palMap, 46, 12, 4)
        : `<div style="display:flex;align-items:center;gap:4px;">${activeCoalition.parties
            .slice(0, 4)
            .map((p) => (p.image ? logoTileHTML(p.image, palMap, 30, 8, 3) : ""))
            .join("")}</div>`;

      const lblCoalitionTag = isEn ? "Active coalition" : "Coalition retenue";
      const lblCoalSeats = `${activeCoalition.totalSeats} / 217 ${lblSeats}`;

      coalitionBannerHTML = `
        <div style="position:relative;padding:15px 22px;margin-top:16px;background:radial-gradient(100% 85% at 15% 0%,rgba(16,185,129,0.18) 0%,rgba(16,185,129,0.03) 50%,transparent 75%),linear-gradient(145deg,rgba(255,255,255,0.08) 0%,rgba(16,20,34,0.5) 100%);${GLASS_CARD_BASE}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:10px;">
            <div style="display:flex;align-items:center;gap:14px;min-width:0;">
              ${cLogoHTML}
              <div style="min-width:0;">
                <div style="color:${cIsMaj ? "#6ee7b7" : "#fcd34d"};font-size:10.5px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">${lblCoalitionTag}</div>
                <div style="color:#f8fafc;font-size:18px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(activeCoalition.name)}</div>
              </div>
            </div>
            <div style="padding:7px 15px;border-radius:9999px;background:${cIsMaj ? "rgba(16,185,129,0.22)" : "rgba(245,158,11,0.2)"};border:1px solid ${cIsMaj ? "rgba(52,211,153,0.5)" : "rgba(251,191,36,0.45)"};color:${cIsMaj ? "#a7f3d0" : "#fde68a"};font-size:13px;font-weight:700;white-space:nowrap;">
              ${lblCoalSeats}
            </div>
          </div>
          <div style="width:100%;height:8px;border-radius:9999px;background:rgba(255,255,255,0.09);overflow:hidden;display:flex;">${cBarSegs}</div>
        </div>`;
    }

    const topLogoTile = topLogo
      ? logoTileHTML(topLogo, palMap, 56, 15, 6)
      : `<div style="width:56px;height:56px;background:${topItem.color};border-radius:15px;display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:700;font-size:18px;box-shadow:0 12px 26px -8px rgba(0,0,0,0.55),0 0 0 1px rgba(255,255,255,0.28);">${esc(topItem.abbr || "TN")}</div>`;

    return `
      <div style="width:1000px;background:radial-gradient(120% 80% at 88% 6%,rgba(225,29,72,0.24) 0%,transparent 54%),radial-gradient(100% 75% at 8% 36%,rgba(14,165,233,0.22) 0%,transparent 54%),radial-gradient(90% 80% at 52% 96%,rgba(124,58,237,0.24) 0%,transparent 60%),linear-gradient(155deg,#05060B 0%,#090814 52%,#060912 100%);box-sizing:border-box;font-family:'Poppins',sans-serif;color:#f8fafc;position:relative;overflow:hidden;padding:28px 32px 32px;">
        <div style="position:absolute;top:-130px;right:-90px;width:480px;height:480px;border-radius:9999px;background:radial-gradient(circle,rgba(244,63,94,0.32),rgba(190,18,60,0.12) 55%,transparent 72%);pointer-events:none;"></div>
        <div style="position:absolute;top:24%;left:-130px;width:440px;height:440px;border-radius:9999px;background:radial-gradient(circle,rgba(56,189,248,0.25),rgba(2,132,199,0.1) 55%,transparent 72%);pointer-events:none;"></div>
        <div style="position:absolute;bottom:-140px;right:15%;width:460px;height:460px;border-radius:9999px;background:radial-gradient(circle,rgba(167,139,250,0.22),rgba(109,40,217,0.08) 55%,transparent 72%);pointer-events:none;"></div>

        <!-- Top Frosted Header Pill -->
        <div style="position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 22px;margin-bottom:18px;border-radius:9999px;background:linear-gradient(135deg,rgba(255,255,255,0.085) 0%,rgba(15,18,30,0.52) 100%);border:1px solid rgba(255,255,255,0.15);border-top-color:rgba(255,255,255,0.28);box-shadow:0 16px 40px -16px rgba(0,0,0,0.68),inset 0 1px 0 rgba(255,255,255,0.24);">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="TUNISIAN VALUES.png" alt="TunisianValues" style="height:34px;width:auto;display:block;filter:drop-shadow(0 2px 10px rgba(0,0,0,0.45));" />
            <div style="width:1px;height:20px;background:rgba(255,255,255,0.14);"></div>
            <span style="color:#cbd5e1;font-size:12px;font-weight:500;">${lblHeaderSub}</span>
          </div>
          <div style="text-align:right;line-height:1.25;">
            <div style="color:#cbd5e1;font-size:11px;font-weight:500;">${dateStr}</div>
            <div style="color:#64748b;font-size:10px;">tunisianvalues.github.io</div>
          </div>
        </div>

        <!-- First Group Card -->
        <div style="position:relative;padding:18px 24px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:18px;background:radial-gradient(110% 85% at 8% 0%,rgba(244,63,94,0.24) 0%,rgba(225,29,72,0.06) 46%,transparent 74%),linear-gradient(145deg,rgba(255,255,255,0.085) 0%,rgba(20,24,38,0.42) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}">
          <div style="display:flex;align-items:center;gap:16px;">
            ${topLogoTile}
            <div>
              <div style="color:#cbd5e1;font-size:11px;font-weight:500;">${lblFirstGroup}</div>
              <div style="color:#ffffff;font-size:21px;font-weight:700;line-height:1.18;">${esc(topItem.name)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,rgba(244,63,94,0.34),rgba(225,29,72,0.22));border:1px solid rgba(251,113,133,0.55);color:#fff1f2;font-size:14px;font-weight:600;padding:8px 18px;border-radius:9999px;box-shadow:0 8px 22px -8px rgba(225,29,72,0.72),inset 0 1px 0 rgba(255,255,255,0.26);white-space:nowrap;">
            <span>${topItem.seats} ${lblSeats}</span>
            <span style="color:#fecdd3;font-size:12px;font-weight:500;">· ${topPct}%</span>
          </div>
        </div>

        <!-- Main Hemicycle + List -->
        <div style="position:relative;padding:24px 26px 22px;display:flex;gap:34px;align-items:center;justify-content:center;background:radial-gradient(100% 85% at 92% 0%,rgba(56,189,248,0.16) 0%,rgba(14,165,233,0.04) 46%,transparent 74%),linear-gradient(145deg,rgba(255,255,255,0.08) 0%,rgba(20,24,38,0.4) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}">
          <div style="flex:${opts.showList ? "1.08" : "1"};display:flex;flex-direction:column;align-items:center;justify-content:center;">
            <svg viewBox="0 0 500 290" style="width:100%;max-width:${opts.showList ? "460px" : "600px"};height:auto;overflow:visible;">
              <line x1="${cx}" y1="${cy - rMin + 20}" x2="${cx}" y2="${cy - rMax - 10}" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" stroke-dasharray="4 4" />
              <text x="${cx}" y="${cy - 36}" text-anchor="middle" font-size="32" font-weight="700" fill="${centerNumColor}" font-family="'Poppins',sans-serif">${centerNumber}</text>
              <text x="${cx}" y="${cy - 17}" text-anchor="middle" font-size="9" font-weight="600" letter-spacing="0.12em" fill="#94A3B8" font-family="'Poppins',sans-serif">${centerLabel}</text>
              ${svgDotsHTML}
            </svg>
          </div>
          ${
            opts.showList
              ? `<div style="flex:0.92;min-width:0;">
                  <div style="font-size:12px;font-weight:600;color:#cbd5e1;margin-bottom:10px;">${lblGroups}</div>
                  ${rowsHTML}
                </div>`
              : ""
          }
        </div>

        ${coalitionBannerHTML}
      </div>`;
  }

  let _hemiPreviewToken = 0;

  function collectExportLogoSrcs() {
    const parties = window._parliamentParties || [];
    const blocs = window._parliamentBlocs || [];
    const activeC =
      typeof window._getActiveHemicycleCoalition === "function" ? window._getActiveHemicycleCoalition() : null;
    const srcs = [];
    parties.forEach((p) => p.image && srcs.push(p.image));
    blocs.forEach((b) => b.logo && srcs.push(b.logo));
    if (activeC) {
      if (activeC.logo) srcs.push(activeC.logo);
      (activeC.parties || []).forEach((p) => p.image && srcs.push(p.image));
    }
    return srcs;
  }

  async function refreshPreview() {
    const token = ++_hemiPreviewToken;
    const palMap = await resolvePalettesMap(collectExportLogoSrcs());
    if (token !== _hemiPreviewToken) return;
    const html = buildParliamentCardHTML(palMap);
    if (!html) return;
    previewInner.innerHTML = html;
    const wrapW = previewWrap.getBoundingClientRect().width || 680;
    const scale = wrapW / 1000;
    previewInner.style.transform = `scale(${scale})`;
    previewInner.style.width = "1000px";
    setTimeout(() => {
      previewWrap.style.height = previewInner.scrollHeight * scale + "px";
    }, 80);
    waitForImages(previewInner).then(() => {
      if (token !== _hemiPreviewToken) return;
      previewWrap.style.height = previewInner.scrollHeight * scale + "px";
    });
  }

  function openModal() {
    if (!modal) return;

    // Sync initial export blocs toggle with active page view mode
    const optBlocs = document.getElementById("hemi-opt-blocs");
    const pillBlocs = document.getElementById("hemi-pill-blocs");
    if (optBlocs && pillBlocs) {
      optBlocs.checked = window._hemicycleViewMode === "blocs";
      pillBlocs.classList.toggle("active", optBlocs.checked);
    }

    // Show coalition option only if a coalition is currently active
    const activeC =
      typeof window._getActiveHemicycleCoalition === "function" ? window._getActiveHemicycleCoalition() : null;
    const pillCoal = document.getElementById("hemi-pill-coalition");
    if (pillCoal) pillCoal.style.display = activeC ? "" : "none";

    getPoppinsEmbedCSS();
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
    refreshPreview();
  }

  function closeModal() {
    if (!modal) return;
    modal.style.display = "none";
    document.body.style.overflow = "";
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btn-export-card")?.addEventListener("click", openModal);
    document.getElementById("export-modal-close")?.addEventListener("click", closeModal);
    document.getElementById("export-modal-cancel")?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    [
      ["hemi-opt-blocs", "hemi-pill-blocs"],
      ["hemi-opt-coalition", "hemi-pill-coalition"],
      ["hemi-opt-list", "hemi-pill-list"],
    ].forEach(([chkId, pillId]) => {
      const chk = document.getElementById(chkId);
      const pill = document.getElementById(pillId);
      chk?.addEventListener("change", () => {
        pill?.classList.toggle("active", chk.checked);
        refreshPreview();
      });
    });

    document.getElementById("export-modal-dl")?.addEventListener("click", function () {
      const btn = this;
      const trFn = (k, fb) => (window.TV && window.TV.tr(k) !== k ? window.TV.tr(k) : fb);
      btn.innerHTML = trFn("btn_generating", "Génération…");
      btn.disabled = true;

      resolvePalettesMap(collectExportLogoSrcs())
        .then((palMap) => {
          capArea.innerHTML = buildParliamentCardHTML(palMap);
          return Promise.all([getPoppinsEmbedCSS(), waitForImages(capArea)]);
        })
        .then(([fontCSS]) => {
          const el = capArea.firstElementChild;
          const opts = fontCSS
            ? { pixelRatio: 2.2, backgroundColor: "#05060B", fontEmbedCSS: fontCSS }
            : { pixelRatio: 2.2, backgroundColor: "#05060B", skipFonts: true };
          return htmlToImage.toPng(el, opts);
        })
        .then((dataUrl) => {
          const a = document.createElement("a");
          a.download = "mon-hemicycle-tunisianvalues.png";
          a.href = dataUrl;
          document.body.appendChild(a);
          a.click();
          a.remove();
          btn.innerHTML = `<i class="bi bi-download text-sm leading-none" aria-hidden="true"></i> <span>${trFn("hemicycle_export_dl", "Télécharger en PNG")}</span>`;
          btn.disabled = false;
        })
        .catch((err) => {
          console.error(err);
          btn.innerHTML = trFn("btn_retry", "Réessayer");
          btn.disabled = false;
        });
    });
  });

  window.openHemicycleExportModal = openModal;
})();
