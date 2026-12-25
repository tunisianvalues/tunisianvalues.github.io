(function () {
  const modal = document.getElementById("export-modal");
  const previewWrap = document.getElementById("export-preview-wrap");
  const previewInner = document.getElementById("export-preview-inner");
  const capArea = document.getElementById("capture-area");

  const cbBars = document.getElementById("opt-bars");
  const cbIcons = document.getElementById("opt-icons");
  const cbCompass = document.getElementById("opt-compass");
  const cbOpponents = document.getElementById("opt-opponents");
  const pillOpponents = document.getElementById("pill-opponents");
  let _oppOptionTouched = false;

  function safeColor(hex) {
    return window.tvAxisColor ? window.tvAxisColor(hex) : hex;
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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

  function initIconChips() {
    const iconsList =
      window._tvIconsList && Array.isArray(window._tvIconsList)
        ? window._tvIconsList
        : (getParam("icons") || "").split(",").filter((i) => i.length > 0);
    const container = document.getElementById("icons-chips-container");
    container.innerHTML = "";
    if (iconsList.length === 0) {
      document.getElementById("pill-icons").style.display = "none";
      return;
    }
    document.getElementById("pill-icons").style.display = "inline-flex";
    iconsList.forEach((n) => {
      const specName = window.TV ? window.TV.tr("spec_" + n) : specialLabels[n] || n;
      const mono =
        typeof window.getTvIconMonogram === "function"
          ? window.getTvIconMonogram(n)
          : { text: String(n || "?").slice(0, 2).toUpperCase(), tint: "rgba(148, 163, 184, 0.24)" };
      const lbl = document.createElement("label");
      lbl.className = "icon-chip active";
      lbl.dataset.icon = n;
      lbl.innerHTML = `
        <input type="checkbox" checked style="display:none">
        <span style="position:relative;width:18px;height:18px;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,0.22),${mono.tint} 65%,#0f172a 100%);box-shadow:0 1px 3px rgba(0,0,0,0.55),0 0 0 1px rgba(255,255,255,0.22);">
          <span style="font-size:7px;font-weight:700;color:#f1f5f9;line-height:1;">${escHtml(mono.text)}</span>
          <img src="icons/${encodeURIComponent(n)}.png" style="position:absolute;inset:0;width:18px;height:18px;border-radius:9999px;object-fit:cover;box-shadow:none;" onload="if(this.previousElementSibling)this.previousElementSibling.style.display='none';" onerror="this.remove();">
        </span>
        <span>${escHtml(specName)}</span>`;
      lbl.querySelector("input").addEventListener("change", (e) => {
        lbl.classList.toggle("active", e.target.checked);
        buildPreview();
      });
      container.appendChild(lbl);
    });
  }

  function getSelectedIcons() {
    return Array.from(document.querySelectorAll("#icons-chips-container .icon-chip input:checked")).map(
      (inp) => inp.parentElement.dataset.icon,
    );
  }

  function updatePills() {
    document.getElementById("pill-bars").classList.toggle("active", cbBars.checked);
    document.getElementById("pill-icons").classList.toggle("active", cbIcons.checked);
    document.getElementById("pill-compass").classList.toggle("active", cbCompass.checked);
    if (pillOpponents && cbOpponents) {
      const oppList = window._tvOpponents && Array.isArray(window._tvOpponents.items) ? window._tvOpponents.items : [];
      pillOpponents.style.display = oppList.length ? "inline-flex" : "none";
      pillOpponents.classList.toggle("active", cbOpponents.checked);
    }
    document.getElementById("icons-selector-row").style.display = cbIcons.checked ? "block" : "none";
  }

  ["opt-bars", "opt-icons", "opt-compass"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => {
      updatePills();
      buildPreview();
    });
  });
  if (cbOpponents) {
    cbOpponents.addEventListener("change", () => {
      _oppOptionTouched = true;
      updatePills();
      buildPreview();
    });
  }

  const GLASS_CARD_BASE =
    "border-radius:22px;border:1px solid rgba(255,255,255,0.16);border-top-color:rgba(255,255,255,0.3);border-left-color:rgba(255,255,255,0.22);box-shadow:0 24px 56px -20px rgba(0,0,0,0.72),inset 0 1px 0 rgba(255,255,255,0.24),inset 1px 0 0 rgba(255,255,255,0.1);";

  function buildCardHTML(winnerPal, oppPalettes) {
    const winner = document.getElementById("ideology-label")?.innerText || "—";
    const partyScoreText = document.getElementById("party-match-badge")?.innerText || "—";
    const iconsList = cbIcons.checked ? getSelectedIcons() : [];
    const lang = window.TV && window.TV.getLang ? window.TV.getLang() : "fr";
    const date = new Date().toLocaleDateString(lang === "en" ? "en-US" : "fr-FR");
    const foundParty = ideologies.find((i) => i.name === winner);
    const winnerImg = foundParty ? foundParty.image : null;
    const winnerTileStyle =
      typeof window.tvBuildLogoTileStyle === "function"
        ? window.tvBuildLogoTileStyle(winnerPal, { size: 68, radius: 16, pad: 7 })
        : "width:68px;height:68px;background:rgba(16,20,34,0.5);border:1px solid rgba(255,255,255,0.2);border-radius:16px;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;padding:7px;";
    const winnerImgFit = winnerPal && winnerPal.mode === "opaque" ? "cover" : "contain";

    const winnerPers = document.getElementById("personality-label")?.innerText || "—";
    const persScoreText = document.getElementById("pers-match-badge")?.innerText || "—";
    const foundPers =
      typeof personalities !== "undefined" ? personalities.find((p) => p.name === winnerPers) : null;
    const persImg = foundPers ? foundPers.image : null;

    const trMyProfile = window.TV ? window.TV.tr("export_date_label") : "Mon profil politique";
    const trAxes = window.TV ? window.TV.tr("results_axes_title") : "Axes politiques";
    const trNeutral = window.TV ? window.TV.tr("neutral_pct") : "Neutre";
    const trSpec = window.TV ? window.TV.tr("results_special_title") : "Positions spéciales";
    const trCompass = window.TV ? window.TV.tr("results_compass_title") : "Boussole Politique";
    const trLabelParty = window.TV ? window.TV.tr("results_closest_party") : "Parti le plus proche";
    const trLabelPers = window.TV ? window.TV.tr("results_closest_personality") : "Personnalité la plus proche";
    const trYou = window.TV ? window.TV.tr("legend_you") : "Vous";
    const trParty = window.TV ? window.TV.tr("legend_party") : "Parti";

    const popThreshold = typeof POPULISM_DISPLAY_THRESHOLD !== "undefined" ? POPULISM_DISPLAY_THRESHOLD : 50;
    const showPopBadge = window._tvPopReady !== false && _pop >= popThreshold;
    const popBadgeLabel = _pop >= 75
      ? (window.TV ? window.TV.tr("pop_badge_strong") : "Populiste")
      : (window.TV ? window.TV.tr("pop_badge_leaning") : "Tendance populiste");
    const popBadgeBg = _pop >= 75 ? "rgba(244,63,94,0.16)" : "rgba(245,158,11,0.14)";
    const popBadgeBorder = _pop >= 75 ? "rgba(251,113,133,0.38)" : "rgba(251,191,36,0.34)";
    const popBadgeText = _pop >= 75 ? "#fecdd3" : "#fde68a";

    let html = `
      <div style="width:1000px;background:radial-gradient(120% 80% at 88% 6%,rgba(225,29,72,0.24) 0%,transparent 54%),radial-gradient(100% 75% at 8% 36%,rgba(14,165,233,0.22) 0%,transparent 54%),radial-gradient(90% 80% at 52% 96%,rgba(124,58,237,0.24) 0%,transparent 60%),linear-gradient(155deg,#05060B 0%,#090814 52%,#060912 100%);color:#f8fafc;line-height:1.4;box-sizing:border-box;font-family:'Poppins',sans-serif;position:relative;overflow:hidden;padding:28px 32px 32px;">

        <!-- Ambient liquid light pools -->
        <div style="position:absolute;top:-130px;right:-90px;width:480px;height:480px;border-radius:9999px;background:radial-gradient(circle,rgba(244,63,94,0.34),rgba(190,18,60,0.12) 55%,transparent 72%);pointer-events:none;"></div>
        <div style="position:absolute;top:24%;left:-130px;width:440px;height:440px;border-radius:9999px;background:radial-gradient(circle,rgba(56,189,248,0.26),rgba(2,132,199,0.1) 55%,transparent 72%);pointer-events:none;"></div>
        <div style="position:absolute;bottom:-140px;right:15%;width:460px;height:460px;border-radius:9999px;background:radial-gradient(circle,rgba(167,139,250,0.24),rgba(109,40,217,0.08) 55%,transparent 72%);pointer-events:none;"></div>

        <!-- Top Frosted Header Pill -->
        <div style="position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 22px;margin-bottom:18px;border-radius:9999px;background:linear-gradient(135deg,rgba(255,255,255,0.085) 0%,rgba(15,18,30,0.52) 100%);border:1px solid rgba(255,255,255,0.15);border-top-color:rgba(255,255,255,0.28);box-shadow:0 16px 40px -16px rgba(0,0,0,0.68),inset 0 1px 0 rgba(255,255,255,0.24);">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="TUNISIAN VALUES.png" alt="TunisianValues" style="height:34px;width:auto;display:block;filter:drop-shadow(0 2px 10px rgba(0,0,0,0.45));" />
            <div style="width:1px;height:20px;background:rgba(255,255,255,0.14);"></div>
            <span style="color:#cbd5e1;font-size:12px;font-weight:500;">${trMyProfile}</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;">
            ${showPopBadge ? `
            <div style="display:inline-flex;align-items:center;gap:7px;padding:6px 13px;border-radius:9999px;background:${popBadgeBg};border:1px solid ${popBadgeBorder};font-size:12px;font-weight:600;color:${popBadgeText};white-space:nowrap;">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="#fb7185" aria-hidden="true">
                <path d="M13 2.5a1.5 1.5 0 0 1 3 0v11a1.5 1.5 0 0 1-3 0zm-1 .724c-2.067.95-4.539 1.481-7 1.656v6.237a25 25 0 0 1 1.088.085c2.053.204 4.038.668 5.912 1.56zm-8 7.841V4.934c-.68.027-1.399.043-2.008.053A2.02 2.02 0 0 0 0 7v2c0 1.106.896 1.996 1.994 2.009l.496.008a64 64 0 0 1 1.51.048m1.39 1.081q.428.032.85.078l.253 1.69a1 1 0 0 1-.983 1.187h-.548a1 1 0 0 1-.916-.599l-1.314-2.48a66 66 0 0 1 1.692.064q.491.026.966.06"/>
              </svg>
              <span>${popBadgeLabel}</span>
            </div>` : ""}
            <div style="text-align:right;line-height:1.25;">
              <div style="color:#cbd5e1;font-size:11px;font-weight:500;">${date}</div>
              <div style="color:#64748b;font-size:10px;">tunisianvalues.github.io</div>
            </div>
          </div>
        </div>

        <!-- Bento Hero Match Cards -->
        <div style="position:relative;display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
          <!-- Closest Party (Ruby Liquid Glass) -->
          <div style="padding:20px 22px;background:radial-gradient(115% 85% at 8% 0%,rgba(244,63,94,0.24) 0%,rgba(225,29,72,0.06) 46%,transparent 74%),linear-gradient(145deg,rgba(255,255,255,0.085) 0%,rgba(20,24,38,0.42) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <span style="color:#cbd5e1;font-size:12px;font-weight:500;">${trLabelParty}</span>
              <span style="padding:3px 11px;border-radius:9999px;font-size:12px;font-weight:600;background:rgba(225,29,72,0.26);color:#ffe4e6;border:1px solid rgba(251,113,133,0.48);">${partyScoreText}</span>
            </div>
            <div style="display:flex;align-items:center;gap:16px;">
              <div style="${winnerTileStyle}">
                ${winnerImg ? `<img src="${winnerImg}" style="width:100%;height:100%;object-fit:${winnerImgFit};">` : `<span style="color:#1e293b;font-size:20px;font-weight:700;">TN</span>`}
              </div>
              <div style="color:#f8fafc;font-size:21px;font-weight:700;line-height:1.18;">${winner}</div>
            </div>
          </div>

          <!-- Closest Personality (Sky Liquid Glass) -->
          <div style="padding:20px 22px;background:radial-gradient(115% 85% at 92% 0%,rgba(56,189,248,0.22) 0%,rgba(14,165,233,0.06) 46%,transparent 74%),linear-gradient(145deg,rgba(255,255,255,0.085) 0%,rgba(20,24,38,0.42) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <span style="color:#cbd5e1;font-size:12px;font-weight:500;">${trLabelPers}</span>
              <span style="padding:3px 11px;border-radius:9999px;font-size:12px;font-weight:600;background:rgba(14,165,233,0.25);color:#e0f2fe;border:1px solid rgba(56,189,248,0.48);">${persScoreText}</span>
            </div>
            <div style="display:flex;align-items:center;gap:16px;">
              <div style="width:68px;height:68px;border-radius:9999px;overflow:hidden;flex-shrink:0;border:2px solid rgba(56,189,248,0.7);box-shadow:0 0 26px -6px rgba(56,189,248,0.6);background:#1e293b;display:flex;align-items:center;justify-content:center;">
                ${persImg ? `<img src="${persImg}" style="width:100%;height:100%;object-fit:cover;">` : `<span style="color:#94a3b8;font-size:22px;font-weight:600;">?</span>`}
              </div>
              <div style="color:#f8fafc;font-size:21px;font-weight:700;line-height:1.18;">${winnerPers}</div>
            </div>
          </div>
        </div>`;

    const oppItems =
      cbOpponents && cbOpponents.checked && window._tvOpponents && Array.isArray(window._tvOpponents.items)
        ? window._tvOpponents.items
        : [];
    if (oppItems.length > 0) {
      const trOppTitle = window.TV ? window.TV.tr("opp_panel_title") : "Adversaires politiques";
      const trOppParty = window.TV ? window.TV.tr("opp_role_opposed_party") : "Parti le plus opposé";
      const trRivalParty = window.TV ? window.TV.tr("opp_role_rival_party") : "Parti rival";
      const oppCardsHTML = oppItems
        .map((it, idx) => {
          const pal = oppPalettes && oppPalettes[idx] ? oppPalettes[idx] : null;
          const tileStyle =
            typeof window.tvBuildLogoTileStyle === "function"
              ? window.tvBuildLogoTileStyle(pal, { size: 46, radius: 12, pad: 5 })
              : "width:46px;height:46px;background:rgba(16,20,34,0.5);border:1px solid rgba(255,255,255,0.2);border-radius:12px;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;padding:5px;";
          const imgFit = pal && pal.mode === "opaque" ? "cover" : "contain";
          const roleLbl = it.key === "opposed" ? trOppParty : trRivalParty;
          const safeName = escHtml(it.name || "—");
          return `
            <div style="display:flex;align-items:center;gap:14px;padding:13px 16px;border-radius:16px;background:linear-gradient(145deg,rgba(255,255,255,0.06),rgba(15,19,32,0.5));border:1px solid rgba(255,255,255,0.12);border-top-color:rgba(255,255,255,0.2);min-width:0;">
              <div style="${tileStyle}">
                ${it.image ? `<img src="${escHtml(it.image)}" alt="${safeName}" style="width:100%;height:100%;object-fit:${imgFit};">` : `<span style="color:#64748b;font-size:13px;font-weight:700;">TN</span>`}
              </div>
              <div style="min-width:0;flex:1;">
                <div style="color:#94a3b8;font-size:11px;font-weight:500;margin-bottom:2px;">${escHtml(roleLbl)}</div>
                <div style="color:#f8fafc;font-size:16px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${safeName}</div>
              </div>
            </div>`;
        })
        .join("");

      html += `
        <div style="position:relative;padding:16px 20px 18px;margin-bottom:16px;background:linear-gradient(145deg,rgba(255,255,255,0.075) 0%,rgba(20,24,38,0.4) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}">
          <div style="font-size:12px;font-weight:600;color:#cbd5e1;margin-bottom:11px;">${escHtml(trOppTitle)}</div>
          <div style="display:grid;grid-template-columns:repeat(${Math.min(2, oppItems.length)},minmax(0,1fr));gap:14px;">
            ${oppCardsHTML}
          </div>
        </div>`;
    }

    if (cbBars.checked) {
      html += `
        <div style="position:relative;padding:24px 26px 22px;margin-bottom:16px;background:linear-gradient(145deg,rgba(255,255,255,0.08) 0%,rgba(20,24,38,0.4) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}">
          <div style="font-size:13px;font-weight:600;color:#e2e8f0;margin-bottom:16px;">${trAxes}</div>`;

      _barsData.forEach((b, idx) => {
        const trName = window.TV ? window.TV.tr("ax_" + b.ax) : b.cfg.name;
        const trLeft = window.TV ? window.TV.tr("ax_" + b.ax + "_left") : b.cfg.leftLabel;
        const trRight = window.TV ? window.TV.tr("ax_" + b.ax + "_right") : b.cfg.rightLabel;
        const cL = safeColor(b.cfg.leftColor);
        const cR = safeColor(b.cfg.rightColor);
        const domLeft = b.left >= b.right;
        const mb = idx === _barsData.length - 1 ? "0" : "16px";

        html += `
          <div style="margin-bottom:${mb};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:13px;font-weight:600;color:#f1f5f9;">${trName}</span>
              <span style="font-size:11px;font-weight:500;color:#94a3b8;">${trNeutral} ${b.neutral}%</span>
            </div>
            <div style="height:14px;border-radius:9999px;overflow:hidden;background:rgba(255,255,255,0.08);box-shadow:inset 0 1px 4px rgba(0,0,0,0.52);display:flex;">
              <div style="width:${b.leftExact}%;background:${cL};height:100%;"></div>
              <div style="width:${b.neutralExact}%;background:rgba(148,163,184,0.32);height:100%;"></div>
              <div style="width:${b.rightExact}%;background:${cR};height:100%;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:6px;font-size:11.5px;">
              <div style="display:flex;align-items:baseline;gap:6px;">
                <span style="color:${cL};font-weight:700;font-size:${domLeft ? "14px" : "11.5px"};opacity:${domLeft ? "1" : "0.78"};">${b.left}%</span>
                <span style="color:${domLeft ? "#f1f5f9" : "#94a3b8"};font-weight:${domLeft ? "500" : "400"};">${trLeft}</span>
              </div>
              <div style="display:flex;align-items:baseline;gap:6px;">
                <span style="color:${!domLeft ? "#f1f5f9" : "#94a3b8"};font-weight:${!domLeft ? "500" : "400"};">${trRight}</span>
                <span style="color:${cR};font-weight:700;font-size:${!domLeft ? "14px" : "11.5px"};opacity:${!domLeft ? "1" : "0.78"};">${b.right}%</span>
              </div>
            </div>
          </div>`;
      });
      html += `</div>`;
    }

    if (iconsList.length > 0) {
      html += `
        <div style="position:relative;padding:20px 26px 22px;margin-bottom:16px;background:linear-gradient(145deg,rgba(255,255,255,0.08) 0%,rgba(20,24,38,0.4) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}">
          <div style="font-size:13px;font-weight:600;color:#e2e8f0;margin-bottom:14px;">${trSpec}</div>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;">`;
      iconsList.forEach((n) => {
        const specName = window.TV ? window.TV.tr("spec_" + n) : specialLabels[n] || n;
        const mono =
          typeof window.getTvIconMonogram === "function"
            ? window.getTvIconMonogram(n)
            : { text: String(n || "?").slice(0, 2).toUpperCase(), tint: "rgba(148, 163, 184, 0.24)" };
        html += `
          <div style="display:flex;flex-direction:column;align-items:center;gap:9px;padding:13px 10px;border-radius:18px;background:radial-gradient(120% 80% at 50% 0%,rgba(226,232,240,0.08) 0%,rgba(148,163,184,0.02) 55%,transparent 100%),linear-gradient(145deg,rgba(255,255,255,0.06),rgba(16,20,34,0.42));border:1px solid rgba(255,255,255,0.12);border-top-color:rgba(255,255,255,0.22);">
            <div style="position:relative;width:60px;height:60px;border-radius:9999px;padding:2px;background:radial-gradient(circle at 35% 28%,rgba(255,255,255,0.24),rgba(148,163,184,0.08) 58%,rgba(2,6,23,0.48) 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 12px 24px -8px rgba(0,0,0,0.82),0 0 0 1px rgba(255,255,255,0.18),inset 0 1px 0 rgba(255,255,255,0.22);">
              <div style="width:100%;height:100%;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;letter-spacing:0.04em;color:#f1f5f9;background:radial-gradient(circle at 30% 24%,rgba(255,255,255,0.24) 0%,rgba(255,255,255,0.04) 42%,transparent 70%),radial-gradient(circle at 70% 78%,${mono.tint} 0%,rgba(15,23,42,0.92) 72%),linear-gradient(145deg,#273043 0%,#0f172a 100%);">${escHtml(mono.text)}</div>
              <img src="icons/${encodeURIComponent(n)}.png" style="position:absolute;inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);border-radius:9999px;object-fit:cover;display:block;" onload="if(this.previousElementSibling)this.previousElementSibling.style.display='none';" onerror="this.remove();">
            </div>
            <span style="font-size:11px;color:#e2e8f0;font-weight:500;text-align:center;line-height:1.25;">${escHtml(specName)}</span>
          </div>`;
      });
      html += `</div></div>`;
    }

    if (cbCompass.checked) {
      html += `
        <div style="position:relative;padding:22px 26px 26px;background:linear-gradient(145deg,rgba(255,255,255,0.08) 0%,rgba(20,24,38,0.4) 45%,rgba(9,11,20,0.62) 100%);${GLASS_CARD_BASE}">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="font-size:13px;font-weight:600;color:#e2e8f0;">${trCompass}</div>
            <div style="display:flex;align-items:center;gap:16px;font-size:11.5px;color:#cbd5e1;font-weight:500;">
              <span style="display:inline-flex;align-items:center;gap:7px;">
                <span style="width:10px;height:10px;border-radius:9999px;background:#e11d48;border:2px solid rgba(253,164,175,0.85);"></span>
                <span>${trYou}</span>
              </span>
              <span style="display:inline-flex;align-items:center;gap:7px;">
                <span style="width:12px;height:12px;border-radius:4px;background:radial-gradient(circle at 50% 42%,rgba(255,255,255,0.95),rgba(226,232,240,0.8));border:1px solid rgba(255,255,255,0.8);box-shadow:0 0 8px rgba(226,232,240,0.5);"></span>
                <span>${trParty}</span>
              </span>
            </div>
          </div>
          <div style="display:flex;justify-content:center;">
            <img id="compass-export-img" style="width:460px;height:460px;border-radius:18px;border:1px solid rgba(255,255,255,0.14);box-shadow:0 18px 44px -14px rgba(0,0,0,0.75);">
          </div>
        </div>`;
    }

    html += `</div>`;
    return html;
  }

  let _previewToken = 0;

  function injectCompassImage(container, pixelRatio = 2) {
    if (!cbCompass.checked || typeof window.drawCompassOnCanvas !== "function") return Promise.resolve();
    return new Promise((resolve) => {
      const offscreen = document.createElement("canvas");
      Promise.resolve(window.drawCompassOnCanvas(offscreen, 460, 460, pixelRatio))
        .then(() => {
          const img = container.querySelector("#compass-export-img");
          if (img) {
            img.onload = resolve;
            img.onerror = resolve;
            img.src = offscreen.toDataURL("image/png");
            if (img.complete) resolve();
          } else {
            resolve();
          }
        })
        .catch(() => resolve());
    });
  }

  async function resolveWinnerPalette() {
    const winner = document.getElementById("ideology-label")?.innerText || "—";
    const foundParty = ideologies.find((i) => i.name === winner);
    const winnerImg = foundParty ? foundParty.image : null;
    if (!winnerImg || typeof window.tvGetLogoPalette !== "function") return null;
    return window.tvGetLogoPalette(winnerImg);
  }

  async function resolveExportPalettes() {
    const winnerPal = await resolveWinnerPalette();
    const oppItems =
      window._tvOpponents && Array.isArray(window._tvOpponents.items) ? window._tvOpponents.items : [];
    const oppPalettes = await Promise.all(
      oppItems.map((it) => {
        if (!it || !it.image || typeof window.tvGetLogoPalette !== "function") return null;
        return window.tvGetLogoPalette(it.image).catch(() => null);
      }),
    );
    return { winnerPal, oppPalettes };
  }

  async function buildPreview() {
    const token = ++_previewToken;
    const { winnerPal, oppPalettes } = await resolveExportPalettes();
    if (token !== _previewToken) return;
    previewInner.innerHTML = buildCardHTML(winnerPal, oppPalettes);
    const wrapW = previewWrap.getBoundingClientRect().width || 680;
    const scale = wrapW / 1000;
    previewInner.style.transform = `scale(${scale})`;
    previewInner.style.width = "1000px";
    previewWrap.style.height = previewInner.scrollHeight * scale + "px";

    await injectCompassImage(previewInner, 1);
    if (token !== _previewToken) return;

    await waitForImages(previewInner);
    if (token !== _previewToken) return;

    previewWrap.style.height = previewInner.scrollHeight * scale + "px";
  }

  function openModal() {
    initIconChips();
    if (cbOpponents && !_oppOptionTouched) {
      cbOpponents.checked = !!(window._tvOpponents && window._tvOpponents.ready);
    }
    updatePills();
    getPoppinsEmbedCSS();
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
    setTimeout(buildPreview, 40);
  }
  function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }

  document.getElementById("modal-dl-btn").addEventListener("click", function () {
    const btn = this;
    const trGenerating = window.TV ? window.TV.tr("btn_generating") : "Génération…";
    btn.innerHTML = trGenerating;
    btn.disabled = true;

    resolveExportPalettes()
      .then(({ winnerPal, oppPalettes }) => {
        capArea.innerHTML = buildCardHTML(winnerPal, oppPalettes);
        return Promise.all([injectCompassImage(capArea), getPoppinsEmbedCSS()]);
      })
      .then(([, fontCSS]) => waitForImages(capArea).then(() => fontCSS))
      .then((fontCSS) => {
        const el = capArea.firstElementChild;
        const opts = fontCSS
          ? { pixelRatio: 2.2, backgroundColor: "#05060B", fontEmbedCSS: fontCSS }
          : { pixelRatio: 2.2, backgroundColor: "#05060B", skipFonts: true };
        return htmlToImage.toPng(el, opts);
      })
      .then((dataUrl) => {
        const a = document.createElement("a");
        a.download = "mes-resultats-tunisianvalues.png";
        a.href = dataUrl;
        document.body.appendChild(a);
        a.click();
        a.remove();

        const trDL = window.TV ? window.TV.tr("btn_download") : "Télécharger";
        btn.innerHTML = `<i class="bi bi-download text-sm leading-none" aria-hidden="true"></i> <span>${trDL}</span>`;
        btn.disabled = false;
      })
      .catch((err) => {
        console.error(err);
        btn.innerHTML = "Réessayer";
        btn.disabled = false;
      });
  });

  document.getElementById("download-btn")?.addEventListener("click", openModal);
  document.getElementById("modal-close-btn")?.addEventListener("click", closeModal);
  document.getElementById("modal-cancel-btn")?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
})();
