// ════════════════════════════════════════════════
// ÉTAT GLOBAL
// ════════════════════════════════════════════════
let _uv = {};
let _ua = {};
let _pop = 0;
let _popReady = false;
let _stages = null;
let _totalN = 0;
let _barsData = [];
let _rawResultData = null;

function tr(key, fallback) {
  if (window.TV && typeof window.TV.tr === "function") {
    const val = window.TV.tr(key);
    if (val && val !== key) return val;
  }
  return fallback !== undefined ? fallback : key;
}

function getWeightLabelMeta(num) {
  const v = Number.isFinite(num) ? num : 1;
  if (v < 0.75) {
    return {
      label: tr("weight_low", "Faible"),
      textClass: "text-slate-400",
      fillClass: "level-low",
    };
  }
  if (v <= 1.25) {
    return {
      label: tr("weight_normal", "Normal"),
      textClass: "text-slate-200",
      fillClass: "",
    };
  }
  if (v <= 1.6) {
    return {
      label: tr("weight_high", "Important"),
      textClass: "text-rose-200",
      fillClass: "level-high",
    };
  }
  return {
    label: tr("weight_priority", "Prioritaire"),
    textClass: "text-rose-300 font-semibold",
    fillClass: "level-high",
  };
}

function updateProgressiveBarUI(ax, num) {
  const clamped = Math.min(1.9, Math.max(0.1, Number.isFinite(num) ? num : 1));
  const pct = Math.round(((clamped - 0.1) / 1.8) * 100);
  const info = getWeightLabelMeta(clamped);

  const fill = document.getElementById(`weight-fill-${ax}`);
  const thumb = document.getElementById(`weight-thumb-${ax}`);
  const labelEl = document.getElementById(`weight-val-${ax}`);

  if (fill) {
    fill.style.width = pct + "%";
    fill.className = "tv-prog-fill " + info.fillClass;
  }
  if (thumb) {
    thumb.style.left = pct + "%";
  }
  if (labelEl) {
    labelEl.textContent = info.label;
    labelEl.className = "text-xs font-medium transition-colors " + info.textClass;
  }
}

// ════════════════════════════════════════════════
// CHARGEMENT DES DONNÉES (HASH / PARAMS / LOCALSTORAGE)
// ════════════════════════════════════════════════
function loadResultsData() {
  let hashStr = window.location.hash ? window.location.hash.substring(1) : "";
  let sharePayload = null;
  if (hashStr) {
    if (hashStr.startsWith("s=")) sharePayload = hashStr.substring(2);
    else if (hashStr.startsWith("share=")) sharePayload = hashStr.substring(6);
    else if (hashStr.includes("~") || hashStr.startsWith("eyJ") || hashStr.length >= 10) {
      sharePayload = hashStr;
    }
  }

  if (!sharePayload) sharePayload = getParam("share") || getParam("s");

  if (sharePayload) {
    const decoded = decodeResultsShare(sharePayload);
    if (decoded) return decoded;
  }

  if (getParam("s_pana") !== null) {
    return { outdated: true };
  }

  try {
    const saved = localStorage.getItem("tv_latest_results");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.axes) {
        if (typeof normalizeStoredProfile === "function") {
          return normalizeStoredProfile(parsed);
        }
        const answers = parsed.answers || {};
        const icons = Array.isArray(parsed.icons) ? parsed.icons : [];
        const duelChoices =
          parsed.duelChoices && typeof parsed.duelChoices === "object"
            ? parsed.duelChoices
            : typeof inferDuelChoicesFromIcons === "function"
              ? inferDuelChoicesFromIcons(icons)
              : {};
        const stages =
          parsed.stages && typeof parsed.stages === "object"
            ? parsed.stages
            : typeof computeParticipationStatus === "function"
              ? computeParticipationStatus(answers, duelChoices)
              : null;
        let axesData = parsed.axes;
        if (Object.keys(answers).length > 0 && typeof computeProfileFromAnswers === "function" && typeof questions !== "undefined") {
          const recomp = computeProfileFromAnswers(answers, duelChoices);
          if (recomp && recomp.axes) axesData = recomp.axes;
        }
        return {
          name: parsed.name || "",
          axes: axesData,
          icons,
          answers,
          duelChoices,
          stages,
          isShared: false,
        };
      }
    }
  } catch (e) {
    console.error("Erreur lecture localStorage:", e);
  }

  return null;
}

// ════════════════════════════════════════════════
// INIT PRINCIPAL
// ════════════════════════════════════════════════
window.onload = function () {
  _rawResultData = loadResultsData();

  if (_rawResultData && _rawResultData.outdated) {
    renderOutdatedShareState();
    return;
  }

  if (!_rawResultData || !_rawResultData.axes) {
    renderEmptyState();
    return;
  }

  try {
    sessionStorage.setItem("tv_current_results", JSON.stringify(_rawResultData));
  } catch (e) {
    // Ignore sessionStorage errors
  }

  if (typeof window.normalizeSpecialIcons === "function") {
    _rawResultData.icons = window.normalizeSpecialIcons(_rawResultData.icons);
  }
  window._tvIconsList = _rawResultData.icons || [];

  const tnFlagHero = document.getElementById("tn-flag-hero");
  if (tnFlagHero && window.tvFlagHTML) {
    tnFlagHero.innerHTML = window.tvFlagHTML("tn", "tv-flag-sm");
  }

  let totalN = 0;
  const axesKeys = typeof axes !== "undefined" ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];

  try {
    axesKeys.forEach((ax) => {
      const cfg = axesConfig[ax];
      const axData = _rawResultData.axes[ax] || { s: 0, n: 0, m: 0 };
      const s = parseFloat(axData.s || 0);
      const n = parseFloat(axData.n || 0);
      const m = parseFloat(axData.m || 0);

      let exactNeutral = 0;
      let exactLeft = 0;
      let exactRight = 0;

      if (m > 0) {
        exactNeutral = (n / m) * 100;
        const dm = m - n;
        if (dm > 0) {
          const dp = 100 - exactNeutral;
          const ns = (s + dm) / (2 * dm);
          exactLeft = ns * dp;
          exactRight = dp - exactLeft;
        }
      } else {
        exactNeutral = 100;
      }

      const rLeft = Math.round(exactLeft);
      const rNeutral = Math.round(exactNeutral);
      const rRight = 100 - rLeft - rNeutral;

      totalN += exactNeutral;
      _uv[ax] = pctToVector(exactLeft, exactRight);

      _barsData.push({
        ax,
        cfg,
        left: rLeft,
        right: rRight,
        neutral: rNeutral,
        leftExact: exactLeft,
        rightExact: exactRight,
        neutralExact: exactNeutral,
      });
    });

    _totalN = totalN;
    _ua = _rawResultData.answers || {};

    if (typeof computeParticipationStatus === "function") {
      const inferredDuels =
        _rawResultData.duelChoices && typeof _rawResultData.duelChoices === "object"
          ? _rawResultData.duelChoices
          : typeof inferDuelChoicesFromIcons === "function"
            ? inferDuelChoicesFromIcons(_rawResultData.icons)
            : {};
      _rawResultData.duelChoices = inferredDuels;
      if (!_rawResultData.stages) {
        _rawResultData.stages = computeParticipationStatus(_ua, inferredDuels);
      }
      _stages = _rawResultData.stages;
    }

    if (typeof getEffectivePopulism === "function" && typeof questions !== "undefined") {
      const popRes = getEffectivePopulism(_ua, _stages, questions);
      _popReady = Boolean(popRes.ready);
      _pop = popRes.score || 0;
    } else if (typeof questions !== "undefined") {
      _popReady = true;
      _pop = calculatePopulismScore(_ua, questions);
    }
    window._tvPopReady = _popReady;
  } catch (e) {
    console.error("Erreur de calcul des données :", e);
  }

  // Shared & Update banners
  const sharedBanner = document.getElementById("shared-banner");
  const sharedTitle = document.getElementById("shared-banner-title");
  const sharedSub = document.getElementById("shared-banner-sub");
  const returnMineBtn = document.getElementById("shared-return-mine-btn");
  const sharedResumeBtn = document.getElementById("shared-resume-btn");
  const sharedResumeLabel = document.getElementById("shared-resume-label");
  const updateBanner = document.getElementById("quiz-update-banner");
  const updateBody = document.getElementById("quiz-update-body");
  const updateBtn = document.getElementById("quiz-update-btn");
  const updateCta = document.getElementById("quiz-update-cta");

  function syncUpdateBanners() {
    const upd = _rawResultData && _rawResultData.updateInfo ? _rawResultData.updateInfo : null;
    const hasPendingUpdate = Boolean(upd && upd.needsUpdate);

    if (_rawResultData.isShared) {
      if (updateBanner) updateBanner.classList.add("hidden");
      if (sharedSub) {
        if (hasPendingUpdate) {
          sharedSub.textContent = tr(
            "share_banner_outdated_sub",
            "Ce lien date d'une version antérieure : {count} question(s) modifiée(s) ou ajoutée(s) ont été exclues du calcul.",
          ).replace("{count}", String(upd.updateCount));
        } else {
          sharedSub.textContent = tr("share_banner_sub", "Consultez ce positionnement ou comparez-le au vôtre.");
        }
      }
      if (sharedResumeLabel) {
        const isAllDone = Boolean(_stages && _stages.allDone);
        if (hasPendingUpdate) {
          sharedResumeLabel.removeAttribute("data-tv");
          sharedResumeLabel.textContent = tr("share_update_cta", "Mettre à jour ({count} q.)").replace(
            "{count}",
            String(upd.updateCount),
          );
        } else {
          sharedResumeLabel.setAttribute("data-tv", isAllDone ? "share_restore_cta" : "share_resume_cta");
          sharedResumeLabel.textContent = isAllDone
            ? tr("share_restore_cta", "Importer ce profil")
            : tr("share_resume_cta", "Reprendre le test");
        }
      }
      return;
    }

    if (updateBanner) {
      if (hasPendingUpdate) {
        updateBanner.classList.remove("hidden");
        if (updateBody) {
          updateBody.textContent = tr(
            "quiz_update_body",
            "{count} question(s) modifiée(s) ou ajoutée(s) nécessitent votre réponse. Vos {valid} autres réponses ont été conservées et vos scores recalculés.",
          )
            .replace("{count}", String(upd.updateCount))
            .replace("{valid}", String(upd.validCount));
        }
        if (updateCta) {
          updateCta.textContent = tr("share_update_cta", "Mettre à jour ({count} q.)").replace(
            "{count}",
            String(upd.updateCount),
          );
        }
      } else {
        updateBanner.classList.add("hidden");
      }
    }
  }

  if (updateBtn) {
    updateBtn.addEventListener("click", () => {
      const upd = _rawResultData && _rawResultData.updateInfo ? _rawResultData.updateInfo : null;
      const step = upd && upd.nextStep ? upd.nextStep : "main";
      if (typeof window.tvLaunchResumeStep === "function") {
        window.tvLaunchResumeStep(step);
      }
    });
  }

  if (_rawResultData.isShared && sharedBanner) {
    sharedBanner.classList.remove("hidden");
    if (sharedTitle) {
      const name = _rawResultData.name ? _rawResultData.name.trim() : "";
      sharedTitle.textContent = name
        ? tr("share_shared_by", "Profil politique partagé par {name}").replace("{name}", name)
        : tr("share_shared_by_anon", "Profil politique partagé");
    }
    if (sharedResumeBtn) {
      sharedResumeBtn.onclick = () => {
        try {
          const upd = _rawResultData && _rawResultData.updateInfo ? _rawResultData.updateInfo : null;
          const needsUpdate = Boolean(upd && upd.needsUpdate);
          localStorage.setItem(
            "tv_latest_results",
            JSON.stringify({
              name: _rawResultData.name || "",
              axes: _rawResultData.axes,
              icons: _rawResultData.icons || [],
              answers: _ua || {},
              duelChoices: _rawResultData.duelChoices || {},
              stages: _stages || null,
              questionVersions: _rawResultData.questionVersions || null,
              timestamp: Date.now(),
            }),
          );
          if (!needsUpdate && _stages && _stages.allDone) {
            localStorage.removeItem("tv_quiz_progress");
            window.location.href = "results.html";
            return;
          }
          const nextStep = needsUpdate
            ? upd.nextStep || "main"
            : !_stages || !_stages.wave1Done
              ? "main"
              : !_stages.wave2Done
                ? "context"
                : "duels";
          if (typeof buildQuizResumeState === "function") {
            const resumeState = buildQuizResumeState(_rawResultData, nextStep);
            localStorage.setItem("tv_quiz_progress", JSON.stringify(resumeState));
          }
          window.location.href = `quiz.html?step=${nextStep}`;
        } catch (e) {
          window.location.href = "quiz.html";
        }
      };
    }
    try {
      const hasMine = Boolean(localStorage.getItem("tv_latest_results"));
      if (returnMineBtn && hasMine) {
        returnMineBtn.classList.remove("hidden");
      }
      const sharedCompareBtn = document.getElementById("shared-compare-btn");
      if (sharedCompareBtn && hasMine) {
        sharedCompareBtn.classList.remove("hidden");
      }
    } catch (e) {
      // Ignore
    }
  }
  syncUpdateBanners();

  initShareModal();
  initCompareModal();
  initDashboardTabs();

  function renderUI() {
    const bc = document.getElementById("bars-container");
    const wc = document.getElementById("weights-container");
    if (bc) bc.innerHTML = "";

    let savedSessionWeights = null;
    try {
      const rawW = sessionStorage.getItem("tv_axis_weights");
      if (rawW) savedSessionWeights = JSON.parse(rawW);
    } catch (e) {
      savedSessionWeights = null;
    }

    const sliderValues = {};
    axesKeys.forEach((ax) => {
      const ex = document.getElementById(`weight-${ax}`);
      if (ex) {
        sliderValues[ax] = ex.value;
      } else if (savedSessionWeights && savedSessionWeights[ax] !== undefined) {
        sliderValues[ax] = String(savedSessionWeights[ax]);
      } else {
        sliderValues[ax] = "1";
      }
    });
    if (wc) wc.innerHTML = "";

    _barsData.forEach((b) => {
      const trName = tr("ax_" + b.ax, b.cfg.name);
      const trLeft = tr("ax_" + b.ax + "_left", b.cfg.leftLabel);
      const trRight = tr("ax_" + b.ax + "_right", b.cfg.rightLabel);
      const trNeutral = tr("neutral_pct", "Neutre");
      const cL = window.tvAxisColor ? window.tvAxisColor(b.cfg.leftColor) : b.cfg.leftColor;
      const cR = window.tvAxisColor ? window.tvAxisColor(b.cfg.rightColor) : b.cfg.rightColor;
      const domLeft = b.left >= b.right;

      if (bc) {
        bc.innerHTML += `
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-slate-100">${trName}</span>
              <span class="text-[11px] font-medium text-slate-400 tabular-nums">${trNeutral} ${b.neutral}%</span>
            </div>
            <div class="w-full bg-white/[0.08] rounded-full h-3.5 flex overflow-hidden bar-shadow">
              <div style="width:${b.left}%;background-color:${cL}" class="h-full transition-all duration-300"></div>
              <div style="width:${b.neutral}%;background-color:rgba(148,163,184,0.32)" class="h-full transition-all duration-300"></div>
              <div style="width:${b.right}%;background-color:${cR}" class="h-full transition-all duration-300"></div>
            </div>
            <div class="flex items-baseline justify-between gap-2 mt-2 text-xs">
              <div class="flex items-baseline gap-1.5 min-w-0">
                <span class="font-bold tabular-nums ${domLeft ? "text-base" : "text-xs opacity-75"}" style="color:${cL}">${b.left}%</span>
                <span class="truncate ${domLeft ? "text-slate-100 font-medium" : "text-slate-400"}">${trLeft}</span>
              </div>
              <div class="flex items-baseline gap-1.5 min-w-0 justify-end">
                <span class="truncate text-right ${!domLeft ? "text-slate-100 font-medium" : "text-slate-400"}">${trRight}</span>
                <span class="font-bold tabular-nums ${!domLeft ? "text-base" : "text-xs opacity-75"}" style="color:${cR}">${b.right}%</span>
              </div>
            </div>
          </div>`;
      }

      if (wc) {
        const parsedNum = parseFloat(sliderValues[b.ax] || "1");
        const currentNum = Math.min(1.9, Math.max(0.1, Number.isFinite(parsedNum) ? parsedNum : 1));
        const pct = Math.round(((currentNum - 0.1) / 1.8) * 100);
        const levelInfo = getWeightLabelMeta(currentNum);

        wc.innerHTML += `
          <div>
            <div class="flex items-center justify-between gap-3 mb-2">
              <label for="weight-${b.ax}" class="text-sm font-semibold text-slate-100">${trName}</label>
              <span id="weight-val-${b.ax}" class="text-xs font-medium ${levelInfo.textClass} transition-colors">${levelInfo.label}</span>
            </div>
            <div class="tv-prog-wrap">
              <input type="range" id="weight-${b.ax}" min="0.1" max="1.9" step="0.05" value="${currentNum.toFixed(2)}" class="tv-prog-input" />
              <div class="tv-prog-track">
                <div class="tv-prog-center-mark"></div>
                <div id="weight-fill-${b.ax}" class="tv-prog-fill ${levelInfo.fillClass}" style="width:${pct}%"></div>
                <div id="weight-thumb-${b.ax}" class="tv-prog-thumb" style="left:${pct}%"></div>
              </div>
            </div>
          </div>`;
      }
    });

    if (wc && !wc.__progBound) {
      wc.__progBound = true;
      wc.addEventListener("input", (e) => {
        const inp = e.target.closest(".tv-prog-input");
        if (!inp) return;
        const ax = inp.id.replace("weight-", "");
        updateProgressiveBarUI(ax, parseFloat(inp.value));
      });
    }

    const popMeter = document.getElementById("populism-meter");
    if (popMeter) {
      const popThreshold = typeof POPULISM_DISPLAY_THRESHOLD !== "undefined" ? POPULISM_DISPLAY_THRESHOLD : 50;
      if (_popReady && _pop >= popThreshold) {
        const badgeLabel = _pop >= 75
          ? tr("pop_badge_strong", "Populiste")
          : tr("pop_badge_leaning", "Tendance populiste");
        const badgeTone = _pop >= 75
          ? "bg-rose-500/15 border-rose-400/35 text-rose-200"
          : "bg-amber-500/15 border-amber-400/35 text-amber-200";
        popMeter.className = `inline-flex items-center gap-2 px-3 py-1 rounded-full border backdrop-blur-xl text-xs font-medium whitespace-nowrap ${badgeTone}`;
        popMeter.innerHTML = `
          <i class="bi bi-megaphone-fill text-rose-400 text-[12px] leading-none flex-shrink-0" aria-hidden="true"></i>
          <span>${badgeLabel}</span>`;
        popMeter.classList.remove("hidden");
      } else {
        popMeter.classList.add("hidden");
        popMeter.innerHTML = "";
      }
    }

    const iconsList = _rawResultData.icons || [];
    const specContainer = document.getElementById("special-icons-container");
    if (specContainer) {
      if (iconsList.length > 0) {
        const trSpecTitle = tr("results_special_title", "Positions Spéciales");
        let h = `<h3 class="text-base font-semibold text-slate-50 mb-4">${trSpecTitle}</h3><div class="grid grid-cols-2 sm:grid-cols-3 gap-3.5">`;
        iconsList.forEach((n) => {
          const specName = tr("spec_" + n, specialLabels[n] || n);
          const mono =
            typeof window.getTvIconMonogram === "function"
              ? window.getTvIconMonogram(n)
              : { text: String(n || "?").slice(0, 2).toUpperCase(), tint: "rgba(148, 163, 184, 0.24)" };
          h += `
            <div class="tv-medallion-card p-4 flex flex-col items-center text-center gap-3">
              <div class="tv-medallion-frame w-[72px] h-[72px] sm:w-[76px] sm:h-[76px] p-[2px] flex items-center justify-center flex-shrink-0 relative">
                <div class="tv-monogram-coin text-lg sm:text-xl" style="--coin-tint:${mono.tint};">${tvEscapeHtml(mono.text)}</div>
                <img src="icons/${encodeURIComponent(n)}.png" alt="${tvEscapeHtml(specName)}" class="rounded-full object-cover drop-shadow-[0_6px_14px_rgba(0,0,0,0.6)]" style="position:absolute;inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);" onload="if(this.previousElementSibling)this.previousElementSibling.style.display='none';" onerror="this.remove();" />
              </div>
              <span class="text-xs font-medium text-slate-200 leading-snug">${tvEscapeHtml(specName)}</span>
            </div>`;
        });
        h += `</div>`;
        specContainer.innerHTML = h;
        specContainer.classList.remove("hidden");
      } else {
        specContainer.classList.add("hidden");
      }
    }

    renderProgressionCards();
    const resStageNote = document.getElementById("results-stage-note");
    const rankStageNote = document.getElementById("ranking-stage-note");
    const showProvisionalNote = !_popReady;
    if (resStageNote) {
      resStageNote.textContent = tr(
        "results_stage_provisional",
        "Classification provisoire selon vos réponses fournies pour l’instant — les positions des partis et personnalités s’ajustent si vous complétez les questions contextuelles."
      );
      resStageNote.classList.toggle("hidden", !showProvisionalNote);
    }
    if (rankStageNote) {
      rankStageNote.textContent = tr(
        "ranking_stage_provisional",
        "Classification des partis et personnalités selon vos réponses fournies pour l’instant (questions principales uniquement)."
      );
      rankStageNote.classList.toggle("hidden", !showProvisionalNote);
    }
    calculateMatch();
  }

  window.tvLaunchResumeStep = function (step) {
    if (!_rawResultData) return;
    try {
      if (typeof buildQuizResumeState === "function") {
        const resumeState = buildQuizResumeState(_rawResultData, step);
        localStorage.setItem("tv_quiz_progress", JSON.stringify(resumeState));
      }
    } catch (e) {
      // Ignore quota errors
    }
    window.location.href = `quiz.html?step=${encodeURIComponent(step)}`;
  };

  function buildProgressionCardHTML(compactDone) {
    const s = _stages;
    if (!s) return "";
    const fmt = (key, fb, count, total) =>
      tr(key, fb).replace("{count}", String(count)).replace("{total}", String(total));

    if (compactDone && s.allDone) {
      return `
        <div class="glass-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 flex-shrink-0">
              <i class="bi bi-check2-circle text-lg leading-none" aria-hidden="true"></i>
            </div>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-slate-50">${tr("prog_card_title_done", "Parcours complet")}</p>
              <p class="text-xs text-slate-400">${tr("prog_card_sub_done", "Toutes les étapes du test ont été complétées.")}</p>
            </div>
          </div>
          <button type="button" onclick="window.tvLaunchResumeStep('duels')" class="btn-glass px-4 py-2 text-xs whitespace-nowrap cursor-pointer">
            ${tr("prog_btn_review_duels", "Revoir")}
          </button>
        </div>`;
    }

    const stepRow = (done, label, btnHTML) => `
      <div class="glass-sub px-4 py-3 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <span class="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
            done
              ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-300"
              : "bg-white/[0.06] border border-white/15 text-slate-400"
          }">
            <i class="bi ${done ? "bi-check-lg" : "bi-circle"} text-[11px] leading-none" aria-hidden="true"></i>
          </span>
          <span class="text-xs sm:text-sm font-medium ${done ? "text-slate-200" : "text-slate-50"} truncate">${label}</span>
        </div>
        <div class="flex-shrink-0">${btnHTML}</div>
      </div>`;

    const doneTag = `<span class="text-[11px] font-medium text-emerald-300 whitespace-nowrap">${tr("prog_status_done", "Terminé")}</span>`;
    const mainBtn = s.wave1Done
      ? doneTag
      : `<button type="button" onclick="window.tvLaunchResumeStep('main')" class="btn-crimson px-3.5 py-1.5 text-xs whitespace-nowrap cursor-pointer">${tr("prog_btn_complete", "Compléter")}</button>`;
    const ctxBtn = s.wave2Done
      ? doneTag
      : `<button type="button" onclick="window.tvLaunchResumeStep('context')" class="btn-crimson px-3.5 py-1.5 text-xs whitespace-nowrap cursor-pointer">${tr("prog_btn_complete", "Compléter")}</button>`;
    const duelsBtn = s.duelsDone
      ? `<button type="button" onclick="window.tvLaunchResumeStep('duels')" class="btn-glass px-3.5 py-1.5 text-xs whitespace-nowrap cursor-pointer">${tr("prog_btn_review_duels", "Revoir")}</button>`
      : `<button type="button" onclick="window.tvLaunchResumeStep('duels')" class="${s.wave2Done ? "btn-crimson" : "btn-glass"} px-3.5 py-1.5 text-xs whitespace-nowrap cursor-pointer">${tr("prog_btn_duels", "Faire les duels")}</button>`;

    return `
      <div class="glass-card glass-card-ruby p-5 sm:p-6 space-y-4">
        <div>
          <h3 class="text-base font-semibold text-slate-50">${tr("prog_card_title", "Affiner votre profil")}</h3>
          <p class="text-xs text-slate-300/80 mt-0.5">${tr("prog_card_sub", "Complétez les étapes facultatives sans perdre vos réponses actuelles.")}</p>
        </div>
        <div class="space-y-2.5">
          ${stepRow(s.wave1Done, fmt("prog_step_main", "Questions principales ({count} / {total})", s.wave1Count, s.wave1Total), mainBtn)}
          ${stepRow(s.wave2Done, fmt("prog_step_context", "Questions contextuelles ({count} / {total})", s.wave2Count, s.wave2Total), ctxBtn)}
          ${stepRow(s.duelsDone, fmt("prog_step_duels", "Duels bonus ({count} / {total})", s.duelsCount, s.duelsTotal), duelsBtn)}
        </div>
      </div>`;
  }

  function renderProgressionCards() {
    const profSlot = document.getElementById("progression-card-profile");
    const refSlot = document.getElementById("progression-card-refine");
    if (!_stages || _rawResultData.isShared) {
      if (profSlot) profSlot.classList.add("hidden");
      if (refSlot) refSlot.classList.add("hidden");
      return;
    }
    if (profSlot) {
      if (_stages.allDone) {
        profSlot.classList.add("hidden");
        profSlot.innerHTML = "";
      } else {
        profSlot.innerHTML = buildProgressionCardHTML(false);
        profSlot.classList.remove("hidden");
      }
    }
    if (refSlot) {
      refSlot.innerHTML = buildProgressionCardHTML(true);
      refSlot.classList.remove("hidden");
    }
  }

  const OPP_PREFS_KEY = "tv_opp_prefs_v2";
  const HIST_PARTIES = new Set(["upl", "tahya", "frontpopulaire"]);
  const getOppProfileKey = () => {
    const raw = window.location.hash || "default";
    let h = 5381;
    for (let i = 0; i < raw.length; i++) {
      h = ((h << 5) + h + raw.charCodeAt(i)) | 0;
    }
    return `p_${(h >>> 0).toString(36)}`;
  };
  const loadOppPrefs = () => {
    try {
      const raw = localStorage.getItem(OPP_PREFS_KEY);
      if (!raw) return null;
      const store = JSON.parse(raw);
      if (!store || typeof store !== "object") return null;
      const entry = store[getOppProfileKey()];
      if (!entry || typeof entry !== "object") return null;
      return {
        sharedAx: typeof entry.sharedAx === "string" ? entry.sharedAx : "auto",
        clashAx: typeof entry.clashAx === "string" ? entry.clashAx : "auto",
        activeOnly: entry.activeOnly !== false,
      };
    } catch (e) {
      return null;
    }
  };
  const saveOppPrefs = (prefs) => {
    try {
      const raw = localStorage.getItem(OPP_PREFS_KEY);
      const store = raw ? JSON.parse(raw) || {} : {};
      store[getOppProfileKey()] = prefs;
      localStorage.setItem(OPP_PREFS_KEY, JSON.stringify(store));
    } catch (e) {
      // ignore localStorage errors
    }
  };
  let _lastOppParties = [];
  let _lastTopPartyId = null;
  let _oppPrefs = loadOppPrefs();
  let _oppStep = 1;
  let _oppDraft = { sharedAx: "auto", clashAx: "auto", activeOnly: true };
  let _oppSkippedStep2 = false;

  renderUI();

  document.addEventListener("tv:langchange", function () {
    renderUI();
    syncUpdateBanners();
    const compassPanel = document.getElementById("tab-panel-compass");
    if (typeof window.renderCompass === "function" && compassPanel && !compassPanel.classList.contains("hidden")) {
      window.renderCompass();
    }
    if (typeof window.__tvRerenderCompare === "function") {
      window.__tvRerenderCompare();
    }
  });

  function calculateMatch() {
    const weights = {};
    axesKeys.forEach((ax) => {
      const el = document.getElementById(`weight-${ax}`);
      const parsedVal = el ? parseFloat(el.value) : 1;
      weights[ax] = Number.isFinite(parsedVal) ? parsedVal : 1;
    });
    try {
      sessionStorage.setItem("tv_axis_weights", JSON.stringify(weights));
    } catch (e) {
      // ignore sessionStorage errors
    }

    const mid = (rv) => {
      const m = {};
      for (const ax in rv) m[ax] = (rv[ax][0] + rv[ax][1]) / 2;
      return m;
    };

    // 1. PARTIES
    let scores = [];
    ideologies.forEach((party) => {
      let vet = false;
      const rv = typeof getEntityRangeVector === "function" ? getEntityRangeVector(party, _popReady) : party.range_vector;
      const pm = mid(rv);
      const axisVetos = [];
      const questionVetos = [];
      const axisGaps = [];

      ["demo", "reli", "econ"].forEach((ax) => {
        const u = _uv[ax];
        const mn = Math.min(rv[ax][0], rv[ax][1]);
        const mx = Math.max(rv[ax][0], rv[ax][1]);
        const dist = u < mn ? mn - u : u > mx ? u - mx : 0;
        if (dist > 100) {
          vet = true;
          axisVetos.push({ ax, dist });
        }
      });

      if (party.vetos) {
        for (const q in party.vetos) {
          const r = party.vetos[q];
          const triggered =
            typeof evaluateVetoRule === "function"
              ? evaluateVetoRule(_ua, q, r)
              : _ua[q] !== undefined && ((r.type === "greater" && _ua[q] > r.val) || (r.type === "less" && _ua[q] < r.val));
          if (triggered) {
            vet = true;
            questionVetos.push({ qId: q, userVal: _ua[q], rule: r });
          }
        }
      }

      let sim = cosineSimilarity(_uv, pm, weights);
      let base = (sim + 1) * 50;
      let pen = 0;
      let sumDist = 0;

      axesKeys.forEach((ax) => {
        const u = _uv[ax];
        const mn = Math.min(rv[ax][0], rv[ax][1]);
        const mx = Math.max(rv[ax][0], rv[ax][1]);
        const w = weights[ax];
        const zoneDist = u < mn ? mn - u : u > mx ? u - mx : 0;
        const absDist = Math.abs(u - pm[ax]);
        sumDist += absDist;
        pen += zoneDist * 0.2 * w;
        axisGaps.push({
          ax,
          dist: absDist,
          zoneDist,
          userVal: u,
          targetMin: mn,
          targetMax: mx,
          targetMid: pm[ax],
        });
      });

      axisGaps.sort((a, b) => b.dist - a.dist);

      const popDiff = _popReady ? Math.abs(_pop - party.populism) : 0;
      const popPenalty = _popReady ? Math.round(popDiff * 0.12) : 0;
      const rawScore = Math.max(0, Math.min(100, Math.round(base - pen) - popPenalty));
      const sc = vet ? 0 : rawScore;
      const totalVetos = party.vetos ? Object.keys(party.vetos).length : 0;
      const avgDist = sumDist / axesKeys.length;
      // Score d'opposition idéologique sans biais lié au nombre brut de vetos
      const oppScore = sim * 100 - axisVetos.length * 10;

      scores.push({
        name: party.name,
        score: sc,
        rawScore,
        oppScore,
        cosine: sim,
        avgDist,
        totalVetos,
        veto: vet,
        image: party.image,
        id: party.id,
        populism: party.populism,
        popDiff,
        axisVetos,
        questionVetos,
        axisGaps,
      });
    });
    scores.sort((a, b) => b.score - a.score);

    // 2. PERSONALITIES
    let persScores = [];
    if (typeof personalities !== "undefined") {
      personalities.forEach((p) => {
        let vet = false;
        const pm = typeof getEntityVector === "function" ? getEntityVector(p, _popReady) : p.vector;
        const axisVetos = [];
        const questionVetos = [];
        const axisGaps = [];

        ["demo", "reli", "econ"].forEach((ax) => {
          const u = _uv[ax];
          const dist = Math.abs(u - pm[ax]);
          if (dist > 100) {
            vet = true;
            axisVetos.push({ ax, dist });
          }
        });

        if (p.vetos) {
          for (const q in p.vetos) {
            const r = p.vetos[q];
            const triggered =
              typeof evaluateVetoRule === "function"
                ? evaluateVetoRule(_ua, q, r)
                : _ua[q] !== undefined && ((r.type === "greater" && _ua[q] > r.val) || (r.type === "less" && _ua[q] < r.val));
            if (triggered) {
              vet = true;
              questionVetos.push({ qId: q, userVal: _ua[q], rule: r });
            }
          }
        }

        let sim = cosineSimilarity(_uv, pm, weights);
        let base = (sim + 1) * 50;
        let pen = 0;
        let sumDist = 0;

        axesKeys.forEach((ax) => {
          const u = _uv[ax];
          const w = weights[ax];
          const dist = Math.abs(u - pm[ax]);
          sumDist += dist;
          pen += dist * 0.12 * w;
          axisGaps.push({
            ax,
            dist,
            zoneDist: dist,
            userVal: u,
            targetMin: pm[ax],
            targetMax: pm[ax],
            targetMid: pm[ax],
          });
        });

        axisGaps.sort((a, b) => b.dist - a.dist);

        let bonus = 0;
        if (p.boosts) {
          for (const q in p.boosts) {
            const b = p.boosts[q];
            const hit =
              typeof evaluateBoostRule === "function"
                ? evaluateBoostRule(_ua, q, b)
                : _ua[q] !== undefined && ((b.type === "greater" && _ua[q] > b.val) || (b.type === "less" && _ua[q] < b.val));
            if (hit) {
              bonus += b.bonus;
            }
          }
        }

        const popDiff = _popReady ? Math.abs(_pop - p.populism) : 0;
        const popPenalty = _popReady ? Math.round(popDiff * 0.12) : 0;
        const rawScore = Math.max(0, Math.min(100, Math.round(base - pen) - popPenalty + bonus));
        const sc = vet ? 0 : rawScore;
        const totalVetos = p.vetos ? Object.keys(p.vetos).length : 0;
        const avgDist = sumDist / axesKeys.length;
        const oppScore = sim * 100 - axisVetos.length * 10;

        persScores.push({
          name: p.name,
          score: sc,
          rawScore,
          oppScore,
          cosine: sim,
          avgDist,
          totalVetos,
          veto: vet,
          image: p.image,
          id: p.id,
          populism: p.populism,
          popDiff,
          axisVetos,
          questionVetos,
          axisGaps,
        });
      });
      persScores.sort((a, b) => b.score - a.score);
    }

    const avgN = _totalN / axesKeys.length;
    document.getElementById("neutrality-warning")?.classList.toggle("hidden", avgN <= 50);

    let top = scores[0];
    const indep = avgN > 60 || !top || top.score < 50;
    const trIndep = tr("results_independent", "Indépendant / Sans Affiliation");
    if (indep) top = { name: trIndep, score: top ? top.score : 0, image: null };

    const getDetailUrl = (type, id) => {
      const p = new URLSearchParams(window.location.search);
      p.set("type", type);
      p.set("id", id);
      return `detail.html?${p.toString()}${window.location.hash || ""}`;
    };

    // Hero Party Card
    const partyCard = document.getElementById("hero-party-card");
    const partyBadge = document.getElementById("party-match-badge");
    const lbl = document.getElementById("ideology-label");
    const winImg = document.getElementById("winner-image-container");

    if (partyBadge) {
      partyBadge.textContent = indep ? "—" : `${top.score}%`;
    }
    if (lbl) lbl.textContent = top.name;
    if (winImg) {
      winImg.innerHTML = top.image
        ? `<img src="${top.image}" alt="${top.name}" class="w-full h-full object-contain" />`
        : `<svg class="w-10 h-8 text-slate-400" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 16.5a9.5 9.5 0 0 1 19 0"/><path d="M6.2 16.5a5.8 5.8 0 0 1 11.6 0"/><path d="M9.9 16.5a2.1 2.1 0 0 1 4.2 0"/></svg>`;
    }
    if (partyCard) {
      if (!indep && top.id) {
        partyCard.style.cursor = "pointer";
        partyCard.onclick = () => {
          window.location.href = getDetailUrl("party", top.id);
        };
      } else {
        partyCard.style.cursor = "default";
        partyCard.onclick = null;
      }
    }

    // Hero Personality Card
    let topPers = persScores[0];
    const trNoPers = tr("results_no_personality", "Aucune figure proche");
    const noPers = indep || !topPers || topPers.score < 45;
    if (noPers) topPers = { name: trNoPers, score: topPers ? topPers.score : 0, image: null };

    const persCard = document.getElementById("hero-pers-card");
    const persBadge = document.getElementById("pers-match-badge");
    const persLbl = document.getElementById("personality-label");
    const persImg = document.getElementById("personality-image-container");

    if (persBadge) persBadge.textContent = noPers ? "—" : `${topPers.score}%`;
    if (persLbl) persLbl.textContent = topPers.name;
    if (persImg) {
      persImg.innerHTML = topPers.image
        ? `<img src="${topPers.image}" alt="${topPers.name}" class="w-full h-full object-cover" />`
        : `<svg class="w-12 h-12 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z"/></svg>`;
    }
    if (persCard) {
      if (!noPers && topPers.id) {
        persCard.style.cursor = "pointer";
        persCard.onclick = () => {
          window.location.href = getDetailUrl("personality", topPers.id);
        };
      } else {
        persCard.style.cursor = "default";
        persCard.onclick = null;
      }
    }

    // 3. RANKING PARTIES
    const trIncomp = tr("result_incompatible", "Éloigné");
    const trReadHist = tr("btn_read_history", "Aperçu historique");
    let h = "";
    scores.forEach((s, idx) => {
      const barColor = s.veto ? "#64748b" : s.score > 80 ? "#10b981" : s.score > 60 ? "#34d399" : s.score > 40 ? "#fbbf24" : "#fb7185";
      const imgH = s.image
        ? `<div class="w-11 h-11 glass-tile p-1.5 flex items-center justify-center flex-shrink-0"><img src="${s.image}" alt="${s.name}" class="w-full h-full object-contain" onerror="this.style.display='none'"></div>`
        : `<div class="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-xs font-semibold text-slate-300 flex-shrink-0">?</div>`;
      const trHistText = tr("hist_" + s.id, "");
      const detailHref = s.id ? getDetailUrl("party", s.id) : "";

      h += `
        <div ${detailHref ? `onclick="window.location.href='${detailHref}'"` : ""} class="glass-sub p-3.5 ${s.veto ? "opacity-65" : ""} ${detailHref ? "cursor-pointer hover:bg-white/[0.06] hover:border-white/20" : ""} transition-colors">
          <div class="flex items-center gap-3">
            <span class="w-6 text-center text-xs font-semibold text-slate-400 tabular-nums flex-shrink-0">#${idx + 1}</span>
            ${imgH}
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-semibold text-slate-100 truncate">${s.name}</span>
                <span class="text-xs font-semibold tabular-nums px-2.5 py-0.5 rounded-full whitespace-nowrap flex-shrink-0" style="background: rgba(255,255,255,0.07); color: ${barColor}; border: 1px solid rgba(255,255,255,0.1);">${s.veto ? trIncomp : s.score + "%"}</span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-2">
                <div class="h-full rounded-full" style="width:${s.veto ? 100 : s.score}%; background:${barColor}; opacity:${s.veto ? 0.35 : 1};"></div>
              </div>
              ${s.id && trHistText ? `
              <button type="button" onclick="event.stopPropagation(); document.getElementById('hist-${s.id}').classList.toggle('hidden')" class="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-rose-300 hover:text-rose-200 cursor-pointer">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                ${trReadHist}
              </button>` : ""}
            </div>
          </div>
          ${s.id && trHistText ? `
          <div id="hist-${s.id}" onclick="event.stopPropagation()" class="hidden mt-3 pt-3 border-t border-white/10 text-xs text-slate-300 leading-relaxed">${trHistText}</div>` : ""}
        </div>`;
    });
    const rankContent = document.getElementById("ranking-content");
    if (rankContent) rankContent.innerHTML = h;

    // 4. RANKING PERSONALITIES
    let hPerso = "";
    persScores.forEach((s, idx) => {
      const barColor = s.veto ? "#64748b" : s.score > 80 ? "#38bdf8" : s.score > 60 ? "#34d399" : s.score > 40 ? "#fbbf24" : "#fb7185";
      const imgH = s.image
        ? `<img src="${s.image}" alt="${s.name}" class="w-11 h-11 rounded-full object-cover ring-1 ring-white/20 bg-slate-800 flex-shrink-0" onerror="this.style.display='none'">`
        : `<div class="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold text-slate-300 flex-shrink-0">?</div>`;
      const detailHref = s.id ? getDetailUrl("personality", s.id) : "";

      hPerso += `
        <div ${detailHref ? `onclick="window.location.href='${detailHref}'"` : ""} class="glass-sub p-3.5 ${s.veto ? "opacity-65" : ""} ${detailHref ? "cursor-pointer hover:bg-white/[0.06] hover:border-white/20" : ""} transition-colors">
          <div class="flex items-center gap-3">
            <span class="w-6 text-center text-xs font-semibold text-slate-400 tabular-nums flex-shrink-0">#${idx + 1}</span>
            ${imgH}
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-semibold text-slate-100 truncate">${s.name}</span>
                <span class="text-xs font-semibold tabular-nums px-2.5 py-0.5 rounded-full whitespace-nowrap flex-shrink-0" style="background: rgba(255,255,255,0.07); color: ${barColor}; border: 1px solid rgba(255,255,255,0.1);">${s.veto ? trIncomp : s.score + "%"}</span>
              </div>
              <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-2">
                <div class="h-full rounded-full" style="width:${s.veto ? 100 : s.score}%; background:${barColor}; opacity:${s.veto ? 0.35 : 1};"></div>
              </div>
            </div>
          </div>
        </div>`;
    });
    const rankPersoContent = document.getElementById("ranking-perso-content");
    if (rankPersoContent) rankPersoContent.innerHTML = hPerso;

    // 5. INTERNATIONAL MATCH
    renderTopInternationalMatch(top, indep);

    // 6. OPPOSITIONS (Parti le plus opposé + Parti rival)
    renderOpposites(scores, top ? top.id : null);
  }

  function renderTopInternationalMatch(topParty, isIndep) {
    const userCountry = localStorage.getItem("tv_user_country") || "tn";
    const intlSeparator = document.getElementById("intl-party-separator");
    const intlCol = document.getElementById("intl-party-col");
    const intlBox = document.getElementById("intl-winner-image-container");
    const intlLogoImg = document.getElementById("intl-party-logo-img");
    const intlPlaceholder = document.getElementById("intl-party-logo-placeholder");
    const intlFlagSlot = document.getElementById("intl-party-country-flag-slot");
    const intlCountryNameTxt = document.getElementById("intl-country-name-txt");
    const resetIntlTile = () => {
      if (!intlBox) return;
      intlBox.removeAttribute("data-logo-mode");
      intlBox.style.removeProperty("--logo-rgb");
    };

    if (userCountry === "tn" || isIndep || !topParty || !topParty.id) {
      if (intlSeparator) intlSeparator.classList.add("hidden");
      if (intlCol) intlCol.classList.add("hidden");
      return;
    }

    const countryMeta =
      typeof internationalEquivalents !== "undefined" && internationalEquivalents._countryMeta
        ? internationalEquivalents._countryMeta[userCountry]
        : null;
    const eqData =
      typeof internationalEquivalents !== "undefined" && internationalEquivalents[topParty.id]
        ? internationalEquivalents[topParty.id][userCountry]
        : null;

    if (intlCountryNameTxt) intlCountryNameTxt.textContent = countryMeta ? countryMeta.name : userCountry.toUpperCase();
    if (intlFlagSlot && window.tvFlagHTML) intlFlagSlot.innerHTML = window.tvFlagHTML(userCountry, "tv-flag-sm");
    if (intlSeparator) intlSeparator.classList.remove("hidden");
    if (intlCol) intlCol.classList.remove("hidden");

    if (!eqData) {
      resetIntlTile();
      if (intlLogoImg) intlLogoImg.classList.add("hidden");
      if (intlPlaceholder) {
        intlPlaceholder.classList.remove("hidden");
        intlPlaceholder.textContent = "Spécificité TN";
      }
      return;
    }

    if (eqData.logo) {
      if (intlLogoImg) {
        intlLogoImg.src = eqData.logo;
        intlLogoImg.classList.remove("hidden");
        intlLogoImg.onerror = () => {
          resetIntlTile();
          intlLogoImg.classList.add("hidden");
          if (intlPlaceholder) {
            intlPlaceholder.classList.remove("hidden");
            intlPlaceholder.textContent = eqData.name;
          }
        };
      }
      if (intlPlaceholder) intlPlaceholder.classList.add("hidden");
    } else {
      resetIntlTile();
      if (intlLogoImg) intlLogoImg.classList.add("hidden");
      if (intlPlaceholder) {
        intlPlaceholder.classList.remove("hidden");
        intlPlaceholder.textContent = eqData.name;
      }
    }
  }

  function getOppAxisNames() {
    return {
      pana: tr("ax_pana", "Panarabisme"),
      coop: tr("ax_coop", "Coopération"),
      econ: tr("ax_econ", "Économie"),
      reli: tr("ax_reli", "Religion"),
      soci: tr("ax_soci", "Sociétal"),
      demo: tr("ax_demo", "Démocratie"),
      decent: tr("ax_decent", "Gouvernance"),
    };
  }

  function pickOppositionRoles(list, topId, prefs) {
    if (!Array.isArray(list) || !list.length) return [];
    const activeOnly = !prefs || prefs.activeOnly !== false;
    let workingList = activeOnly ? list.filter((x) => !HIST_PARTIES.has(x.id)) : list;
    if (workingList.length < 2) workingList = list;

    const used = new Set();
    if (topId) used.add(topId);
    const out = [];

    const enriched = workingList.map((x) => {
      const gaps = Array.isArray(x.axisGaps) && x.axisGaps.length ? x.axisGaps : [];
      const gapMap = {};
      gaps.forEach((g) => {
        gapMap[g.ax] = g.dist;
      });
      const maxGap = gaps.length ? gaps[0].dist : 0;
      const topGapAx = gaps.length ? gaps[0].ax : "";
      const sameDir = gaps.filter((g) => {
        const u = g.userVal;
        const t = g.targetMid;
        return Math.abs(u) > 15 && Math.abs(t) > 15 && (u > 0) === (t > 0);
      }).length;
      return { ...x, gapMap, maxGap, topGapAx, sameDir };
    });

    // 1. Parti le plus opposé : direction idéologique la plus contraire sur les 7 axes (cosinus le plus bas)
    const oppPool = enriched.filter((x) => !used.has(x.id));
    const opposed = [...(oppPool.length ? oppPool : enriched)].sort(
      (a, b) => a.cosine - b.cosine || (b.avgDist || 0) - (a.avgDist || 0)
    )[0];
    if (opposed) {
      used.add(opposed.id);
      out.push({ key: "opposed", entity: opposed });
    }

    // 2. Parti rival : basé sur les critères choisis (terrain commun vs désaccord), ou auto
    const base = enriched.filter((x) => !used.has(x.id));
    const sharedAx = prefs && prefs.sharedAx ? prefs.sharedAx : "auto";
    let clashAx = prefs && prefs.clashAx ? prefs.clashAx : "auto";
    if (sharedAx !== "auto" && clashAx === sharedAx) clashAx = "auto";

    let rival = null;
    let rivalMeta = { mode: "auto" };

    if (base.length && (sharedAx !== "auto" || clashAx !== "auto")) {
      const scored = base.map((x) => {
        const gaps = Array.isArray(x.axisGaps) ? x.axisGaps : [];
        let sAx = sharedAx;
        let sDist = 0;
        let cAx = clashAx;
        let cDist = 0;

        if (sAx !== "auto") {
          sDist = typeof x.gapMap[sAx] === "number" ? x.gapMap[sAx] : 100;
        } else {
          const other = gaps.filter((g) => g.ax !== cAx).sort((a, b) => a.dist - b.dist)[0];
          sAx = other ? other.ax : "";
          sDist = other ? other.dist : 100;
        }

        if (cAx !== "auto") {
          cDist = typeof x.gapMap[cAx] === "number" ? x.gapMap[cAx] : 0;
        } else {
          const other = gaps.filter((g) => g.ax !== sAx).sort((a, b) => b.dist - a.dist)[0];
          cAx = other ? other.ax : "";
          cDist = other ? other.dist : 0;
        }

        const score = cDist - sDist * 1.1;
        return { entity: x, score, sAx, sDist, cAx, cDist };
      });
      scored.sort((a, b) => b.score - a.score || (b.entity.maxGap || 0) - (a.entity.maxGap || 0));
      const best = scored[0];
      if (best) {
        rival = best.entity;
        rivalMeta = {
          mode: "axes",
          sharedAx: best.sAx,
          sharedDist: Math.round(best.sDist),
          clashAx: best.cAx,
          clashDist: Math.round(best.cDist),
        };
      }
    } else if (base.length) {
      let pool = base.filter((x) => x.cosine >= 0.7 && x.sameDir >= 4);
      if (!pool.length) pool = base.filter((x) => x.cosine >= 0.45);
      if (!pool.length) pool = base.filter((x) => x.cosine >= 0.15);
      if (!pool.length) pool = base;
      const rivalScore = (x) => (x.maxGap || 0) + (x.avgDist || 0) * 0.4 + (x.popDiff || 0) * 0.2;
      rival = [...pool].sort((a, b) => rivalScore(b) - rivalScore(a))[0];
    }

    if (rival) {
      used.add(rival.id);
      out.push({ key: "rival", entity: rival, meta: rivalMeta });
    }

    return out;
  }

  function buildOppositeRowHTML(item) {
    if (!item || !item.entity) return "";
    const { key, entity, meta } = item;
    const axNames = getOppAxisNames();

    let roleLabel = "";
    let tooltipText = "";
    const cosTxt = typeof entity.cosine === "number" ? entity.cosine.toFixed(2) : "—";
    const gapAxName = entity.topGapAx ? axNames[entity.topGapAx] || "" : "";
    const maxGapTxt = String(Math.round(entity.maxGap || 0));

    if (key === "opposed") {
      roleLabel = tr("opp_role_opposed_party", "Parti le plus opposé");
      tooltipText = tr("opp_tip_opposed", "Direction idéologique la plus contraire sur les 7 axes (cosinus : {c})").replace("{c}", cosTxt);
    } else {
      roleLabel = tr("opp_role_rival_party", "Parti rival");
      if (meta && meta.mode === "axes" && meta.sharedAx && meta.clashAx) {
        tooltipText = tr("opp_tip_rival_axes", "Terrain commun sur {s} ({sd} pts), mais désaccord sur {c} ({cd} pts)")
          .replace("{s}", axNames[meta.sharedAx] || meta.sharedAx)
          .replace("{sd}", String(meta.sharedDist))
          .replace("{c}", axNames[meta.clashAx] || meta.clashAx)
          .replace("{cd}", String(meta.clashDist));
      } else {
        tooltipText = tr("opp_tip_rival", "Même espace idéologique (cosinus : {c}), mais fort écart sur {ax} ({g} pts)")
          .replace("{c}", cosTxt)
          .replace("{ax}", gapAxName || "un axe clé")
          .replace("{g}", maxGapTxt);
      }
    }

    let href = "";
    if (entity.id) {
      const p = new URLSearchParams(window.location.search);
      p.set("type", "party");
      p.set("id", entity.id);
      href = `detail.html?${p.toString()}${window.location.hash || ""}`;
    }

    const fallbackIcon = `<svg class="w-5 h-4 text-slate-500" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 16.5a9.5 9.5 0 0 1 19 0"/><path d="M6.2 16.5a5.8 5.8 0 0 1 11.6 0"/><path d="M9.9 16.5a2.1 2.1 0 0 1 4.2 0"/></svg>`;

    const avatarHTML = entity.image
      ? `<div class="w-9 h-9 glass-tile p-1 flex items-center justify-center flex-shrink-0" style="border-radius:11px;"><img src="${entity.image}" alt="${entity.name}" class="w-full h-full object-contain" /></div>`
      : `<div class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">${fallbackIcon}</div>`;

    const content = `
      ${avatarHTML}
      <div class="min-w-0 flex-1 text-left">
        <p class="text-[10px] font-medium text-slate-400 truncate">${roleLabel}</p>
        <p class="text-[13px] font-semibold text-slate-100 truncate">${entity.name}</p>
      </div>
      <i class="bi bi-chevron-right text-xs text-slate-500 flex-shrink-0 leading-none" aria-hidden="true"></i>
    `;

    const safeTitle = tooltipText.replace(/"/g, "&quot;");
    return href
      ? `<a href="${href}" title="${safeTitle}" class="glass-card px-3.5 py-2.5 flex items-center gap-3 min-w-0 card-hover" style="border-radius:17px;">${content}</a>`
      : `<div title="${safeTitle}" class="glass-card px-3.5 py-2.5 flex items-center gap-3 min-w-0" style="border-radius:17px;">${content}</div>`;
  }

  function buildOppQuizHTML() {
    const axNames = getOppAxisNames();
    const bars = [1, 2, 3]
      .map(
        (n) =>
          `<span class="h-0.5 flex-1 rounded-full transition-colors ${n <= _oppStep ? "bg-rose-400/80" : "bg-white/10"}"></span>`
      )
      .join("");

    const backBtn =
      _oppStep > 1
        ? `<button type="button" data-opp-back="1" class="w-6 h-6 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer flex-shrink-0" aria-label="${tr("opp_back", "Retour")}"><i class="bi bi-arrow-left text-[11px] leading-none" aria-hidden="true"></i></button>`
        : "";

    let prompt = "";
    let bodyHTML = "";

    if (_oppStep === 1) {
      prompt = tr("opp_q_shared_prompt", "Terrain commun avec votre rival ?");
      const chips = axesKeys
        .map(
          (k) =>
            `<button type="button" data-opp-shared="${k}" class="px-2.5 py-2 rounded-xl border border-white/10 bg-white/[0.045] hover:bg-white/[0.1] hover:border-rose-400/45 text-[11px] font-medium text-slate-200 hover:text-white transition-all cursor-pointer text-left truncate">${axNames[k] || k}</button>`
        )
        .join("");
      const autoChip = `<button type="button" data-opp-shared="auto" class="px-2.5 py-2 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.09] hover:border-white/25 text-[11px] font-medium text-slate-400 hover:text-slate-100 transition-all cursor-pointer flex items-center gap-1.5 text-left truncate"><i class="bi bi-sliders2 text-[10px] leading-none flex-shrink-0" aria-hidden="true"></i><span class="truncate">${tr("opp_opt_auto", "Automatique")}</span></button>`;
      bodyHTML = `<div class="grid grid-cols-2 gap-1.5">${chips}${autoChip}</div>`;
    } else if (_oppStep === 2) {
      prompt = tr("opp_q_clash_prompt", "Principal sujet de désaccord ?");
      const chips = axesKeys
        .filter((k) => k !== _oppDraft.sharedAx)
        .map(
          (k) =>
            `<button type="button" data-opp-clash="${k}" class="px-2.5 py-2 rounded-xl border border-white/10 bg-white/[0.045] hover:bg-white/[0.1] hover:border-rose-400/45 text-[11px] font-medium text-slate-200 hover:text-white transition-all cursor-pointer text-left truncate">${axNames[k] || k}</button>`
        )
        .join("");
      const autoChip = `<button type="button" data-opp-clash="auto" class="col-span-2 px-2.5 py-2 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.09] hover:border-white/25 text-[11px] font-medium text-slate-400 hover:text-slate-100 transition-all cursor-pointer flex items-center justify-center gap-1.5"><i class="bi bi-sliders2 text-[10px] leading-none" aria-hidden="true"></i><span>${tr("opp_opt_auto", "Automatique")}</span></button>`;
      bodyHTML = `<div class="grid grid-cols-2 gap-1.5">${chips}${autoChip}</div>`;
    } else {
      prompt = tr("opp_q_scope_prompt", "Quels partis inclure ?");
      bodyHTML = `
        <div class="space-y-1.5">
          <button type="button" data-opp-scope="active" class="w-full px-3 py-2.5 rounded-xl border border-white/10 bg-white/[0.05] hover:bg-white/[0.11] hover:border-rose-400/45 text-[11.5px] font-medium text-slate-100 transition-all cursor-pointer flex items-center gap-2.5 text-left">
            <i class="bi bi-lightning-charge text-xs text-slate-400 flex-shrink-0 leading-none" aria-hidden="true"></i>
            <span class="flex-1 truncate">${tr("opp_scope_active_full", "Partis actifs")}</span>
            <i class="bi bi-chevron-right text-[10px] text-slate-500 flex-shrink-0 leading-none" aria-hidden="true"></i>
          </button>
          <button type="button" data-opp-scope="all" class="w-full px-3 py-2.5 rounded-xl border border-white/10 bg-white/[0.035] hover:bg-white/[0.09] hover:border-white/25 text-[11.5px] font-medium text-slate-300 hover:text-white transition-all cursor-pointer flex items-center gap-2.5 text-left">
            <i class="bi bi-clock-history text-xs text-slate-400 flex-shrink-0 leading-none" aria-hidden="true"></i>
            <span class="flex-1 truncate">${tr("opp_scope_all_full", "Tous les partis")}</span>
            <i class="bi bi-chevron-right text-[10px] text-slate-500 flex-shrink-0 leading-none" aria-hidden="true"></i>
          </button>
        </div>`;
    }

    return `
      <div class="flex items-center gap-1">${bars}</div>
      <div class="flex items-center gap-2">
        ${backBtn}
        <p class="text-[12px] font-semibold text-slate-100 leading-snug">${prompt}</p>
      </div>
      ${bodyHTML}
    `;
  }

  function paintOppositesView() {
    const quizEl = document.getElementById("opposites-quiz");
    const summary = document.getElementById("opposites-summary");
    const indicator = document.getElementById("opp-step-indicator");

    const showQuiz = !_oppPrefs;
    const effectivePrefs = _oppPrefs || { sharedAx: "auto", clashAx: "auto", activeOnly: true };
    const items = pickOppositionRoles(_lastOppParties, _lastTopPartyId, effectivePrefs);
    window._tvOpponents = {
      ready: !!_oppPrefs,
      items: items.map((it) => ({
        key: it.key,
        id: it.entity ? it.entity.id : null,
        name: it.entity ? it.entity.name : "",
        image: it.entity ? it.entity.image : null,
      })),
    };

    if (quizEl) quizEl.classList.toggle("hidden", !showQuiz);
    if (summary) summary.classList.toggle("hidden", showQuiz);
    if (indicator) {
      indicator.classList.toggle("hidden", !showQuiz);
      indicator.textContent = `${_oppStep} / 3`;
    }

    if (showQuiz) {
      if (quizEl) quizEl.innerHTML = buildOppQuizHTML();
      return;
    }

    if (!summary) return;
    summary.innerHTML = items.map((it) => buildOppositeRowHTML(it)).join("");
  }

  function renderOpposites(partyScores, topPartyId) {
    _lastOppParties = Array.isArray(partyScores) ? partyScores : [];
    _lastTopPartyId = topPartyId || null;
    const card = document.getElementById("opposites-card");
    if (card) card.classList.toggle("hidden", !_lastOppParties.length);

    const quizEl = document.getElementById("opposites-quiz");
    if (quizEl && !quizEl.dataset.bound) {
      quizEl.dataset.bound = "1";
      quizEl.addEventListener("click", (e) => {
        const target = e.target && typeof e.target.closest === "function" ? e.target : null;
        if (!target) return;

        const backBtn = target.closest("[data-opp-back]");
        if (backBtn) {
          _oppStep = _oppStep === 3 && _oppSkippedStep2 ? 1 : Math.max(1, _oppStep - 1);
          paintOppositesView();
          return;
        }

        const sharedBtn = target.closest("[data-opp-shared]");
        if (sharedBtn) {
          const val = sharedBtn.getAttribute("data-opp-shared") || "auto";
          _oppDraft.sharedAx = val;
          if (val === "auto") {
            _oppDraft.clashAx = "auto";
            _oppSkippedStep2 = true;
            _oppStep = 3;
          } else {
            _oppSkippedStep2 = false;
            _oppStep = 2;
          }
          paintOppositesView();
          return;
        }

        const clashBtn = target.closest("[data-opp-clash]");
        if (clashBtn) {
          _oppDraft.clashAx = clashBtn.getAttribute("data-opp-clash") || "auto";
          _oppStep = 3;
          paintOppositesView();
          return;
        }

        const scopeBtn = target.closest("[data-opp-scope]");
        if (scopeBtn) {
          _oppDraft.activeOnly = scopeBtn.getAttribute("data-opp-scope") !== "all";
          _oppPrefs = {
            sharedAx: _oppDraft.sharedAx,
            clashAx: _oppDraft.clashAx,
            activeOnly: _oppDraft.activeOnly,
          };
          saveOppPrefs(_oppPrefs);
          paintOppositesView();
        }
      });
    }

    paintOppositesView();
  }

  const btnResetWeights = document.getElementById("reset-weights-button");
  if (btnResetWeights) {
    btnResetWeights.addEventListener("click", () => {
      axesKeys.forEach((ax) => {
        const inp = document.getElementById(`weight-${ax}`);
        if (inp) inp.value = "1.00";
        updateProgressiveBarUI(ax, 1.0);
      });
      calculateMatch();
    });
  }

  const btnRecalculate = document.getElementById("recalculate-button");
  if (btnRecalculate) {
    btnRecalculate.addEventListener("click", () => {
      calculateMatch();
      const profileTab = document.querySelector('[data-tab-btn="profile"]');
      if (profileTab) profileTab.click();
    });
  }
};

// ════════════════════════════════════════════════
// TABS & RANKING SUB-TOGGLE
// ════════════════════════════════════════════════
function initDashboardTabs() {
  const tabBtns = document.querySelectorAll("[data-tab-btn]");
  const panels = {
    profile: document.getElementById("tab-panel-profile"),
    compass: document.getElementById("tab-panel-compass"),
    ranking: document.getElementById("tab-panel-ranking"),
    refine: document.getElementById("tab-panel-refine"),
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab-btn");
      tabBtns.forEach((b) => {
        const isActive = b.getAttribute("data-tab-btn") === target;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      Object.keys(panels).forEach((k) => {
        if (panels[k]) panels[k].classList.toggle("hidden", k !== target);
      });
      if (target === "compass" && typeof window.renderCompass === "function") {
        setTimeout(window.renderCompass, 60);
      }
    });
  });

  const btnParties = document.getElementById("rank-toggle-parties");
  const btnPers = document.getElementById("rank-toggle-pers");
  const listParties = document.getElementById("ranking-content");
  const listPers = document.getElementById("ranking-perso-content");

  if (btnParties && btnPers && listParties && listPers) {
    btnParties.addEventListener("click", () => {
      btnParties.classList.add("active");
      btnPers.classList.remove("active");
      listParties.classList.remove("hidden");
      listPers.classList.add("hidden");
    });
    btnPers.addEventListener("click", () => {
      btnPers.classList.add("active");
      btnParties.classList.remove("active");
      listPers.classList.remove("hidden");
      listParties.classList.add("hidden");
    });
  }
}

// ════════════════════════════════════════════════
// MODAL DE PARTAGE DE LIEN
// ════════════════════════════════════════════════
function initShareModal() {
  const shareBtn = document.getElementById("share-btn");
  const shareModal = document.getElementById("share-modal");
  const shareClose = document.getElementById("share-modal-close");
  const shareInput = document.getElementById("share-name-input");
  const shareOutput = document.getElementById("share-link-output");
  const shareCopyBtn = document.getElementById("share-copy-btn");
  const shareToast = document.getElementById("share-toast");

  if (!shareBtn || !shareModal || !shareOutput) return;

  function generateShareUrl() {
    if (!_rawResultData) return "";
    const nameVal = shareInput ? shareInput.value.trim() : "";
    const payload = {
      name: nameVal,
      axes: _rawResultData.axes,
      icons: _rawResultData.icons,
      answers: _rawResultData.answers,
      duelChoices: _rawResultData.duelChoices || {},
      stages: _stages || null,
      questionVersions: _rawResultData.questionVersions || null,
    };
    const hash = encodeResultsShare(payload);
    const baseUrl = window.location.origin + window.location.pathname.replace(/\/$/, "");
    return baseUrl + "#s=" + hash;
  }

  function updateUrlOutput() {
    shareOutput.value = generateShareUrl();
  }

  shareBtn.addEventListener("click", () => {
    if (_rawResultData && _rawResultData.name && shareInput) {
      shareInput.value = _rawResultData.name;
    }
    updateUrlOutput();
    shareModal.classList.remove("hidden");
    if (shareToast) shareToast.classList.add("hidden");
  });

  if (shareClose) shareClose.addEventListener("click", () => shareModal.classList.add("hidden"));
  shareModal.addEventListener("click", (e) => {
    if (e.target === shareModal) shareModal.classList.add("hidden");
  });
  if (shareInput) shareInput.addEventListener("input", updateUrlOutput);

  if (shareCopyBtn) {
    shareCopyBtn.addEventListener("click", () => {
      const urlToCopy = shareOutput.value || generateShareUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(urlToCopy).then(showCopySuccess).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }

  function fallbackCopy() {
    shareOutput.select();
    shareOutput.setSelectionRange(0, 99999);
    try {
      document.execCommand("copy");
      showCopySuccess();
    } catch (e) {
      console.error("Échec de copie :", e);
    }
  }

  let _copyTimeout = null;
  let _toastTimeout = null;

  function showCopySuccess() {
    if (shareToast) {
      shareToast.classList.remove("hidden");
      if (_toastTimeout) clearTimeout(_toastTimeout);
      _toastTimeout = setTimeout(() => shareToast.classList.add("hidden"), 3000);
    }
    const copyTextSpan = document.getElementById("share-copy-text");
    if (copyTextSpan) {
      if (_copyTimeout) clearTimeout(_copyTimeout);
      copyTextSpan.textContent = tr("share_btn_copied", "Copié !");
      _copyTimeout = setTimeout(() => {
        copyTextSpan.textContent = tr("share_btn_copy", "Copier");
        _copyTimeout = null;
      }, 2000);
    }
  }
}

// ════════════════════════════════════════════════
// COMPARATEUR DE PROFILS (MOI VS AMI)
// ════════════════════════════════════════════════
function tvEscapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function tvBuildProfileVectors(rawData) {
  const axesKeys = typeof axes !== "undefined" ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];
  const vec = {};
  const bars = {};
  let totalN = 0;

  axesKeys.forEach((ax) => {
    const axData = (rawData && rawData.axes && rawData.axes[ax]) || { s: 0, n: 0, m: 0 };
    const s = parseFloat(axData.s || 0);
    const n = parseFloat(axData.n || 0);
    const m = parseFloat(axData.m || 0);
    let exactNeutral = 0;
    let exactLeft = 0;
    let exactRight = 0;
    if (m > 0) {
      exactNeutral = (n / m) * 100;
      const dm = m - n;
      if (dm > 0) {
        const dp = 100 - exactNeutral;
        exactLeft = ((s + dm) / (2 * dm)) * dp;
        exactRight = dp - exactLeft;
      }
    } else {
      exactNeutral = 100;
    }
    totalN += exactNeutral;
    vec[ax] = pctToVector(exactLeft, exactRight);
    bars[ax] = {
      left: Math.round(exactLeft),
      neutral: Math.round(exactNeutral),
      right: 100 - Math.round(exactLeft) - Math.round(exactNeutral),
    };
  });

  const ua = (rawData && rawData.answers) || {};
  const popRes =
    typeof getEffectivePopulism === "function" && typeof questions !== "undefined"
      ? getEffectivePopulism(ua, rawData && rawData.stages, questions)
      : { ready: typeof questions !== "undefined", score: typeof questions !== "undefined" ? calculatePopulismScore(ua, questions) : 0 };
  const popReady = Boolean(popRes.ready);
  const pop = popRes.score || 0;
  const rawIcons = Array.isArray(rawData && rawData.icons) ? rawData.icons : [];
  const icons = typeof window.normalizeSpecialIcons === "function" ? window.normalizeSpecialIcons(rawIcons) : [...new Set(rawIcons)];

  const weights = {};
  axesKeys.forEach((ax) => {
    weights[ax] = 1;
  });

  const avgN = totalN / axesKeys.length;

  const partyScores = [];
  if (typeof ideologies !== "undefined") {
    ideologies.forEach((party) => {
      let vet = false;
      const rv = typeof getEntityRangeVector === "function" ? getEntityRangeVector(party, popReady) : party.range_vector;
      const pm = {};
      axesKeys.forEach((ax) => {
        pm[ax] = (rv[ax][0] + rv[ax][1]) / 2;
      });
      ["demo", "reli", "econ"].forEach((ax) => {
        const u = vec[ax];
        const mn = Math.min(rv[ax][0], rv[ax][1]);
        const mx = Math.max(rv[ax][0], rv[ax][1]);
        const dist = u < mn ? mn - u : u > mx ? u - mx : 0;
        if (dist > 100) vet = true;
      });
      if (party.vetos) {
        for (const q in party.vetos) {
          const r = party.vetos[q];
          const triggered =
            typeof evaluateVetoRule === "function"
              ? evaluateVetoRule(ua, q, r)
              : ua[q] !== undefined && ((r.type === "greater" && ua[q] > r.val) || (r.type === "less" && ua[q] < r.val));
          if (triggered) vet = true;
        }
      }
      const sim = cosineSimilarity(vec, pm, weights);
      const base = (sim + 1) * 50;
      let pen = 0;
      axesKeys.forEach((ax) => {
        const u = vec[ax];
        const mn = Math.min(rv[ax][0], rv[ax][1]);
        const mx = Math.max(rv[ax][0], rv[ax][1]);
        const zoneDist = u < mn ? mn - u : u > mx ? u - mx : 0;
        pen += zoneDist * 0.2;
      });
      const popPenalty = popReady ? Math.round(Math.abs(pop - party.populism) * 0.12) : 0;
      const rawScore = Math.max(0, Math.min(100, Math.round(base - pen) - popPenalty));
      partyScores.push({
        id: party.id,
        name: party.name,
        image: party.image,
        score: vet ? 0 : rawScore,
        rawScore,
        veto: vet,
      });
    });
    partyScores.sort((a, b) => b.score - a.score);
  }

  const persScores = [];
  if (typeof personalities !== "undefined") {
    personalities.forEach((p) => {
      let vet = false;
      const pm = typeof getEntityVector === "function" ? getEntityVector(p, popReady) : p.vector;
      ["demo", "reli", "econ"].forEach((ax) => {
        if (Math.abs(vec[ax] - pm[ax]) > 100) vet = true;
      });
      if (p.vetos) {
        for (const q in p.vetos) {
          const r = p.vetos[q];
          const triggered =
            typeof evaluateVetoRule === "function"
              ? evaluateVetoRule(ua, q, r)
              : ua[q] !== undefined && ((r.type === "greater" && ua[q] > r.val) || (r.type === "less" && ua[q] < r.val));
          if (triggered) vet = true;
        }
      }
      const sim = cosineSimilarity(vec, pm, weights);
      const base = (sim + 1) * 50;
      let pen = 0;
      axesKeys.forEach((ax) => {
        pen += Math.abs(vec[ax] - pm[ax]) * 0.12;
      });
      let bonus = 0;
      if (p.boosts) {
        for (const q in p.boosts) {
          const b = p.boosts[q];
          const hit =
            typeof evaluateBoostRule === "function"
              ? evaluateBoostRule(ua, q, b)
              : ua[q] !== undefined && ((b.type === "greater" && ua[q] > b.val) || (b.type === "less" && ua[q] < b.val));
          if (hit) bonus += b.bonus;
        }
      }
      const popPenalty = popReady ? Math.round(Math.abs(pop - p.populism) * 0.12) : 0;
      const rawScore = Math.max(0, Math.min(100, Math.round(base - pen) - popPenalty + bonus));
      persScores.push({
        id: p.id,
        name: p.name,
        image: p.image,
        score: vet ? 0 : rawScore,
        rawScore,
        veto: vet,
      });
    });
    persScores.sort((a, b) => b.score - a.score);
  }

  const indep = avgN > 60 || !partyScores[0] || partyScores[0].score < 50;
  const topParty = indep
    ? { id: null, name: tr("results_independent", "Indépendant / Sans Affiliation"), score: 0, image: null, indep: true }
    : partyScores[0];

  const noPers = indep || !persScores[0] || persScores[0].score < 45;
  const topPers = noPers
    ? { id: null, name: tr("results_no_personality", "Aucune figure proche"), score: 0, image: null, none: true }
    : persScores[0];

  return {
    name: rawData && rawData.name ? String(rawData.name).trim() : "",
    vec,
    bars,
    pop,
    popReady,
    icons,
    partyScores,
    topParty,
    topPers,
  };
}

function tvLoadSavedLocalProfile() {
  try {
    const saved = localStorage.getItem("tv_latest_results");
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    if (parsed && parsed.axes) {
      if (typeof normalizeStoredProfile === "function") {
        return normalizeStoredProfile(parsed);
      }
      const answers = parsed.answers || {};
      const duelChoices = parsed.duelChoices || {};
      let axesData = parsed.axes;
      if (Object.keys(answers).length > 0 && typeof computeProfileFromAnswers === "function" && typeof questions !== "undefined") {
        const recomp = computeProfileFromAnswers(answers, duelChoices);
        if (recomp && recomp.axes) axesData = recomp.axes;
      }
      return {
        name: parsed.name || "",
        axes: axesData,
        icons: Array.isArray(parsed.icons) ? parsed.icons : [],
        answers,
        duelChoices,
        stages: parsed.stages || null,
        isShared: false,
      };
    }
  } catch (e) {
    // ignore
  }
  return null;
}

function initCompareModal() {
  const modal = document.getElementById("compare-modal");
  const openBtn = document.getElementById("compare-btn");
  const sharedOpenBtn = document.getElementById("shared-compare-btn");
  const closeBtn = document.getElementById("compare-modal-close");
  const cancelBtn = document.getElementById("compare-cancel-btn");
  const changeBtn = document.getElementById("compare-change-btn");
  const submitBtn = document.getElementById("compare-submit-btn");
  const inputView = document.getElementById("compare-input-view");
  const resultsView = document.getElementById("compare-results-view");
  const inputAWrap = document.getElementById("compare-input-a-wrap");
  const inputA = document.getElementById("compare-input-a");
  const inputB = document.getElementById("compare-input-b");
  const inputBLabel = document.getElementById("compare-input-b-label");
  const errEl = document.getElementById("compare-input-error");
  const selX = document.getElementById("select-compare-x");
  const selY = document.getElementById("select-compare-y");

  if (!modal || !inputView || !resultsView) return;

  let _profileA = null;
  let _profileB = null;
  let _dualInputMode = false;

  const extractPayload = (raw) => {
    if (typeof window.tvExtractSharePayload === "function") {
      return window.tvExtractSharePayload(raw);
    }
    const s = String(raw || "").trim();
    if (s.includes("#s=")) return s.split("#s=")[1].trim();
    if (s.startsWith("s=")) return s.substring(2).trim();
    return s;
  };

  function parseShareInput(raw) {
    const payload = extractPayload(raw);
    if (!payload || payload.length < 6) return { error: "invalid" };
    const decoded = decodeResultsShare(payload);
    if (decoded && decoded.outdated) return { error: "outdated" };
    if (!decoded || !decoded.axes) return { error: "invalid" };
    return { data: decoded };
  }

  function renderCompareCompass() {
    if (!_profileA || !_profileB || typeof window.drawCompassOnCanvas !== "function") return;
    const canvas = document.getElementById("compare-compass-canvas");
    if (!canvas) return;
    const mobile = window.innerWidth < 640;
    const dpr = Math.max(window.devicePixelRatio || 1, 2);
    const wrap = document.getElementById("compare-compass-wrapper");
    const available = Math.max(260, wrap ? wrap.clientWidth : 520);
    const size = Math.min(available, mobile ? 350 : 500);
    const labelA = _profileA.name || tr("compare_you_label", "Vous");
    const labelB = _profileB.name || tr("compare_friend_label", "Ami");
    window.drawCompassOnCanvas(canvas, size, size, dpr, {
      compare: true,
      vecA: _profileA.vec,
      vecB: _profileB.vec,
      popReady: Boolean(_profileA.popReady && _profileB.popReady),
      labelA,
      labelB,
      selX: selX ? selX.value : "reli",
      selY: selY ? selY.value : "demo",
      tooltipWrapperId: "compare-compass-wrapper",
      tooltipId: "compare-compass-tooltip",
    });
  }

  function buildMiniBadgeChip(iconId) {
    const specName = tr("spec_" + iconId, (typeof specialLabels !== "undefined" && specialLabels[iconId]) || iconId);
    const mono =
      typeof window.getTvIconMonogram === "function"
        ? window.getTvIconMonogram(iconId)
        : { text: String(iconId || "?").slice(0, 2).toUpperCase(), tint: "rgba(148,163,184,0.24)" };
    return `
      <span class="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-[11px] font-medium text-slate-100">
        <span class="relative w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden" style="background:radial-gradient(circle at 30% 25%,rgba(255,255,255,0.22),${mono.tint} 65%,#0f172a 100%);box-shadow:0 0 0 1px rgba(255,255,255,0.18);">
          <span class="text-[8px] font-bold text-slate-100 leading-none">${tvEscapeHtml(mono.text)}</span>
          <img src="icons/${encodeURIComponent(iconId)}.png" alt="${tvEscapeHtml(specName)}" class="absolute inset-0 w-full h-full object-cover" onload="if(this.previousElementSibling)this.previousElementSibling.style.display='none';" onerror="this.remove();" />
        </span>
        <span class="leading-tight">${tvEscapeHtml(specName)}</span>
      </span>`;
  }

  function renderComparison(rawA, rawB) {
    const axesKeys = typeof axes !== "undefined" ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];
    _profileA = tvBuildProfileVectors(rawA);
    _profileB = tvBuildProfileVectors(rawB);

    const nameA = _profileA.name || tr("compare_you_label", "Vous");
    const nameB = _profileB.name || tr("compare_friend_label", "Ami");
    const safeNameA = tvEscapeHtml(nameA);
    const safeNameB = tvEscapeHtml(nameB);

    // Compute overall compatibility across the 7 axes (distance-based + cosine)
    let sumDist = 0;
    const axisDiffs = axesKeys.map((ax) => {
      const aVal = _profileA.vec[ax] || 0;
      const bVal = _profileB.vec[ax] || 0;
      const dist = Math.abs(aVal - bVal);
      sumDist += dist;
      return {
        ax,
        aVal,
        bVal,
        dist,
        pctGap: Math.round(dist / 2),
      };
    });
    const avgDist = sumDist / axesKeys.length;
    const proxScore = 100 - (avgDist / 200) * 100;
    const cos = cosineSimilarity(_profileA.vec, _profileB.vec);
    const compat = Math.max(0, Math.min(100, Math.round(proxScore * 0.72 + ((cos + 1) * 50) * 0.28)));
    const compatColor = compat >= 75 ? "#34d399" : compat >= 50 ? "#fbbf24" : "#fb7185";

    const sameParty =
      Boolean(_profileA.topParty.id) && _profileA.topParty.id === _profileB.topParty.id;

    const buildPartyMini = (party, colorClass, label) => {
      const logo = party.image
        ? `<div class="w-11 h-11 glass-tile p-1.5 flex items-center justify-center flex-shrink-0" style="border-radius:12px;"><img src="${party.image}" alt="${tvEscapeHtml(party.name)}" class="w-full h-full object-contain" /></div>`
        : `<div class="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-slate-400 flex-shrink-0"><i class="bi bi-diagram-3 text-base"></i></div>`;
      return `
        <div class="glass-sub p-3.5 flex items-center gap-3 min-w-0">
          ${logo}
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full flex-shrink-0 ${colorClass}"></span>
              <span class="text-xs font-semibold text-slate-200 truncate">${label}</span>
            </div>
            <p class="text-sm font-bold text-slate-50 truncate mt-0.5">${tvEscapeHtml(party.name)}</p>
            ${party.indep ? "" : `<p class="text-[11px] text-slate-400 tabular-nums">${party.score}%</p>`}
          </div>
        </div>`;
    };

    const heroEl = document.getElementById("compare-hero-summary");
    if (heroEl) {
      heroEl.innerHTML = `
        <div class="glass-card glass-card-ruby p-4 sm:p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="text-3xl sm:text-4xl font-bold tabular-nums leading-none" style="color:${compatColor};">${compat}%</div>
              <div>
                <p class="text-sm font-semibold text-slate-50">${tr("compare_compatibility", "Compatibilité politique")}</p>
                <p class="text-xs text-slate-300/80">${
                  sameParty
                    ? tr("compare_same_party", "Même parti le plus proche")
                    : tr("compare_diff_party", "Partis différents")
                }</p>
              </div>
            </div>
            <div class="flex items-center gap-3 text-[11px] text-slate-300 tabular-nums">
              <span class="inline-flex items-center gap-1.5">
                <i class="bi bi-megaphone-fill text-rose-400" aria-hidden="true"></i>
                ${safeNameA}: <strong>${_profileA.popReady ? _profileA.pop + "%" : "—"}</strong>
              </span>
              <span class="text-slate-600">·</span>
              <span class="inline-flex items-center gap-1.5">
                <i class="bi bi-megaphone-fill text-sky-400" aria-hidden="true"></i>
                ${safeNameB}: <strong>${_profileB.popReady ? _profileB.pop + "%" : "—"}</strong>
              </span>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${buildPartyMini(_profileA.topParty, "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]", safeNameA)}
            ${buildPartyMini(_profileB.topParty, "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]", safeNameB)}
          </div>
        </div>`;
    }

    // Legend for compass
    const legendEl = document.getElementById("compare-compass-legend");
    if (legendEl) {
      legendEl.innerHTML = `
        <span class="inline-flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-rose-500 ring-2 ring-rose-300/60 shadow-[0_0_10px_rgba(225,29,72,0.8)]"></span>
          <span>${safeNameA}</span>
        </span>
        <span class="inline-flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-sky-500 ring-2 ring-sky-200/70 shadow-[0_0_10px_rgba(56,189,248,0.8)]"></span>
          <span>${safeNameB}</span>
        </span>
        <span class="inline-flex items-center gap-2">
          <span class="w-3.5 h-3.5 rounded glass-tile glass-tile-sm inline-block opacity-70" style="border-radius:4px;"></span>
          <span>${tr("legend_party", "Parti")}</span>
        </span>`;
    }

    // Highlights: Biggest agreement & biggest clash
    const sortedByDist = [...axisDiffs].sort((a, b) => a.dist - b.dist);
    const closestAx = sortedByDist[0];
    const farthestAx = sortedByDist[sortedByDist.length - 1];
    const hlEl = document.getElementById("compare-highlights");
    if (hlEl && closestAx && farthestAx) {
      hlEl.innerHTML = `
        <div class="rounded-2xl p-3 bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[10.5px] font-medium text-emerald-300">${tr("compare_biggest_agree", "Plus grand accord")}</p>
            <p class="text-sm font-semibold text-slate-50 truncate">${tr("ax_" + closestAx.ax, axesConfig[closestAx.ax].name)}</p>
          </div>
          <span class="text-xs font-bold text-emerald-200 tabular-nums whitespace-nowrap">${tr("compare_gap", "Écart")} ${closestAx.pctGap}%</span>
        </div>
        <div class="rounded-2xl p-3 bg-rose-500/10 border border-rose-400/25 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[10.5px] font-medium text-rose-300">${tr("compare_biggest_clash", "Plus grand désaccord")}</p>
            <p class="text-sm font-semibold text-slate-50 truncate">${tr("ax_" + farthestAx.ax, axesConfig[farthestAx.ax].name)}</p>
          </div>
          <span class="text-xs font-bold text-rose-200 tabular-nums whitespace-nowrap">${tr("compare_gap", "Écart")} ${farthestAx.pctGap}%</span>
        </div>`;
    }

    // 7 Axes diverging duel bars
    const axesListEl = document.getElementById("compare-axes-list");
    if (axesListEl) {
      axesListEl.innerHTML = axisDiffs
        .map((d) => {
          const cfg = axesConfig[d.ax];
          const trName = tr("ax_" + d.ax, cfg.name);
          const trLeft = tr("ax_" + d.ax + "_left", cfg.leftLabel);
          const trRight = tr("ax_" + d.ax + "_right", cfg.rightLabel);
          const cL = window.tvAxisColor ? window.tvAxisColor(cfg.leftColor) : cfg.leftColor;
          const cR = window.tvAxisColor ? window.tvAxisColor(cfg.rightColor) : cfg.rightColor;
          const posA = Math.max(2, Math.min(98, 50 + d.aVal / 2));
          const posB = Math.max(2, Math.min(98, 50 + d.bVal / 2));
          const spanLeft = Math.min(posA, posB);
          const spanWidth = Math.max(0, Math.abs(posA - posB));
          return `
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-semibold text-slate-100">${trName}</span>
                <span class="text-[11px] font-medium text-slate-400 tabular-nums">${tr("compare_gap", "Écart")} ${d.pctGap}%</span>
              </div>
              <div class="relative h-5 flex items-center">
                <div class="w-full h-2.5 rounded-full overflow-hidden" style="background:linear-gradient(90deg, ${cL}55 0%, rgba(148,163,184,0.2) 50%, ${cR}55 100%);border:1px solid rgba(255,255,255,0.1);"></div>
                <div class="absolute top-1/2 -translate-y-1/2 h-1 rounded-full" style="left:${spanLeft}%;width:${spanWidth}%;background:linear-gradient(90deg,#f43f5e,#38bdf8);opacity:0.9;"></div>
                <div class="absolute top-1/2 -translate-y-1/2 w-[1px] h-4 bg-white/30" style="left:50%;"></div>
                <div title="${safeNameA}" class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-rose-500 border-2 border-white shadow-[0_0_10px_rgba(244,63,94,0.9)]" style="left:${posA}%;z-index:2;"></div>
                <div title="${safeNameB}" class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-sky-400 border-2 border-white shadow-[0_0_10px_rgba(56,189,248,0.9)]" style="left:${posB}%;z-index:3;"></div>
              </div>
              <div class="flex items-center justify-between text-[11px] font-medium">
                <span style="color:${cL};">${trLeft}</span>
                <span style="color:${cR};">${trRight}</span>
              </div>
            </div>`;
        })
        .join("");
    }

    // Party alignment comparison (top parties for A & B + biggest party gaps)
    const partiesListEl = document.getElementById("compare-parties-list");
    if (partiesListEl && _profileA.partyScores.length > 0) {
      const bMap = new Map(_profileB.partyScores.map((p) => [p.id, p]));
      const combined = _profileA.partyScores.map((pA) => {
        const pB = bMap.get(pA.id) || { score: 0, veto: false };
        return {
          id: pA.id,
          name: pA.name,
          image: pA.image,
          scoreA: pA.score,
          scoreB: pB.score,
          vetoA: pA.veto,
          vetoB: pB.veto,
          diff: Math.abs(pA.score - pB.score),
        };
      });

      const pickedIds = new Set();
      const picks = [];
      const addPick = (id) => {
        if (!id || pickedIds.has(id)) return;
        const found = combined.find((c) => c.id === id);
        if (found) {
          pickedIds.add(id);
          picks.push(found);
        }
      };
      if (_profileA.partyScores[0]) addPick(_profileA.partyScores[0].id);
      if (_profileB.partyScores[0]) addPick(_profileB.partyScores[0].id);
      [...combined].sort((a, b) => b.diff - a.diff).forEach((c) => {
        if (picks.length < 6) addPick(c.id);
      });

      partiesListEl.innerHTML = picks
        .map((p) => {
          const logo = p.image
            ? `<div class="w-9 h-9 glass-tile p-1 flex items-center justify-center flex-shrink-0" style="border-radius:10px;"><img src="${p.image}" alt="${tvEscapeHtml(p.name)}" class="w-full h-full object-contain" /></div>`
            : `<div class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-xs text-slate-300 flex-shrink-0">?</div>`;
          return `
            <div class="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3 flex items-center gap-3">
              ${logo}
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs sm:text-sm font-semibold text-slate-100 truncate">${tvEscapeHtml(p.name)}</span>
                  <span class="text-[11px] font-medium text-slate-400 tabular-nums whitespace-nowrap">${tr("compare_gap", "Écart")} ${p.diff} pts</span>
                </div>
                <div class="space-y-1">
                  <div class="flex items-center gap-2 text-[10.5px] tabular-nums">
                    <span class="w-16 truncate text-rose-300 font-medium">${safeNameA}</span>
                    <div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-rose-500" style="width:${p.scoreA}%;"></div></div>
                    <span class="w-9 text-right text-slate-200 font-semibold">${p.vetoA ? "—" : p.scoreA + "%"}</span>
                  </div>
                  <div class="flex items-center gap-2 text-[10.5px] tabular-nums">
                    <span class="w-16 truncate text-sky-300 font-medium">${safeNameB}</span>
                    <div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-sky-400" style="width:${p.scoreB}%;"></div></div>
                    <span class="w-9 text-right text-slate-200 font-semibold">${p.vetoB ? "—" : p.scoreB + "%"}</span>
                  </div>
                </div>
              </div>
            </div>`;
        })
        .join("");
    }

    // Special Badges & Duels
    const badgesSection = document.getElementById("compare-badges-section");
    const badgesBody = document.getElementById("compare-badges-body");
    if (badgesSection && badgesBody) {
      const setA = new Set(_profileA.icons);
      const setB = new Set(_profileB.icons);
      const common = _profileA.icons.filter((id) => setB.has(id));
      const onlyA = _profileA.icons.filter((id) => !setB.has(id));
      const onlyB = _profileB.icons.filter((id) => !setA.has(id));

      if (common.length === 0 && onlyA.length === 0 && onlyB.length === 0) {
        badgesSection.classList.add("hidden");
      } else {
        badgesSection.classList.remove("hidden");
        badgesBody.innerHTML = `
          <div>
            <p class="text-[11px] font-medium text-emerald-300 mb-2">${tr("compare_badges_common", "En commun")} (${common.length})</p>
            ${
              common.length
                ? `<div class="flex flex-wrap gap-2">${common.map(buildMiniBadgeChip).join("")}</div>`
                : `<p class="text-xs text-slate-400">${tr("compare_badges_none", "Aucun badge en commun.")}</p>`
            }
          </div>
          ${
            onlyA.length
              ? `<div>
                  <p class="text-[11px] font-medium text-rose-300 mb-2">${tr("compare_badges_only", "Uniquement {name}").replace("{name}", safeNameA)} (${onlyA.length})</p>
                  <div class="flex flex-wrap gap-2">${onlyA.map(buildMiniBadgeChip).join("")}</div>
                </div>`
              : ""
          }
          ${
            onlyB.length
              ? `<div>
                  <p class="text-[11px] font-medium text-sky-300 mb-2">${tr("compare_badges_only", "Uniquement {name}").replace("{name}", safeNameB)} (${onlyB.length})</p>
                  <div class="flex flex-wrap gap-2">${onlyB.map(buildMiniBadgeChip).join("")}</div>
                </div>`
              : ""
          }`;
      }
    }

    inputView.classList.add("hidden");
    resultsView.classList.remove("hidden");
    if (changeBtn) changeBtn.classList.remove("hidden");
    setTimeout(renderCompareCompass, 60);
  }

  function showInputView() {
    const savedMine = tvLoadSavedLocalProfile();
    _dualInputMode = Boolean(_rawResultData && _rawResultData.isShared && !savedMine);
    if (inputAWrap) inputAWrap.classList.toggle("hidden", !_dualInputMode);
    if (inputBLabel) {
      inputBLabel.textContent = _dualInputMode
        ? tr("compare_input_label_b", "Lien ou code du profil B")
        : tr("compare_input_label", "Lien ou code de votre ami");
    }
    if (errEl) errEl.classList.add("hidden");
    inputView.classList.remove("hidden");
    resultsView.classList.add("hidden");
    if (changeBtn) changeBtn.classList.add("hidden");
    if (inputB) setTimeout(() => inputB.focus(), 60);
  }

  function openCompare() {
    const savedMine = tvLoadSavedLocalProfile();
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    if (_profileA && _profileB) {
      inputView.classList.add("hidden");
      resultsView.classList.remove("hidden");
      if (changeBtn) changeBtn.classList.remove("hidden");
      setTimeout(renderCompareCompass, 60);
      return;
    }

    if (_rawResultData && _rawResultData.isShared && savedMine) {
      _lastRawA = savedMine;
      _lastRawB = _rawResultData;
      renderComparison(savedMine, _rawResultData);
      return;
    }

    showInputView();
  }

  function closeCompare() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  let _lastRawA = null;
  let _lastRawB = null;

  function handleSubmit() {
    if (!errEl) return;
    const savedMine = tvLoadSavedLocalProfile();
    let rawA = null;
    if (_dualInputMode) {
      const parsedA = parseShareInput(inputA ? inputA.value : "");
      if (parsedA.error) {
        errEl.textContent =
          parsedA.error === "outdated"
            ? tr("compare_error_outdated", "Ce lien de partage n'est plus à jour. Demandez un nouveau lien généré après le test.")
            : tr("compare_error_invalid", "Lien ou code invalide. Vérifiez qu'il contient #s=… ou v3~…");
        errEl.classList.remove("hidden");
        return;
      }
      rawA = parsedA.data;
    } else {
      rawA = _rawResultData && _rawResultData.isShared && savedMine ? savedMine : _rawResultData;
    }

    const parsedB = parseShareInput(inputB ? inputB.value : "");
    if (parsedB.error) {
      errEl.textContent =
        parsedB.error === "outdated"
          ? tr("compare_error_outdated", "Ce lien de partage n'est plus à jour. Demandez un nouveau lien généré après le test.")
          : tr("compare_error_invalid", "Lien ou code invalide. Vérifiez qu'il contient #s=… ou v3~…");
      errEl.classList.remove("hidden");
      return;
    }

    errEl.classList.add("hidden");
    _lastRawA = rawA;
    _lastRawB = parsedB.data;
    renderComparison(rawA, parsedB.data);
  }

  if (openBtn) openBtn.addEventListener("click", openCompare);
  if (sharedOpenBtn) sharedOpenBtn.addEventListener("click", openCompare);
  if (closeBtn) closeBtn.addEventListener("click", closeCompare);
  if (cancelBtn) cancelBtn.addEventListener("click", closeCompare);
  if (changeBtn) changeBtn.addEventListener("click", showInputView);
  if (submitBtn) submitBtn.addEventListener("click", handleSubmit);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCompare();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeCompare();
  });
  if (inputB) {
    inputB.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
    });
  }

  const onAxisChange = () => {
    const wrap = document.getElementById("compare-compass-wrapper");
    if (wrap) wrap.style.opacity = "0.35";
    setTimeout(() => {
      renderCompareCompass();
      if (wrap) wrap.style.opacity = "1";
    }, 100);
  };
  if (selX) selX.addEventListener("change", onAxisChange);
  if (selY) selY.addEventListener("change", onAxisChange);

  window.__tvRerenderCompare = function () {
    if (!modal.classList.contains("hidden") && !resultsView.classList.contains("hidden") && _lastRawA && _lastRawB) {
      renderComparison(_lastRawA, _lastRawB);
    }
  };

  window.addEventListener("resize", () => {
    if (!modal.classList.contains("hidden") && !resultsView.classList.contains("hidden")) {
      renderCompareCompass();
    }
  });
}

// ════════════════════════════════════════════════
// ÉTAT VIDE / LIEN OBSOLÈTE
// ════════════════════════════════════════════════
function renderOutdatedShareState() {
  const container = document.getElementById("results-container");
  if (!container) return;

  const trTitle = tr("share_outdated_title", "Lien de partage obsolète");
  const trBody = tr(
    "share_outdated_body",
    "Ce lien utilise un ancien format qui n'est plus à jour. Vous pouvez refaire le test pour obtenir un nouveau lien de partage.",
  );
  const trCta = tr("results_no_data_cta", "Commencer le test");
  let hasSavedProfile = false;
  try {
    hasSavedProfile = Boolean(localStorage.getItem("tv_latest_results"));
  } catch (e) {
    hasSavedProfile = false;
  }

  container.innerHTML = `
    <div class="glass-card glass-card-ruby p-8 sm:p-12 text-center max-w-lg mx-auto mt-6">
      <div class="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-400/35 text-amber-300 flex items-center justify-center mx-auto mb-5">
        <i class="bi bi-clock-history text-3xl leading-none" aria-hidden="true"></i>
      </div>
      <h2 class="text-2xl font-bold text-slate-50 mb-2.5" data-tv="share_outdated_title">${trTitle}</h2>
      <p class="text-sm text-slate-300 mb-7 leading-relaxed" data-tv="share_outdated_body">${trBody}</p>
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <a href="instructions.html" class="btn-crimson px-7 py-3 text-sm" data-tv="results_no_data_cta">${trCta}</a>
        ${hasSavedProfile ? `<a href="results.html" class="btn-glass px-6 py-3 text-sm" data-tv="share_return_mine">${tr("share_return_mine", "Mon profil")}</a>` : ""}
      </div>
    </div>`;
}

function renderEmptyState() {
  const container = document.getElementById("results-container");
  if (!container) return;

  const trTitle = tr("results_no_data_title", "Aucun résultat trouvé");
  const trBody = tr(
    "results_no_data_body",
    "Vous n'avez pas encore passé le test. Répondez au questionnaire pour découvrir votre positionnement.",
  );
  const trCta = tr("results_no_data_cta", "Commencer le test");

  container.innerHTML = `
    <div class="glass-card glass-card-ruby p-8 sm:p-12 text-center max-w-lg mx-auto mt-6">
      <div class="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-400/35 text-rose-300 flex items-center justify-center mx-auto mb-5">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-slate-50 mb-2.5" data-tv="results_no_data_title">${trTitle}</h2>
      <p class="text-sm text-slate-300 mb-7 leading-relaxed" data-tv="results_no_data_body">${trBody}</p>
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <a href="instructions.html" class="btn-crimson px-7 py-3 text-sm" data-tv="results_no_data_cta">${trCta}</a>
        <button type="button" onclick="window.TVOpenLinkModal && window.TVOpenLinkModal.open()" class="btn-glass px-6 py-3 text-sm" data-tv="home_cta_link">${tr("home_cta_link", "Ouvrir un lien")}</button>
      </div>
    </div>`;
}
