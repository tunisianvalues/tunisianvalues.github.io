(function () {
  const axesKeys = typeof axes !== "undefined" ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];

  function tr(key, fallback) {
    if (window.TV) {
      const val = window.TV.tr(key);
      if (val && val !== key) return val;
    }
    return fallback !== undefined ? fallback : key;
  }

  function loadResultsData() {
    const hashStr = window.location.hash ? window.location.hash.substring(1) : "";
    let sharePayload = null;
    if (hashStr) {
      if (hashStr.startsWith("s=")) sharePayload = hashStr.substring(2);
      else if (hashStr.startsWith("share=")) sharePayload = hashStr.substring(6);
      else if (hashStr.includes("~") || hashStr.startsWith("eyJ") || hashStr.length >= 10) {
        sharePayload = hashStr;
      }
    }

    if (!sharePayload && typeof getParam === "function") {
      sharePayload = getParam("share") || getParam("s");
    }

    if (sharePayload && typeof decodeResultsShare === "function") {
      const decoded = decodeResultsShare(sharePayload);
      if (decoded) return decoded;
    }

    if (typeof getParam === "function" && getParam("s_pana") !== null) {
      return { outdated: true };
    }

    const maybeRecompute = (parsed) => {
      if (typeof normalizeStoredProfile === "function") {
        return normalizeStoredProfile(parsed);
      }
      const answers = parsed.answers || {};
      const duelChoices =
        parsed.duelChoices && typeof parsed.duelChoices === "object"
          ? parsed.duelChoices
          : typeof inferDuelChoicesFromIcons === "function"
            ? inferDuelChoicesFromIcons(parsed.icons)
            : {};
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
      };
    };

    try {
      const sessionSaved = sessionStorage.getItem("tv_current_results");
      if (sessionSaved) {
        const parsed = JSON.parse(sessionSaved);
        if (parsed && parsed.axes) return maybeRecompute(parsed);
      }
    } catch (e) {
      console.error("Erreur lecture sessionStorage:", e);
    }

    try {
      const saved = localStorage.getItem("tv_latest_results");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.axes) return maybeRecompute(parsed);
      }
    } catch (e) {
      console.error("Erreur lecture localStorage:", e);
    }

    return null;
  }

  function computeUserProfile(rawData) {
    const uv = {};
    axesKeys.forEach((ax) => {
      const axData = rawData.axes[ax] || { s: 0, n: 0, m: 0 };
      const s = parseFloat(axData.s || 0);
      const n = parseFloat(axData.n || 0);
      const m = parseFloat(axData.m || 0);
      let exactNeutral = 0,
        exactLeft = 0,
        exactRight = 0;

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
      uv[ax] = pctToVector(exactLeft, exactRight);
    });

    const ua = rawData.answers || {};
    const popRes =
      typeof getEffectivePopulism === "function" && typeof questions !== "undefined"
        ? getEffectivePopulism(ua, rawData.stages, questions)
        : { ready: typeof questions !== "undefined", score: typeof questions !== "undefined" ? calculatePopulismScore(ua, questions) : 0 };
    return { uv, ua, pop: popRes.score || 0, popReady: Boolean(popRes.ready) };
  }

  function getAnswerLabel(val) {
    if (val >= 0.9) return tr("ans_agree_strong", "Tout à fait d'accord");
    if (val >= 0.4) return tr("ans_agree", "Plutôt d'accord");
    if (val <= -0.9) return tr("ans_disagree_strong", "Pas du tout d'accord");
    if (val <= -0.4) return tr("ans_disagree", "Plutôt pas d'accord");
    return tr("ans_neutral", "Neutre / Partagé");
  }

  function getQuestionText(qId) {
    if (typeof questions === "undefined") return qId;
    const q = questions.find((item) => item.id === qId);
    if (!q) return qId;
    const lang = window.TV ? window.TV.getLang() : "fr";
    if (lang === "en") {
      return (window.TV && window.TV.getQuestion(qId)) || q._question_en || q.question;
    }
    return q.question;
  }

  function getSessionWeights() {
    const weights = {};
    axesKeys.forEach((ax) => (weights[ax] = 1));
    try {
      const raw = sessionStorage.getItem("tv_axis_weights");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          axesKeys.forEach((ax) => {
            const val = parseFloat(parsed[ax]);
            if (Number.isFinite(val)) weights[ax] = val;
          });
        }
      }
    } catch (e) {
      // ignore sessionStorage errors
    }
    return weights;
  }

  function evaluateEntity(entity, isPersonality, user) {
    const { uv, ua, pop, popReady } = user;
    const weights = getSessionWeights();

    const rv =
      !isPersonality && typeof getEntityRangeVector === "function"
        ? getEntityRangeVector(entity, popReady)
        : entity.range_vector;
    const persVec =
      isPersonality && typeof getEntityVector === "function"
        ? getEntityVector(entity, popReady)
        : entity.vector;

    const pm = isPersonality
      ? persVec
      : axesKeys.reduce((acc, ax) => {
          acc[ax] = (rv[ax][0] + rv[ax][1]) / 2;
          return acc;
        }, {});

    let incompatible = false;
    const disagreements = [];
    const agreements = [];

    ["demo", "reli", "econ"].forEach((ax) => {
      const u = uv[ax];
      if (isPersonality) {
        if (Math.abs(u - pm[ax]) > 100) incompatible = true;
      } else {
        const mn = Math.min(rv[ax][0], rv[ax][1]);
        const mx = Math.max(rv[ax][0], rv[ax][1]);
        const dist = u < mn ? mn - u : u > mx ? u - mx : 0;
        if (dist > 100) incompatible = true;
      }
    });

    if (entity.vetos) {
      for (const q in entity.vetos) {
        const r = entity.vetos[q];
        const triggered =
          typeof evaluateVetoRule === "function"
            ? evaluateVetoRule(ua, q, r)
            : ua[q] !== undefined && ((r.type === "greater" && ua[q] > r.val) || (r.type === "less" && ua[q] < r.val));
        if (triggered) {
          incompatible = true;
          disagreements.push({ qId: q, userVal: ua[q] });
        }
      }
    }

    if (entity.boosts) {
      for (const q in entity.boosts) {
        const b = entity.boosts[q];
        const hit =
          typeof evaluateBoostRule === "function"
            ? evaluateBoostRule(ua, q, b)
            : ua[q] !== undefined && ((b.type === "greater" && ua[q] > b.val) || (b.type === "less" && ua[q] < b.val));
        if (hit) {
          agreements.push({ qId: q, userVal: ua[q] });
        }
      }
    }

    const sim = cosineSimilarity(uv, pm, weights);
    const base = (sim + 1) * 50;
    let pen = 0;

    const axisRows = axesKeys.map((ax) => {
      const u = uv[ax];
      const mn = isPersonality ? pm[ax] : Math.min(rv[ax][0], rv[ax][1]);
      const mx = isPersonality ? pm[ax] : Math.max(rv[ax][0], rv[ax][1]);
      const w = weights[ax] !== undefined ? weights[ax] : 1;
      const zoneDist = isPersonality ? Math.abs(u - pm[ax]) : u < mn ? mn - u : u > mx ? u - mx : 0;
      pen += zoneDist * (isPersonality ? 0.12 : 0.2) * w;

      return {
        ax,
        dist: Math.abs(u - pm[ax]),
        userVal: u,
        targetMin: mn,
        targetMax: mx,
        targetMid: pm[ax],
      };
    });

    axisRows.sort((a, b) => b.dist - a.dist);

    let bonus = 0;
    if (isPersonality && entity.boosts) {
      for (const q in entity.boosts) {
        const b = entity.boosts[q];
        const hit =
          typeof evaluateBoostRule === "function"
            ? evaluateBoostRule(ua, q, b)
            : ua[q] !== undefined && ((b.type === "greater" && ua[q] > b.val) || (b.type === "less" && ua[q] < b.val));
        if (hit) bonus += b.bonus;
      }
    }

    const popPenalty = popReady ? Math.round(Math.abs(pop - entity.populism) * 0.12) : 0;
    const rawScore = Math.max(0, Math.min(100, Math.round(base - pen) - popPenalty + bonus));
    const score = incompatible ? 0 : rawScore;

    return { score, rawScore, incompatible, axisRows, disagreements, agreements };
  }

  function buildBackHref() {
    const p = new URLSearchParams(window.location.search);
    p.delete("type");
    p.delete("id");
    const qs = p.toString();
    return "results.html" + (qs ? "?" + qs : "") + (window.location.hash || "");
  }

  function renderNotFound(reason) {
    const container = document.getElementById("detail-container");
    if (!container) return;
    const isNoData = reason === "no_data";
    const isOutdated = reason === "outdated";
    const title = isOutdated
      ? tr("share_outdated_title", "Lien de partage obsolète")
      : isNoData
        ? tr("results_no_data_title", "Aucun résultat trouvé")
        : tr("detail_not_found_title", "Profil introuvable");
    const body = isOutdated
      ? tr("share_outdated_body", "Ce lien utilise un ancien format qui n'est plus à jour. Vous pouvez refaire le test pour obtenir un nouveau lien de partage.")
      : isNoData
        ? tr("results_no_data_body", "Vous n'avez pas encore passé le test. Répondez au questionnaire pour découvrir votre positionnement.")
        : tr("detail_not_found_body", "Impossible d'afficher le détail pour ce parti ou cette personnalité.");

    container.innerHTML = `
      <div class="glass-card glass-card-ruby p-8 sm:p-12 text-center max-w-lg mx-auto mt-6">
        <h2 class="text-2xl font-bold text-slate-50 mb-2.5">${title}</h2>
        <p class="text-sm text-slate-300 mb-7 leading-relaxed">${body}</p>
        <a href="${isNoData || isOutdated ? "instructions.html" : buildBackHref()}" class="btn-crimson px-7 py-3 text-sm">
          ${isNoData || isOutdated ? tr("results_no_data_cta", "Commencer le test") : tr("detail_back_results", "← Retour aux résultats")}
        </a>
      </div>`;
  }

  function renderDetail() {
    const container = document.getElementById("detail-container");
    if (!container) return;

    const backLink = document.getElementById("nav-back-results");
    if (backLink) backLink.href = buildBackHref();

    const params = new URLSearchParams(window.location.search);
    const type = params.get("type") === "personality" ? "personality" : "party";
    const id = (params.get("id") || "").trim();
    const isPersonality = type === "personality";

    const list = isPersonality
      ? typeof personalities !== "undefined" ? personalities : []
      : typeof ideologies !== "undefined" ? ideologies : [];

    const entity = list.find((item) => String(item.id || "").toLowerCase() === id.toLowerCase());
    if (!entity) {
      renderNotFound("no_entity");
      return;
    }

    const rawData = loadResultsData();
    if (rawData && rawData.outdated) {
      renderNotFound("outdated");
      return;
    }
    if (!rawData) {
      renderNotFound("no_data");
      return;
    }

    const user = computeUserProfile(rawData);
    const evalRes = evaluateEntity(entity, isPersonality, user);

    document.title = `TunisianValues — ${entity.name}`;

    const roleLabel = isPersonality
      ? tr("detail_type_personality", "Personnalité politique")
      : tr("detail_type_party", "Parti politique");

    const fallbackIcon = isPersonality
      ? `<svg class="w-10 h-10 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z"/></svg>`
      : `<svg class="w-10 h-8 text-slate-500" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 16.5a9.5 9.5 0 0 1 19 0"/><path d="M6.2 16.5a5.8 5.8 0 0 1 11.6 0"/><path d="M9.9 16.5a2.1 2.1 0 0 1 4.2 0"/></svg>`;

    const avatarHTML = entity.image
      ? isPersonality
        ? `<img src="${entity.image}" alt="${entity.name}" class="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-2 ring-sky-400/60 shadow-[0_0_26px_-6px_rgba(56,189,248,0.5)] flex-shrink-0 bg-slate-800" />`
        : `<div class="w-20 h-20 sm:w-24 sm:h-24 glass-tile glass-tile-hero p-2.5 flex items-center justify-center flex-shrink-0"><img src="${entity.image}" alt="${entity.name}" class="w-full h-full object-contain" /></div>`
      : `<div class="w-20 h-20 sm:w-24 sm:h-24 ${isPersonality ? "rounded-full" : "rounded-2xl"} bg-white/10 flex items-center justify-center flex-shrink-0">${fallbackIcon}</div>`;

    const badgeStyle = evalRes.incompatible
      ? "background: rgba(148,163,184,0.14); color: #cbd5e1; border: 1px solid rgba(148,163,184,0.32);"
      : evalRes.score > 65
        ? "background: rgba(16,185,129,0.2); color: #6ee7b7; border: 1px solid rgba(52,211,153,0.45); box-shadow: 0 0 22px -6px rgba(16,185,129,0.6);"
        : evalRes.score > 45
          ? "background: rgba(245,158,11,0.18); color: #fcd34d; border: 1px solid rgba(251,191,36,0.42);"
          : "background: rgba(225,29,72,0.22); color: #fda4af; border: 1px solid rgba(251,113,133,0.45); box-shadow: 0 0 22px -6px rgba(225,29,72,0.6);";

    const badgeText = evalRes.incompatible ? tr("detail_far_profile", "Profil éloigné") : `${evalRes.score}%`;

    const histText = !isPersonality && entity.id ? tr("hist_" + entity.id, "") : "";
    const historyHTML = histText
      ? `
      <div class="glass-card p-5 sm:p-6">
        <h2 class="text-xs font-medium text-slate-400 mb-2">${tr("detail_history_title", "Aperçu historique")}</h2>
        <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${histText}</p>
      </div>`
      : "";

    const barsHTML = evalRes.axisRows
      .map((g) => {
        const cfg = axesConfig[g.ax];
        const axName = tr("ax_" + g.ax, cfg.name);
        const leftLbl = tr("ax_" + g.ax + "_left", cfg.leftLabel);
        const rightLbl = tr("ax_" + g.ax + "_right", cfg.rightLabel);
        const cL = window.tvAxisColor ? window.tvAxisColor(cfg.leftColor) : cfg.leftColor;
        const cR = window.tvAxisColor ? window.tvAxisColor(cfg.rightColor) : cfg.rightColor;

        const userPct = Math.max(4, Math.min(96, (g.userVal + 100) / 2));
        const minPct = Math.max(2, Math.min(98, (g.targetMin + 100) / 2));
        const maxPct = Math.max(2, Math.min(98, (g.targetMax + 100) / 2));
        const midPct = Math.max(4, Math.min(96, (g.targetMid + 100) / 2));
        const bridgeStart = Math.min(userPct, midPct);
        const bridgeWidth = Math.abs(userPct - midPct);

        const targetMarker = isPersonality
          ? `<div style="left:${midPct}%; transform:translate(-50%, -50%); box-shadow: 0 0 12px rgba(56,189,248,0.8);" class="absolute top-1/2 w-4 h-4 rounded-full bg-sky-400 border-2 border-[#0b0d14] z-10"></div>`
          : `<div style="left:${minPct}%; width:${Math.max(5, maxPct - minPct)}%; transform:translateY(-50%); box-shadow: 0 0 10px rgba(56,189,248,0.45);" class="absolute top-1/2 h-3 rounded-full bg-sky-400/90 border border-sky-200/70 z-10"></div>`;

        return `
          <div>
            <div class="text-xs sm:text-sm font-semibold text-slate-100 mb-2 text-center">${axName}</div>
            <div class="relative h-2.5 rounded-full bg-white/10 bar-shadow">
              <div style="left:${bridgeStart}%; width:${bridgeWidth}%;" class="absolute top-0 bottom-0 bg-white/20 rounded-full"></div>
              ${targetMarker}
              <div style="left:${userPct}%; transform:translate(-50%, -50%); box-shadow: 0 0 14px rgba(225,29,72,0.9);" class="absolute top-1/2 w-4 h-4 rounded-full bg-rose-500 border-2 border-white z-20"></div>
            </div>
            <div class="flex justify-between text-[11px] font-medium mt-2">
              <span style="color:${cL}">${leftLbl}</span>
              <span style="color:${cR}">${rightLbl}</span>
            </div>
          </div>`;
      })
      .join("");

    const disagreementsHTML =
      evalRes.disagreements.length > 0
        ? `
        <div class="glass-card glass-card-ruby p-5 sm:p-6">
          <h2 class="text-sm font-semibold text-rose-200 mb-3.5">${tr("detail_disagreements_title", "Principaux désaccords")}</h2>
          <div class="space-y-3">
            ${evalRes.disagreements
              .map(
                (item) => `
              <div class="pb-3 border-b border-white/10 last:border-b-0 last:pb-0">
                <p class="text-xs sm:text-sm text-slate-100 leading-snug">« ${getQuestionText(item.qId)} »</p>
                <p class="text-[11px] text-slate-400 mt-1.5">${tr("results_your_answer", "Votre réponse")} : <span class="font-semibold text-rose-300">${getAnswerLabel(item.userVal)}</span></p>
              </div>`,
              )
              .join("")}
          </div>
        </div>`
        : "";

    const agreementsHTML =
      evalRes.agreements.length > 0
        ? `
        <div class="glass-card glass-card-emerald p-5 sm:p-6">
          <h2 class="text-sm font-semibold text-emerald-200 mb-3.5">${tr("detail_agreements_title", "Points d'accord forts")}</h2>
          <div class="space-y-3">
            ${evalRes.agreements
              .map(
                (item) => `
              <div class="pb-3 border-b border-white/10 last:border-b-0 last:pb-0">
                <p class="text-xs sm:text-sm text-slate-100 leading-snug">« ${getQuestionText(item.qId)} »</p>
                <p class="text-[11px] text-slate-400 mt-1.5">${tr("results_your_answer", "Votre réponse")} : <span class="font-semibold text-emerald-300">${getAnswerLabel(item.userVal)}</span></p>
              </div>`,
              )
              .join("")}
          </div>
        </div>`
        : "";

    const hasBothFeedback = disagreementsHTML && agreementsHTML;

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <!-- Left sticky identity column -->
        <div class="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div class="glass-card ${isPersonality ? "glass-card-sky" : "glass-card-ruby"} p-6 flex flex-col items-center text-center gap-4">
            ${avatarHTML}
            <div class="min-w-0">
              <p class="text-xs font-medium text-slate-300/85 mb-1">${roleLabel}</p>
              <h1 class="text-2xl sm:text-[1.7rem] font-bold text-slate-50 leading-tight">${entity.name}</h1>
            </div>
            <div class="pt-1">
              <p class="text-[11px] font-medium text-slate-400 mb-1.5">${tr("detail_compatibility", "Compatibilité")}</p>
              <span class="inline-block px-5 py-1.5 rounded-full text-xl font-bold tabular-nums" style="${badgeStyle}">${badgeText}</span>
            </div>
          </div>

          ${historyHTML}

          <div class="hidden lg:block">
            <a href="${buildBackHref()}" class="btn-glass w-full py-3 text-sm">${tr("detail_back_results", "← Retour aux résultats")}</a>
          </div>
        </div>

        <!-- Right analysis column -->
        <div class="lg:col-span-8 space-y-5 min-w-0">
          <div class="glass-card p-5 sm:p-7 lg:p-8">
            <div class="text-center lg:text-left mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h2 class="text-lg lg:text-xl font-semibold text-slate-50">${tr("detail_axes_title", "Comparaison sur les 7 axes")}</h2>
                <p class="text-xs text-slate-300/80 mt-0.5">${tr("detail_axes_sub", "Classés du plus grand écart au plus petit")}</p>
              </div>
              <div class="flex items-center justify-center lg:justify-end gap-5 text-xs font-medium text-slate-200">
                <span class="inline-flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-rose-500 border border-white shadow-[0_0_8px_rgba(225,29,72,0.85)]"></span>
                  <span>${tr("results_you_short", "Vous")}</span>
                </span>
                <span class="inline-flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-sky-400 border border-[#0b0d14] shadow-[0_0_8px_rgba(56,189,248,0.85)]"></span>
                  <span>${entity.name}</span>
                </span>
              </div>
            </div>
            <div class="space-y-6">${barsHTML}</div>
            ${(() => {
              const popThreshold = typeof POPULISM_DISPLAY_THRESHOLD !== "undefined" ? POPULISM_DISPLAY_THRESHOLD : 50;
              if (!user.popReady || user.pop < popThreshold) return "";
              const userPopLabel = user.pop >= 75
                ? tr("pop_badge_strong", "Populiste")
                : tr("pop_badge_leaning", "Tendance populiste");
              const entityPopLabel = entity.populism >= 75
                ? tr("pop_level_very_high", "Très élevé")
                : entity.populism >= 50
                  ? tr("pop_level_high", "Élevé")
                  : entity.populism >= 20
                    ? tr("pop_level_moderate", "Modéré")
                    : tr("pop_level_very_low", "Très faible");
              return `
            <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs text-slate-300">
              <span class="font-medium">${tr("results_populism_gap", "Populisme")}</span>
              <span class="font-semibold text-xs sm:text-sm text-right"><span class="text-rose-300">${userPopLabel}</span> <span class="text-slate-600 mx-1.5">/</span> <span class="text-sky-300">${entityPopLabel}</span></span>
            </div>`;
            })()}
          </div>

          ${
            disagreementsHTML || agreementsHTML
              ? `<div class="grid grid-cols-1 ${hasBothFeedback ? "md:grid-cols-2" : ""} gap-5">${disagreementsHTML}${agreementsHTML}</div>`
              : ""
          }
        </div>
      </div>

      <div class="pt-2 text-center lg:hidden">
        <a href="${buildBackHref()}" class="btn-glass px-7 py-3 text-sm">${tr("detail_back_results", "← Retour aux résultats")}</a>
      </div>`;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderDetail, { once: true });
  } else {
    renderDetail();
  }
  document.addEventListener("tv:langchange", renderDetail);
})();
