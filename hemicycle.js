// ════════════════════════════════════════════════════════════════
// TUNISIAN VALUES — SIMULATEUR D'HÉMICYCLE (217 SIÈGES)
// ════════════════════════════════════════════════════════════════
const PARLIAMENT_CONFIG = {
  TOTAL_SEATS: 217,
  MAJORITY: 109,

  blocs: {
    marxist: {
      id: "marxist",
      nameFr: "Marxistes-léninistes",
      nameEn: "Marxist-Leninists",
      abbr: "ML",
      color: "#e11d48",
      order: -90,
    },
    soc_dem: {
      id: "soc_dem",
      nameFr: "Social-démocratie",
      nameEn: "Social Democracy",
      abbr: "SD",
      color: "#f97316",
      order: -52,
    },
    arab_soc: {
      id: "arab_soc",
      nameFr: "Socialistes arabes",
      nameEn: "Arab Socialists",
      abbr: "SA",
      color: "#65a30d",
      order: -18,
    },
    liberal: {
      id: "liberal",
      nameFr: "Libéraux",
      nameEn: "Liberals",
      abbr: "LB",
      color: "#0ea5e9",
      order: 16,
    },
    destourian: {
      id: "destourian",
      nameFr: "Destouriens",
      nameEn: "Destourians",
      abbr: "DS",
      color: "#3b82f6",
      order: 45,
    },
    sovereignist: {
      id: "sovereignist",
      nameFr: "Souverainistes & 25-Juillet",
      nameEn: "Sovereignists & July 25",
      abbr: "SV",
      color: "#d97706",
      order: 70,
    },
    islamist: {
      id: "islamist",
      nameFr: "Islamistes",
      nameEn: "Islamists",
      abbr: "IS",
      color: "#10b981",
      order: 92,
    },
  },

  parties: {
    pt: { color: "#e11d48", order: -95, short: "Parti des Travailleurs", bloc: "marxist", baseline: 5 },
    watad: { color: "#f43f5e", order: -90, short: "Watad", bloc: "marxist", baseline: 4 },
    frontpopulaire: { color: "#be123c", order: -82, short: "Front Populaire", bloc: "marxist", baseline: 7 },
    massar: { color: "#fdba74", order: -68, short: "Al Massar", bloc: "soc_dem", baseline: 3 },
    ettakatol: { color: "#fb923c", order: -56, short: "Ettakatol", bloc: "soc_dem", baseline: 4 },
    attayar: { color: "#f97316", order: -46, short: "Attayar", bloc: "soc_dem", baseline: 9 },
    aljoumhouri: { color: "#ea580c", order: -36, short: "Al Joumhouri", bloc: "soc_dem", baseline: 4 },
    baath: { color: "#4d7c0f", order: -22, short: "Baath", bloc: "arab_soc", baseline: 2 },
    echaab: { color: "#84cc16", order: -12, short: "Echaâb", bloc: "arab_soc", baseline: 8 },
    upl: { color: "#38bdf8", order: 12, short: "UPL", bloc: "liberal", baseline: 4 },
    afek: { color: "#0ea5e9", order: 22, short: "Afek Tounes", bloc: "liberal", baseline: 7 },
    tahya: { color: "#6366f1", order: 38, short: "Tahya Tounes", bloc: "destourian", baseline: 6 },
    pdl: { color: "#2563eb", order: 52, short: "PDL", bloc: "destourian", baseline: 10 },
    "25jul": { color: "#f59e0b", order: 66, short: "25-Juillet", bloc: "sovereignist", baseline: 9 },
    pva: { color: "#d97706", order: 71, short: "Voix des agriculteurs", bloc: "sovereignist", baseline: 2 },
    tnp: { color: "#b45309", order: 76, short: "Nationalistes (TNP)", bloc: "sovereignist", baseline: 1 },
    ennahdha: { color: "#10b981", order: 88, short: "Ennahdha", bloc: "islamist", baseline: 10 },
    alkarama: { color: "#14b8a6", order: 98, short: "Al Karama", bloc: "islamist", baseline: 6 },
  },

  incompatibilities: [
    ["tnp", "*"],
    // Islamistes radicaux (Al Karama) : incompatibles avec tous sauf Ennahdha
    ["alkarama", "pdl"],
    ["alkarama", "pt"],
    ["alkarama", "watad"],
    ["alkarama", "frontpopulaire"],
    ["alkarama", "massar"],
    ["alkarama", "attayar"],
    ["alkarama", "ettakatol"],
    ["alkarama", "aljoumhouri"],
    ["alkarama", "afek"],
    ["alkarama", "tahya"],
    ["alkarama", "upl"],
    ["alkarama", "25jul"],
    ["alkarama", "baath"],
    ["alkarama", "echaab"],
    ["alkarama", "pva"],
    // Ennahdha
    ["ennahdha", "pdl"],
    ["ennahdha", "pt"],
    ["ennahdha", "watad"],
    ["ennahdha", "frontpopulaire"],
    ["ennahdha", "massar"],
    ["ennahdha", "attayar"],
    ["ennahdha", "25jul"],
    ["ennahdha", "baath"],
    ["ennahdha", "echaab"],
    ["ennahdha", "pva"],
    // PDL (anti-2011, anti-islamistes, anti-25 juillet, anti-gauche)
    ["pdl", "25jul"],
    ["pdl", "pt"],
    ["pdl", "watad"],
    ["pdl", "frontpopulaire"],
    ["pdl", "massar"],
    ["pdl", "attayar"],
    ["pdl", "ettakatol"],
    ["pdl", "aljoumhouri"],
    ["pdl", "echaab"],
    ["pdl", "baath"],
    ["pdl", "pva"],
    // Mouvement du 25-Juillet (anti-système des partis 2011-2021 & gauche critique)
    ["25jul", "attayar"],
    ["25jul", "ettakatol"],
    ["25jul", "aljoumhouri"],
    ["25jul", "afek"],
    ["25jul", "tahya"],
    ["25jul", "upl"],
    ["25jul", "pt"],
    ["25jul", "frontpopulaire"],
    ["25jul", "massar"],
    // Marxistes & Gauche radicale vs Libéraux / Centre-droit
    ["pt", "afek"],
    ["pt", "tahya"],
    ["pt", "upl"],
    ["frontpopulaire", "afek"],
    ["frontpopulaire", "tahya"],
    ["frontpopulaire", "upl"],
    ["watad", "afek"],
    ["watad", "tahya"],
    ["watad", "upl"],
    ["watad", "attayar"],
    ["watad", "ettakatol"],
    ["watad", "aljoumhouri"],
    ["massar", "afek"],
    ["massar", "upl"],
    // Nationalistes arabes
    ["echaab", "afek"],
    ["echaab", "upl"],
    ["echaab", "tahya"],
    ["baath", "afek"],
    ["baath", "upl"],
    ["baath", "attayar"],
    ["baath", "ettakatol"],
    ["baath", "aljoumhouri"],
    ["baath", "tahya"],
    // Voix des agriculteurs (anti-libéralisme/ALECA, anti-Ennahdha, anti-PDL)
    ["pva", "afek"],
    ["pva", "tahya"],
    ["pva", "upl"],
  ],
};

const HEMI_CUSTOM_STORAGE_KEY = "tv_hemi_custom_v1";

function hemiTr(key, fallback) {
  if (window.TV && typeof window.TV.tr === "function") {
    const val = window.TV.tr(key);
    if (val && val !== key) return val;
  }
  return fallback !== undefined ? fallback : key;
}

function getLangSafe() {
  return window.TV && typeof window.TV.getLang === "function" ? window.TV.getLang() : "fr";
}

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let _currentPayload = null;
let _axisWeights = {
  pana: 1.0,
  coop: 1.0,
  econ: 1.0,
  reli: 1.0,
  soci: 1.0,
  demo: 1.0,
  decent: 1.0,
};

let _viewMode = "parties"; // "parties" | "blocs"
let _filterCoalitionPartyIds = [];
let _selectedCoalitionKey = null; // e.g. "auto:0" | "custom"
let _editingBlocId = null;
let _editingCoalitionKey = null;
let _pactometerOpen = false;
let _pactDraftPartyIds = [];
let _pactDraftName = "";
let _pactDraftLogo = "";

let _blocCustomizations = {}; // { [blocId]: { name?: string, logo?: string } }
let _coalitionCustomizations = {}; // { [key]: { name?: string, logo?: string } }
let _savedCustomCoalition = null; // { partyIds: string[], name: string, logo: string }

let _lastComputed = {
  parties: [],
  blocs: [],
  coalitions: [],
  rulesInfo: {},
};

function loadCustomizations() {
  try {
    const raw = localStorage.getItem(HEMI_CUSTOM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (parsed.blocs && typeof parsed.blocs === "object") _blocCustomizations = parsed.blocs;
        if (parsed.coalitions && typeof parsed.coalitions === "object") _coalitionCustomizations = parsed.coalitions;
        if (parsed.customCoalition && Array.isArray(parsed.customCoalition.partyIds)) {
          _savedCustomCoalition = parsed.customCoalition;
        }
      }
    }
  } catch (e) {
    // ignore storage errors
  }
}

function saveCustomizations() {
  try {
    localStorage.setItem(
      HEMI_CUSTOM_STORAGE_KEY,
      JSON.stringify({
        blocs: _blocCustomizations,
        coalitions: _coalitionCustomizations,
        customCoalition: _savedCustomCoalition,
      }),
    );
  } catch (e) {
    // ignore storage errors
  }
}

function resizeLogoFileToDataURL(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (ev) {
    const img = new Image();
    img.onload = function () {
      const maxDim = 128;
      let w = img.width || maxDim;
      let h = img.height || maxDim;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, w);
      canvas.height = Math.max(1, h);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      try {
        callback(canvas.toDataURL("image/png"));
      } catch (err) {
        callback(ev.target.result);
      }
    };
    img.onerror = function () {
      callback(ev.target.result);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function getBlocDisplay(blocId) {
  const base = PARLIAMENT_CONFIG.blocs[blocId] || {
    id: blocId,
    nameFr: blocId,
    nameEn: blocId,
    abbr: blocId.slice(0, 2).toUpperCase(),
    color: "#94a3b8",
    order: 0,
  };
  const custom = _blocCustomizations[blocId] || {};
  const defaultName = getLangSafe() === "en" ? base.nameEn : base.nameFr;
  return {
    id: blocId,
    defaultName,
    name: custom.name && custom.name.trim() ? custom.name.trim() : defaultName,
    logo: custom.logo || "",
    abbr: base.abbr,
    color: base.color,
    order: base.order,
  };
}

function loadParliamentResultData() {
  let hashStr = window.location.hash ? window.location.hash.substring(1) : "";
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

  try {
    const sessionSaved = sessionStorage.getItem("tv_current_results");
    if (sessionSaved) {
      const parsed = JSON.parse(sessionSaved);
      if (parsed && parsed.axes) {
        return typeof normalizeStoredProfile === "function" ? normalizeStoredProfile(parsed) : parsed;
      }
    }
  } catch (e) {
    // ignore
  }

  try {
    const saved = localStorage.getItem("tv_latest_results");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.axes) {
        return typeof normalizeStoredProfile === "function" ? normalizeStoredProfile(parsed) : parsed;
      }
    }
  } catch (e) {
    console.error("Erreur lecture localStorage:", e);
  }

  return null;
}

function areCompatible(id1, id2) {
  if (id1 === id2) return true;
  for (const [a, b] of PARLIAMENT_CONFIG.incompatibilities) {
    if (b === "*") {
      if (id1 === a || id2 === a) return false;
    } else if ((id1 === a && id2 === b) || (id1 === b && id2 === a)) {
      return false;
    }
  }
  return true;
}

function distributeByLargestRemainder(items, totalSeats) {
  if (!items || items.length === 0 || totalSeats <= 0) return [];
  const totalWeight = items.reduce((sum, it) => sum + Math.max(0, it.weight), 0);
  if (totalWeight <= 0) {
    const equal = Math.floor(totalSeats / items.length);
    const out = items.map((it, idx) => ({
      ...it,
      seats: equal + (idx < totalSeats % items.length ? 1 : 0),
    }));
    return out;
  }

  let allocated = 0;
  const dist = items.map((it) => {
    const exact = (Math.max(0, it.weight) / totalWeight) * totalSeats;
    const floor = Math.floor(exact);
    allocated += floor;
    return { ...it, seats: floor, rem: exact - floor };
  });

  let rem = totalSeats - allocated;
  dist.sort((a, b) => b.rem - a.rem);
  for (let i = 0; i < rem; i++) {
    dist[i % dist.length].seats += 1;
  }
  return dist;
}

function computeRealisticParliament(payload) {
  if (!payload || !payload.axes) return { parties: [], blocs: [], rulesInfo: {} };

  const axesKeys = typeof axes !== "undefined" ? axes : ["econ", "demo", "reli", "soci", "coop", "decent", "pana"];
  const answers = payload.answers || {};

  // 1. User vector (-100 .. +100)
  const userVec = {};
  axesKeys.forEach((ax) => {
    const a = payload.axes[ax] || { s: 0, n: 0, m: 0 };
    const s = parseFloat(a.s || 0);
    const n = parseFloat(a.n || 0);
    const m = parseFloat(a.m || 0);
    let exactL = 0;
    let exactR = 0;
    if (m > 0) {
      const neutral = (n / m) * 100;
      const dm = m - n;
      if (dm > 0) {
        const dp = 100 - neutral;
        const ns = (s + dm) / (2 * dm);
        exactL = ns * dp;
        exactR = dp - exactL;
      }
    }
    userVec[ax] = exactR - exactL;
  });

  const popRes =
    typeof getEffectivePopulism === "function" && typeof questions !== "undefined"
      ? getEffectivePopulism(answers, null, questions)
      : {
          ready: typeof questions !== "undefined",
          score: typeof calculatePopulismScore === "function" && typeof questions !== "undefined"
            ? calculatePopulismScore(answers, questions)
            : 0,
        };
  const userPopReady = Boolean(popRes.ready);
  const userPop = popRes.score || 0;

  // 2. Quiz-decision-driven rules
  const excludedIds = new Set();
  const banIslamists = answers.reli_parties !== undefined && answers.reli_parties < 0;
  const ban2011Parties = answers.ctx_party !== undefined && answers.ctx_party > 0.4;

  if (banIslamists) {
    excludedIds.add("ennahdha");
    excludedIds.add("alkarama");
  }
  if (ban2011Parties) {
    ["ennahdha", "attayar", "ettakatol", "aljoumhouri", "afek", "tahya", "alkarama", "upl"].forEach((id) =>
      excludedIds.add(id),
    );
  }

  const rejectsOpposition =
    (answers.demo_opposition !== undefined && answers.demo_opposition > 0) ||
    (answers.demo_pluralism !== undefined && answers.demo_pluralism < 0) ||
    (answers.demo_authoritarian !== undefined && answers.demo_authoritarian > 0.4) ||
    userVec.demo >= 55;

  let oppShare = 0.28;
  if (rejectsOpposition) {
    oppShare = 0;
  } else if (userVec.demo > 15) {
    oppShare = 0.14;
  }

  // 3. Score every party identically to results.js + axis weights
  const scored = (typeof ideologies !== "undefined" ? ideologies : []).map((party) => {
    const rv = typeof getEntityRangeVector === "function" ? getEntityRangeVector(party, userPopReady) : party.range_vector;
    const midVec = {};
    for (const ax of axesKeys) {
      const r = rv[ax] || [0, 0];
      midVec[ax] = (r[0] + r[1]) / 2;
    }

    let vet = excludedIds.has(party.id);
    ["demo", "reli", "econ"].forEach((ax) => {
      const u = userVec[ax];
      const mn = Math.min(rv[ax][0], rv[ax][1]);
      const mx = Math.max(rv[ax][0], rv[ax][1]);
      const dist = u < mn ? mn - u : u > mx ? u - mx : 0;
      if (dist > 100) vet = true;
    });

    if (!vet && party.vetos) {
      for (const q in party.vetos) {
        const r = party.vetos[q];
        const triggered =
          typeof evaluateVetoRule === "function"
            ? evaluateVetoRule(answers, q, r)
            : answers[q] !== undefined && ((r.type === "greater" && answers[q] > r.val) || (r.type === "less" && answers[q] < r.val));
        if (triggered) {
          vet = true;
          break;
        }
      }
    }

    const sim = typeof cosineSimilarity === "function" ? cosineSimilarity(userVec, midVec, _axisWeights) : 0;
    const base = (sim + 1) * 50;
    let pen = 0;
    axesKeys.forEach((ax) => {
      const u = userVec[ax];
      const mn = Math.min(rv[ax][0], rv[ax][1]);
      const mx = Math.max(rv[ax][0], rv[ax][1]);
      const w = _axisWeights[ax] !== undefined ? _axisWeights[ax] : 1;
      const zoneDist = u < mn ? mn - u : u > mx ? u - mx : 0;
      pen += zoneDist * 0.2 * w;
    });

    const popPenalty = userPopReady ? Math.round(Math.abs(userPop - (party.populism || 0)) * 0.12) : 0;
    const rawScore = Math.max(0, Math.min(100, Math.round(base - pen) - popPenalty));
    const alignScore = vet ? 0 : rawScore;

    return {
      party,
      id: party.id,
      name: party.name,
      midVec,
      rawScore,
      alignScore,
      veto: vet,
      excluded: excludedIds.has(party.id),
    };
  });

  // 4. Aligned Pool
  const allowedScored = scored.filter((s) => !s.excluded);
  let alignedCandidates = allowedScored
    .filter((s) => s.alignScore > 0)
    .sort((a, b) => b.alignScore - a.alignScore);

  if (alignedCandidates.length === 0) {
    alignedCandidates = [...allowedScored].sort((a, b) => b.rawScore - a.rawScore).slice(0, 2);
  }

  const topAligned = alignedCandidates[0];
  const topScore = topAligned ? Math.max(topAligned.alignScore, topAligned.rawScore) : 50;

  // Keep top aligned parties (broader in pluralist mode so coalitions are genuinely needed)
  const minThreshold = rejectsOpposition
    ? topScore >= 55
      ? Math.max(30, topScore * 0.58)
      : topScore * 0.48
    : Math.max(18, topScore * 0.35);

  let alignedPool = alignedCandidates.filter((s, idx) => {
    if (idx === 0) return true;
    const sc = s.alignScore > 0 ? s.alignScore : s.rawScore;
    return sc >= minThreshold && (!topAligned || areCompatible(topAligned.id, s.id));
  });

  // In pluralist mode, if strict alignment left fewer than 3 aligned parties, include closest compatible allies so coalition math stays dynamic
  if (!rejectsOpposition && alignedPool.length < 3) {
    const existing = new Set(alignedPool.map((s) => s.id));
    const extras = allowedScored
      .filter((s) => !existing.has(s.id) && (!topAligned || areCompatible(topAligned.id, s.id)))
      .sort((a, b) => b.rawScore - a.rawScore)
      .slice(0, 3 - alignedPool.length);
    alignedPool = [...alignedPool, ...extras];
  }

  alignedPool = alignedPool.slice(0, rejectsOpposition ? 3 : 5);

  let oppSeatsTarget = Math.round(PARLIAMENT_CONFIG.TOTAL_SEATS * oppShare);

  // 5. Realistic Opposition Pool (Idea 2A + diversity rules)
  let oppPool = [];
  if (oppSeatsTarget > 0) {
    const alignedIds = new Set(alignedPool.map((s) => s.id));
    const rawOpp = allowedScored
      .filter((s) => !alignedIds.has(s.id))
      .map((s) => {
        const meta = PARLIAMENT_CONFIG.parties[s.id] || { bloc: "other", baseline: 4 };
        const isRival = topAligned && (!areCompatible(topAligned.id, s.id) || s.veto || s.alignScore <= 0);
        const incompatBonus = isRival ? 1.35 : 0.85;
        let contrast = 0;
        if (topAligned) {
          ["reli", "econ", "demo", "coop"].forEach((ax) => {
            contrast += Math.abs((s.midVec[ax] || 0) - (topAligned.midVec[ax] || 0));
          });
        }
        const contrastFactor = 0.75 + Math.min(0.65, contrast / 450);
        const relevance = s.id === "tnp" && s.rawScore < 35 ? 0.1 : meta.baseline;
        const oppWeight = relevance * incompatBonus * contrastFactor;
        return { ...s, bloc: meta.bloc, oppWeight };
      })
      .filter((s) => s.oppWeight > 1)
      .sort((a, b) => b.oppWeight - a.oppWeight);

    const usedOppBlocs = new Set();
    for (const cand of rawOpp) {
      if (oppPool.length >= 3) break;
      if (!usedOppBlocs.has(cand.bloc)) {
        usedOppBlocs.add(cand.bloc);
        oppPool.push(cand);
      }
    }
    if (oppPool.length === 0) oppSeatsTarget = 0;
  }

  const alignedSeatsTarget = PARLIAMENT_CONFIG.TOTAL_SEATS - oppSeatsTarget;
  const expPower = rejectsOpposition ? 4.2 : 2.3;

  const alignedDist = distributeByLargestRemainder(
    alignedPool.map((s) => {
      const sc = Math.max(10, s.alignScore > 0 ? s.alignScore : s.rawScore);
      return { id: s.id, weight: Math.pow(sc / 100, expPower), isOpp: false };
    }),
    alignedSeatsTarget,
  );

  // In pluralist mode, cap any single party at 98 seats (~45%) if multiple aligned parties exist,
  // redistributing excess seats proportionally so coalition building remains realistic & meaningful.
  if (!rejectsOpposition && alignedDist.length > 1) {
    const MAX_PLURALIST_PARTY = 98;
    let excess = 0;
    const receivers = [];
    alignedDist.forEach((d) => {
      if (d.seats > MAX_PLURALIST_PARTY) {
        excess += d.seats - MAX_PLURALIST_PARTY;
        d.seats = MAX_PLURALIST_PARTY;
      } else {
        receivers.push(d);
      }
    });
    if (excess > 0 && receivers.length > 0) {
      const recDist = distributeByLargestRemainder(
        receivers.map((r) => ({ id: r.id, weight: Math.max(1, r.seats) })),
        excess,
      );
      recDist.forEach((rd) => {
        const target = alignedDist.find((x) => x.id === rd.id);
        if (target) target.seats += rd.seats;
      });
    }
  }

  const oppDist =
    oppSeatsTarget > 0
      ? distributeByLargestRemainder(
          oppPool.map((s) => ({ id: s.id, weight: s.oppWeight, isOpp: true })),
          oppSeatsTarget,
        )
      : [];

  // Merge seats, drop 0-seat entries and fix any rounding drift cleanly
  const seatsByParty = {};
  [...alignedDist, ...oppDist].forEach((d) => {
    if (d.seats > 0) {
      seatsByParty[d.id] = (seatsByParty[d.id] || 0) + d.seats;
    }
  });

  // Ensure minimum 3 seats for any seated party by folding micro 1-2 seat slices into top winner
  let reclaimed = 0;
  Object.keys(seatsByParty).forEach((id) => {
    if (seatsByParty[id] < 3 && id !== topAligned?.id) {
      reclaimed += seatsByParty[id];
      delete seatsByParty[id];
    }
  });
  if (reclaimed > 0 && topAligned) {
    seatsByParty[topAligned.id] = (seatsByParty[topAligned.id] || 0) + reclaimed;
  }

  const finalParties = Object.keys(seatsByParty)
    .map((id) => {
      const partyObj = (typeof ideologies !== "undefined" ? ideologies : []).find((i) => i.id === id);
      const meta = PARLIAMENT_CONFIG.parties[id] || { color: "#94a3b8", order: 0, short: id, bloc: "liberal" };
      const blocDisp = getBlocDisplay(meta.bloc);
      return {
        id,
        name: partyObj ? partyObj.name : meta.short,
        short: meta.short,
        image: partyObj ? partyObj.image : "",
        color: meta.color,
        order: meta.order,
        blocId: meta.bloc,
        blocName: blocDisp.name,
        blocColor: blocDisp.color,
        seats: seatsByParty[id],
        isOpp: oppPool.some((o) => o.id === id),
      };
    })
    .filter((p) => p.seats > 0)
    .sort((a, b) => a.order - b.order);

  // Aggregate by Parliamentary Blocs
  const blocMap = {};
  finalParties.forEach((p) => {
    if (!blocMap[p.blocId]) {
      const bd = getBlocDisplay(p.blocId);
      blocMap[p.blocId] = {
        id: p.blocId,
        name: bd.name,
        defaultName: bd.defaultName,
        abbr: bd.abbr,
        logo: bd.logo,
        color: bd.color,
        order: bd.order,
        seats: 0,
        members: [],
      };
    }
    blocMap[p.blocId].seats += p.seats;
    blocMap[p.blocId].members.push(p);
  });

  const finalBlocs = Object.values(blocMap)
    .map((b) => ({
      ...b,
      members: [...b.members].sort((a, b2) => b2.seats - a.seats),
    }))
    .sort((a, b) => a.order - b.order);

  return {
    parties: finalParties,
    blocs: finalBlocs,
    rulesInfo: {
      rejectsOpposition,
      oppSeats: oppSeatsTarget,
      banIslamists,
      ban2011Parties,
    },
  };
}

function findCoalitions(parties) {
  const target = PARLIAMENT_CONFIG.MAJORITY;
  const coalitions = [];

  // Single-party absolute majority check
  const singleWinners = parties.filter((p) => p.seats >= target);
  singleWinners.forEach((p) => {
    coalitions.push({
      parties: [p],
      totalSeats: p.seats,
      spread: 0,
    });
  });

  const maxCombo = 4;
  function helper(startIndex, current) {
    const totalSeats = current.reduce((sum, p) => sum + p.seats, 0);
    if (totalSeats >= target) {
      if (current.length > 1) {
        for (let i = 0; i < current.length; i++) {
          for (let j = i + 1; j < current.length; j++) {
            if (!areCompatible(current[i].id, current[j].id)) return;
          }
        }
        const isMinimal = current.every((p) => totalSeats - p.seats < target);
        if (isMinimal) {
          const orders = current.map((p) => p.order);
          coalitions.push({
            parties: [...current],
            totalSeats,
            spread: Math.max(...orders) - Math.min(...orders),
          });
        }
      }
      return;
    }
    if (current.length >= maxCombo) return;
    for (let i = startIndex; i < parties.length; i++) {
      current.push(parties[i]);
      helper(i + 1, current);
      current.pop();
    }
  }

  helper(0, []);
  coalitions.sort((a, b) => a.parties.length - b.parties.length || a.spread - b.spread || b.totalSeats - a.totalSeats);

  // Deduplicate exact party sets
  const seen = new Set();
  const unique = [];
  for (const c of coalitions) {
    const sig = c.parties
      .map((p) => p.id)
      .sort()
      .join("|");
    if (!seen.has(sig)) {
      seen.add(sig);
      unique.push(c);
    }
  }
  return unique.slice(0, 6);
}

function getActiveCoalitionForDisplay() {
  if (_selectedCoalitionKey === "custom" && _savedCustomCoalition) {
    const validIds = _savedCustomCoalition.partyIds.filter((id) =>
      _lastComputed.parties.some((p) => p.id === id),
    );
    if (validIds.length > 0) {
      const members = validIds
        .map((id) => _lastComputed.parties.find((p) => p.id === id))
        .filter(Boolean);
      const totalSeats = members.reduce((s, p) => s + p.seats, 0);
      return {
        key: "custom",
        name: _savedCustomCoalition.name || hemiTr("hemicycle_coalition_custom_default", "Ma coalition"),
        logo: _savedCustomCoalition.logo || "",
        parties: members,
        totalSeats,
        isCustom: true,
      };
    }
  }

  if (_selectedCoalitionKey && _selectedCoalitionKey.startsWith("auto:")) {
    const idx = parseInt(_selectedCoalitionKey.split(":")[1], 10);
    const auto = _lastComputed.coalitions[idx];
    if (auto) {
      const sig = getCoalitionCustomKey(auto.parties);
      const cust = _coalitionCustomizations[sig] || {};
      const defaultTitle =
        auto.parties.length === 1
          ? auto.parties[0].short
          : auto.parties.map((p) => p.short).join(" + ");
      return {
        key: _selectedCoalitionKey,
        sig,
        name: cust.name && cust.name.trim() ? cust.name.trim() : defaultTitle,
        logo: cust.logo || "",
        parties: auto.parties,
        totalSeats: auto.totalSeats,
        isCustom: false,
      };
    }
  }

  return null;
}

function getCoalitionCustomKey(partyList) {
  return partyList
    .map((p) => p.id)
    .sort()
    .join("+");
}

function buildHemicycleDotsLayout(parties, blocs, viewMode) {
  const totalSeats = PARLIAMENT_CONFIG.TOTAL_SEATS;
  const cx = 270;
  const cy = 275;
  const rows = 6;
  const rMin = 115;
  const rMax = 250;

  const radii = [];
  let sumR = 0;
  for (let r = 0; r < rows; r++) {
    const radius = rMin + (r * (rMax - rMin)) / (rows - 1);
    radii.push(radius);
    sumR += radius;
  }

  const seatsPerRow = [];
  let distributed = 0;
  for (let r = 0; r < rows; r++) {
    const count = Math.round((radii[r] / sumR) * totalSeats);
    seatsPerRow.push(count);
    distributed += count;
  }
  seatsPerRow[rows - 1] += totalSeats - distributed;

  const dots = [];
  for (let r = 0; r < rows; r++) {
    const rad = radii[r];
    const count = seatsPerRow[r];
    for (let i = 0; i < count; i++) {
      const angle = Math.PI - (Math.PI * (i + 0.5)) / count;
      dots.push({
        x: cx + rad * Math.cos(angle),
        y: cy - rad * Math.sin(angle),
        angle,
      });
    }
  }
  dots.sort((a, b) => b.angle - a.angle);

  // Fill seats sequentially left-to-right
  let seatIdx = 0;
  if (viewMode === "blocs") {
    blocs.forEach((b) => {
      b.members.forEach((p) => {
        for (let s = 0; s < p.seats; s++) {
          if (seatIdx < dots.length) {
            dots[seatIdx].partyId = p.id;
            dots[seatIdx].partyName = p.name;
            dots[seatIdx].partyShort = p.short;
            dots[seatIdx].partySeats = p.seats;
            dots[seatIdx].blocId = b.id;
            dots[seatIdx].blocName = b.name;
            dots[seatIdx].blocSeats = b.seats;
            dots[seatIdx].color = b.color;
            seatIdx++;
          }
        }
      });
    });
  } else {
    parties.forEach((p) => {
      for (let s = 0; s < p.seats; s++) {
        if (seatIdx < dots.length) {
          dots[seatIdx].partyId = p.id;
          dots[seatIdx].partyName = p.name;
          dots[seatIdx].partyShort = p.short;
          dots[seatIdx].partySeats = p.seats;
          dots[seatIdx].blocId = p.blocId;
          dots[seatIdx].blocName = p.blocName;
          dots[seatIdx].blocSeats = (blocs.find((b) => b.id === p.blocId) || {}).seats || p.seats;
          dots[seatIdx].color = p.color;
          seatIdx++;
        }
      }
    });
  }

  return { dots, cx, cy, rMin, rMax };
}

function renderHemicycleSVG(parties, blocs) {
  const svg = document.getElementById("hemicycle-svg");
  const tooltip = document.getElementById("seat-tooltip");
  if (!svg) return;
  svg.innerHTML = "";

  const { dots, cx, cy, rMin, rMax } = buildHemicycleDotsLayout(parties, blocs, _viewMode);

  const midline = document.createElementNS("http://www.w3.org/2000/svg", "line");
  midline.setAttribute("x1", cx);
  midline.setAttribute("y1", cy - rMin + 20);
  midline.setAttribute("x2", cx);
  midline.setAttribute("y2", cy - rMax - 12);
  midline.setAttribute("stroke", "rgba(255,255,255,0.22)");
  midline.setAttribute("stroke-width", "1.6");
  midline.setAttribute("stroke-dasharray", "4 4");
  svg.appendChild(midline);

  const textNumber = document.createElementNS("http://www.w3.org/2000/svg", "text");
  textNumber.setAttribute("id", "svg-center-number");
  textNumber.setAttribute("x", cx);
  textNumber.setAttribute("y", cy - 42);
  textNumber.setAttribute("text-anchor", "middle");
  textNumber.setAttribute("font-size", "34");
  textNumber.setAttribute("font-weight", "700");
  textNumber.setAttribute("fill", "#F8FAFC");
  textNumber.setAttribute("font-family", "Poppins, sans-serif");
  textNumber.textContent = "109";
  svg.appendChild(textNumber);

  const textLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
  textLabel.setAttribute("id", "svg-center-label");
  textLabel.setAttribute("x", cx);
  textLabel.setAttribute("y", cy - 22);
  textLabel.setAttribute("text-anchor", "middle");
  textLabel.setAttribute("font-size", "10");
  textLabel.setAttribute("font-weight", "600");
  textLabel.setAttribute("letter-spacing", "0.14em");
  textLabel.setAttribute("fill", "#94A3B8");
  textLabel.setAttribute("font-family", "Poppins, sans-serif");
  textLabel.textContent = hemiTr("hemicycle_majority_svg", "MAJORITÉ");
  svg.appendChild(textLabel);

  dots.forEach((d) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", d.x.toFixed(1));
    circle.setAttribute("cy", d.y.toFixed(1));
    circle.setAttribute("r", "5.3");
    circle.setAttribute("fill", d.color || "#64748b");
    circle.setAttribute("data-party", d.partyId || "");
    circle.setAttribute("data-bloc", d.blocId || "");
    circle.setAttribute("class", "seat-dot");

    circle.addEventListener("mouseenter", () => {
      if (_viewMode === "blocs") {
        highlightGroup("bloc", d.blocId, d.blocSeats, d.blocName);
      } else {
        highlightGroup("party", d.partyId, d.partySeats, d.partyShort);
      }
      if (tooltip) {
        const titleTxt = _viewMode === "blocs" ? d.blocName : d.partyName;
        const subTxt =
          _viewMode === "blocs"
            ? `${d.partyShort} (${d.partySeats})`
            : `${d.blocName} · ${d.partySeats} ${hemiTr("hemicycle_seats_unit", "sièges")}`;
        tooltip.innerHTML = `
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full flex-shrink-0" style="background:${d.color};"></span>
            <div>
              <div class="font-semibold text-slate-50 leading-tight">${escapeHTML(titleTxt)}</div>
              <div class="text-[10.5px] text-slate-300 leading-tight mt-0.5">${escapeHTML(subTxt)}</div>
            </div>
          </div>`;
        const leftPct = (d.x / 540) * 100;
        const topPct = (d.y / 320) * 100;
        tooltip.style.left = `${leftPct}%`;
        tooltip.style.top = `${topPct}%`;
        tooltip.classList.add("visible");
      }
    });

    circle.addEventListener("mouseleave", () => {
      if (tooltip) tooltip.classList.remove("visible");
      refreshSeatHighlighting();
    });

    circle.addEventListener("click", () => {
      if (_viewMode === "blocs") {
        const blocMembers = parties.filter((p) => p.blocId === d.blocId).map((p) => p.id);
        _filterCoalitionPartyIds = blocMembers;
      } else {
        _filterCoalitionPartyIds = [d.partyId];
      }
      _selectedCoalitionKey = null;
      refreshCoalitionActiveStyles();
      refreshSeatHighlighting();
    });

    svg.appendChild(circle);
  });

  refreshSeatHighlighting();
}

function updateSVGCenterReadout(seatsCount, customSubLabel, isSelected) {
  const numEl = document.getElementById("svg-center-number");
  const lblEl = document.getElementById("svg-center-label");
  if (!numEl || !lblEl) return;

  if (!isSelected) {
    numEl.textContent = "109";
    numEl.setAttribute("fill", "#F8FAFC");
    lblEl.textContent = hemiTr("hemicycle_majority_svg", "MAJORITÉ");
    lblEl.setAttribute("fill", "#94A3B8");
    return;
  }

  numEl.textContent = String(seatsCount);
  numEl.setAttribute("fill", seatsCount >= PARLIAMENT_CONFIG.MAJORITY ? "#6ee7b7" : "#F8FAFC");
  const seatsTxt = hemiTr("hemicycle_seats_svg", "SIÈGES");
  const suffix = customSubLabel ? `${customSubLabel.slice(0, 22).toUpperCase()}` : seatsTxt;
  lblEl.textContent = suffix;
  lblEl.setAttribute("fill", seatsCount >= PARLIAMENT_CONFIG.MAJORITY ? "#34d399" : "#CBD5E1");
}

function highlightGroup(kind, id, seats, label) {
  document.querySelectorAll(".seat-dot").forEach((s) => {
    const match = kind === "bloc" ? s.getAttribute("data-bloc") === id : s.getAttribute("data-party") === id;
    if (match) {
      s.style.opacity = "1";
      s.style.transform = "scale(1.36)";
      s.style.filter = "drop-shadow(0 0 5px rgba(255,255,255,0.45))";
    } else {
      s.style.opacity = "0.14";
      s.style.transform = "scale(0.86)";
      s.style.filter = "none";
    }
  });
  updateSVGCenterReadout(seats, label, true);
}

function refreshSeatHighlighting() {
  const filter = _filterCoalitionPartyIds;
  const resetBtn = document.getElementById("btn-reset-view");
  if (resetBtn) resetBtn.classList.toggle("hidden", filter.length === 0);

  let selectedSeats = 0;
  document.querySelectorAll(".seat-dot").forEach((s) => {
    const pId = s.getAttribute("data-party");
    if (filter.length === 0) {
      s.style.opacity = "1";
      s.style.transform = "scale(1)";
      s.style.filter = "none";
    } else if (filter.includes(pId)) {
      selectedSeats++;
      s.style.opacity = "1";
      s.style.transform = "scale(1.2)";
      s.style.filter = "drop-shadow(0 0 4px rgba(255,255,255,0.35))";
    } else {
      s.style.opacity = "0.14";
      s.style.transform = "scale(0.86)";
      s.style.filter = "none";
    }
  });

  if (filter.length > 0) {
    const activeC = getActiveCoalitionForDisplay();
    const label = activeC
      ? activeC.name
      : selectedSeats >= PARLIAMENT_CONFIG.MAJORITY
      ? hemiTr("hemicycle_majority_svg", "MAJORITÉ")
      : hemiTr("hemicycle_seats_svg", "SIÈGES");
    updateSVGCenterReadout(selectedSeats, label, true);
  } else {
    updateSVGCenterReadout(109, null, false);
  }
}

function resetCoalitionFilter() {
  _filterCoalitionPartyIds = [];
  _selectedCoalitionKey = null;
  refreshCoalitionActiveStyles();
  refreshSeatHighlighting();
}

function setHemicycleViewMode(mode) {
  _viewMode = mode === "blocs" ? "blocs" : "parties";
  window._hemicycleViewMode = _viewMode;
  const btnP = document.getElementById("btn-view-parties");
  const btnB = document.getElementById("btn-view-blocs");
  if (btnP && btnB) {
    const activeCls = "px-3 py-1 rounded-full text-[11px] font-medium transition-all text-white bg-rose-500/35 border border-rose-400/50";
    const idleCls = "px-3 py-1 rounded-full text-[11px] font-medium transition-all text-slate-300 border border-transparent hover:text-white";
    btnP.className = _viewMode === "parties" ? activeCls : idleCls;
    btnB.className = _viewMode === "blocs" ? activeCls : idleCls;
  }
  closeBlocEditor();
  renderHemicycleSVG(_lastComputed.parties, _lastComputed.blocs);
  renderGroupsList(_lastComputed.parties, _lastComputed.blocs);
  renderCoalitions(_lastComputed.coalitions);
  if (_pactometerOpen) renderPactometerChips();
}

function renderGroupsList(parties, blocs) {
  const container = document.getElementById("parties-list");
  if (!container) return;
  container.innerHTML = "";

  if (_viewMode === "blocs") {
    const sorted = [...blocs].sort((a, b) => b.seats - a.seats);
    sorted.forEach((b) => {
      const pct = ((b.seats / PARLIAMENT_CONFIG.TOTAL_SEATS) * 100).toFixed(1);
      const memberText = b.members.map((m) => `${m.short} ${m.seats}`).join(" · ");
      const iconHTML = b.logo
        ? `<div class="w-9 h-9 glass-tile p-1 flex items-center justify-center flex-shrink-0" style="border-radius:10px;"><img src="${b.logo}" alt="${escapeHTML(b.name)}" class="w-full h-full object-contain"></div>`
        : `<span class="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold text-white shadow-inner" style="background:${b.color};border-radius:10px;">${escapeHTML(b.abbr)}</span>`;

      const row = document.createElement("div");
      row.className = "party-row glass-sub flex items-center justify-between p-2.5 hover:bg-white/[0.08] cursor-pointer";
      row.style.borderRadius = "14px";
      row.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0 pr-2">
          ${iconHTML}
          <div class="min-w-0">
            <span class="font-semibold text-xs text-slate-100 truncate block leading-tight">${escapeHTML(b.name)}</span>
            <span class="text-[10.5px] text-slate-400 truncate block mt-0.5">${escapeHTML(memberText)} · ${pct}%</span>
          </div>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          <button type="button" class="bloc-edit-btn w-7 h-7 rounded-lg bg-white/[0.05] hover:bg-white/[0.15] text-slate-300 hover:text-white flex items-center justify-center transition-colors" title="${escapeHTML(hemiTr("hemicycle_edit_bloc", "Personnaliser le bloc"))}">
            <i class="bi bi-pencil text-[11px]"></i>
          </button>
          <span class="w-2.5 h-2.5 rounded-full" style="background:${b.color}; box-shadow:0 0 8px ${b.color}88;"></span>
          <span class="font-bold text-sm text-slate-50 tabular-nums w-6 text-right">${b.seats}</span>
        </div>`;

      row.querySelector(".bloc-edit-btn").addEventListener("click", (ev) => {
        ev.stopPropagation();
        openBlocEditor(b.id);
      });
      row.addEventListener("mouseenter", () => highlightGroup("bloc", b.id, b.seats, b.name));
      row.addEventListener("mouseleave", () => refreshSeatHighlighting());
      row.addEventListener("click", () => {
        _filterCoalitionPartyIds = b.members.map((m) => m.id);
        _selectedCoalitionKey = null;
        refreshCoalitionActiveStyles();
        refreshSeatHighlighting();
      });
      container.appendChild(row);
    });
    return;
  }

  // Parties mode
  const sorted = [...parties].sort((a, b) => b.seats - a.seats);
  sorted.forEach((p) => {
    const pct = ((p.seats / PARLIAMENT_CONFIG.TOTAL_SEATS) * 100).toFixed(1);
    const logoSrc = p.image || "";

    const row = document.createElement("div");
    row.className = "party-row glass-sub flex items-center justify-between p-2.5 hover:bg-white/[0.08] cursor-pointer";
    row.setAttribute("data-party", p.id);
    row.style.borderRadius = "14px";

    row.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0 pr-2">
        ${
          logoSrc
            ? `<div class="w-9 h-9 glass-tile p-1 flex items-center justify-center flex-shrink-0" style="border-radius:10px;"><img src="${logoSrc}" alt="${escapeHTML(p.name)}" class="w-full h-full object-contain" onerror="this.parentElement.style.display='none'"></div>`
            : `<span class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0" style="color:${p.color}">${escapeHTML(p.short.slice(0, 2))}</span>`
        }
        <div class="min-w-0">
          <span class="font-semibold text-xs text-slate-100 truncate block leading-tight">${escapeHTML(p.name)}</span>
          <span class="text-[10.5px] text-slate-400 tabular-nums truncate block mt-0.5">${escapeHTML(p.blocName)} · ${pct}%</span>
        </div>
      </div>
      <div class="flex items-center gap-2.5 flex-shrink-0">
        <span class="w-2.5 h-2.5 rounded-full" style="background:${p.color}; box-shadow:0 0 8px ${p.color}88;"></span>
        <span class="font-bold text-sm text-slate-50 tabular-nums w-6 text-right">${p.seats}</span>
      </div>`;

    row.addEventListener("mouseenter", () => highlightGroup("party", p.id, p.seats, p.short));
    row.addEventListener("mouseleave", () => refreshSeatHighlighting());
    row.addEventListener("click", () => {
      _filterCoalitionPartyIds = [p.id];
      _selectedCoalitionKey = null;
      refreshCoalitionActiveStyles();
      refreshSeatHighlighting();
    });
    container.appendChild(row);
  });
}

// ── Inline Bloc Customization ────────────────────────────────────
function openBlocEditor(blocId) {
  _editingBlocId = blocId;
  const panel = document.getElementById("bloc-editor-panel");
  const input = document.getElementById("bloc-edit-name");
  const disp = getBlocDisplay(blocId);
  if (input) input.value = disp.name;
  if (panel) panel.classList.remove("hidden");
}

function closeBlocEditor() {
  _editingBlocId = null;
  document.getElementById("bloc-editor-panel")?.classList.add("hidden");
}

function saveEditingBloc() {
  if (!_editingBlocId) return;
  const input = document.getElementById("bloc-edit-name");
  const val = input ? input.value.trim() : "";
  if (!_blocCustomizations[_editingBlocId]) _blocCustomizations[_editingBlocId] = {};
  _blocCustomizations[_editingBlocId].name = val;
  saveCustomizations();
  closeBlocEditor();
  updateParliament(false);
}

function resetEditingBloc() {
  if (!_editingBlocId) return;
  delete _blocCustomizations[_editingBlocId];
  saveCustomizations();
  closeBlocEditor();
  updateParliament(false);
}

// ── Coalitions & Interactive Pactometer ──────────────────────────
function refreshCoalitionActiveStyles() {
  document.querySelectorAll(".coalition-card").forEach((c) => {
    const k = c.getAttribute("data-coalition-key");
    c.classList.toggle("active-coalition", Boolean(_selectedCoalitionKey && k === _selectedCoalitionKey));
  });
}

function renderCoalitions(coalitions) {
  const grid = document.getElementById("coalitions-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const cardsToRender = [];

  // Custom Pactometer Coalition pinned first if defined and has valid seated parties
  if (_savedCustomCoalition && Array.isArray(_savedCustomCoalition.partyIds)) {
    const validMembers = _savedCustomCoalition.partyIds
      .map((id) => _lastComputed.parties.find((p) => p.id === id))
      .filter(Boolean);
    if (validMembers.length > 0) {
      const totalSeats = validMembers.reduce((sum, p) => sum + p.seats, 0);
      cardsToRender.push({
        key: "custom",
        name: _savedCustomCoalition.name || hemiTr("hemicycle_coalition_custom_default", "Ma coalition"),
        logo: _savedCustomCoalition.logo || "",
        parties: validMembers,
        totalSeats,
        isCustom: true,
      });
    }
  }

  coalitions.forEach((c, idx) => {
    const sig = getCoalitionCustomKey(c.parties);
    const cust = _coalitionCustomizations[sig] || {};
    const defaultTitle =
      c.parties.length === 1 ? c.parties[0].short : c.parties.map((p) => p.short).join(" + ");
    cardsToRender.push({
      key: `auto:${idx}`,
      sig,
      name: cust.name && cust.name.trim() ? cust.name.trim() : defaultTitle,
      logo: cust.logo || "",
      parties: c.parties,
      totalSeats: c.totalSeats,
      isCustom: false,
    });
  });

  if (cardsToRender.length === 0) {
    grid.innerHTML = `<div class="col-span-full glass-sub p-4 text-center text-xs text-slate-400">${hemiTr("hemicycle_no_coalition", "Aucune coalition compatible n'atteint les 109 sièges. Utilisez le pactomètre pour explorer d'autres alliances.")}</div>`;
    return;
  }

  const trSeatsUnit = hemiTr("hemicycle_seats_unit", "sièges");
  const trMajAbs = hemiTr("hemicycle_coalition_majority", "Majorité absolue");

  cardsToRender.forEach((c) => {
    const card = document.createElement("div");
    const partyIds = c.parties.map((p) => p.id);
    const isMajority = c.totalSeats >= PARLIAMENT_CONFIG.MAJORITY;
    card.className = `coalition-card glass-sub p-4 flex flex-col justify-between gap-3 ${
      _selectedCoalitionKey === c.key ? "active-coalition" : ""
    }`;
    card.setAttribute("data-coalition-key", c.key);

    const barSegments = c.parties
      .map((p) => {
        const w = ((p.seats / Math.max(1, c.totalSeats)) * 100).toFixed(1);
        const col = _viewMode === "blocs" ? p.blocColor : p.color;
        return `<div style="width:${w}%;background-color:${col};" class="h-full" title="${escapeHTML(p.short)} (${p.seats})"></div>`;
      })
      .join("");

    const memberBadges = c.parties
      .map((p) => {
        const logo = p.image
          ? `<span class="w-4 h-4 glass-tile glass-tile-sm p-0.5 flex items-center justify-center flex-shrink-0"><img src="${p.image}" alt="${escapeHTML(p.short)}" class="w-full h-full object-contain"></span>`
          : "";
        return `
          <div class="inline-flex items-center gap-1.5 bg-white/[0.06] border border-white/10 px-2 py-0.5 rounded-full">
            ${logo}
            <span class="font-medium text-[11px] text-slate-100 leading-none">${escapeHTML(p.short)}</span>
            <span class="text-[10px] font-semibold text-slate-400 tabular-nums">${p.seats}</span>
          </div>`;
      })
      .join("");

    const logoBlock = c.logo
      ? `<div class="w-7 h-7 glass-tile p-0.5 flex items-center justify-center flex-shrink-0" style="border-radius:8px;"><img src="${c.logo}" alt="${escapeHTML(c.name)}" class="w-full h-full object-contain"></div>`
      : "";

    const diffTxt = isMajority
      ? `+${c.totalSeats - PARLIAMENT_CONFIG.MAJORITY}`
      : `${c.totalSeats - PARLIAMENT_CONFIG.MAJORITY}`;

    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2 mb-2.5">
          <div class="flex items-center gap-2 min-w-0">
            ${logoBlock}
            <div class="min-w-0">
              <div class="text-xs font-semibold text-slate-100 truncate leading-tight">${escapeHTML(c.name)}</div>
              <div class="text-[10px] ${isMajority ? "text-emerald-300/90" : "text-amber-300/90"} leading-tight mt-0.5">${isMajority ? trMajAbs : hemiTr("hemicycle_coalition_custom_default", "Ma coalition")}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 flex-shrink-0">
            <span class="text-xs font-bold ${isMajority ? "text-emerald-300" : "text-amber-300"} tabular-nums whitespace-nowrap">${c.totalSeats} ${trSeatsUnit} <span class="text-[10.5px] font-normal text-slate-400">(${diffTxt})</span></span>
            <button type="button" class="coalition-edit-btn w-6 h-6 rounded-md bg-white/[0.05] hover:bg-white/[0.15] text-slate-400 hover:text-white flex items-center justify-center transition-colors" title="${escapeHTML(hemiTr("hemicycle_edit_coalition", "Renommer / logo"))}">
              <i class="bi bi-pencil text-[10px]"></i>
            </button>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">${memberBadges}</div>
      </div>
      <div class="w-full bg-white/10 h-2 rounded-full overflow-hidden flex bar-shadow">${barSegments}</div>`;

    card.querySelector(".coalition-edit-btn").addEventListener("click", (ev) => {
      ev.stopPropagation();
      openCoalitionEditor(c);
    });

    card.addEventListener("click", () => {
      if (_selectedCoalitionKey === c.key) {
        resetCoalitionFilter();
        return;
      }
      _selectedCoalitionKey = c.key;
      _filterCoalitionPartyIds = partyIds;
      refreshCoalitionActiveStyles();
      refreshSeatHighlighting();
    });

    grid.appendChild(card);
  });
}

function openCoalitionEditor(coalitionObj) {
  _editingCoalitionKey = coalitionObj.key;
  const panel = document.getElementById("coalition-editor-panel");
  const input = document.getElementById("coalition-edit-name");
  if (input) input.value = coalitionObj.name || "";
  if (panel) {
    panel.dataset.sig = coalitionObj.sig || "";
    panel.classList.remove("hidden");
  }
}

function closeCoalitionEditor() {
  _editingCoalitionKey = null;
  document.getElementById("coalition-editor-panel")?.classList.add("hidden");
}

function saveEditingCoalition() {
  if (!_editingCoalitionKey) return;
  const panel = document.getElementById("coalition-editor-panel");
  const input = document.getElementById("coalition-edit-name");
  const val = input ? input.value.trim() : "";

  if (_editingCoalitionKey === "custom" && _savedCustomCoalition) {
    _savedCustomCoalition.name = val || hemiTr("hemicycle_coalition_custom_default", "Ma coalition");
  } else {
    const sig = panel?.dataset.sig;
    if (sig) {
      if (!_coalitionCustomizations[sig]) _coalitionCustomizations[sig] = {};
      _coalitionCustomizations[sig].name = val;
    }
  }
  saveCustomizations();
  closeCoalitionEditor();
  renderCoalitions(_lastComputed.coalitions);
  refreshSeatHighlighting();
}

function resetEditingCoalition() {
  if (!_editingCoalitionKey) return;
  const panel = document.getElementById("coalition-editor-panel");
  if (_editingCoalitionKey === "custom") {
    _savedCustomCoalition = null;
    if (_selectedCoalitionKey === "custom") resetCoalitionFilter();
  } else {
    const sig = panel?.dataset.sig;
    if (sig) delete _coalitionCustomizations[sig];
  }
  saveCustomizations();
  closeCoalitionEditor();
  renderCoalitions(_lastComputed.coalitions);
  refreshSeatHighlighting();
}

function togglePactometer() {
  _pactometerOpen = !_pactometerOpen;
  const panel = document.getElementById("pactometer-panel");
  const lbl = document.getElementById("pactometer-toggle-label");
  if (panel) panel.classList.toggle("hidden", !_pactometerOpen);
  if (lbl) {
    lbl.textContent = _pactometerOpen
      ? hemiTr("hemicycle_pactometer_close", "Fermer le pactomètre")
      : hemiTr("hemicycle_pactometer_open", "Composer une coalition");
  }
  if (_pactometerOpen) {
    if (_pactDraftPartyIds.length === 0 && _savedCustomCoalition) {
      _pactDraftPartyIds = [..._savedCustomCoalition.partyIds];
      _pactDraftName = _savedCustomCoalition.name || "";
      _pactDraftLogo = _savedCustomCoalition.logo || "";
    }
    const nameInput = document.getElementById("pact-name-input");
    if (nameInput) nameInput.value = _pactDraftName;
    document.getElementById("pact-logo-clear")?.classList.toggle("hidden", !_pactDraftLogo);
    renderPactometerChips();
  }
}

function clearPactLogo() {
  _pactDraftLogo = "";
  document.getElementById("pact-logo-clear")?.classList.add("hidden");
}

function renderPactometerChips() {
  const chipsEl = document.getElementById("pact-chips-grid");
  const barEl = document.getElementById("pact-progress-bar");
  const statusEl = document.getElementById("pact-status-text");
  const warnEl = document.getElementById("pact-compat-badge");
  if (!chipsEl) return;

  const validSet = new Set(_lastComputed.parties.map((p) => p.id));
  _pactDraftPartyIds = _pactDraftPartyIds.filter((id) => validSet.has(id));

  chipsEl.innerHTML = "";
  if (_viewMode === "blocs") {
    _lastComputed.blocs.forEach((b) => {
      const memberIds = b.members.map((m) => m.id);
      const isSelected = memberIds.every((id) => _pactDraftPartyIds.includes(id));
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `pact-chip glass-sub px-3 py-1.5 rounded-full inline-flex items-center gap-2 text-xs ${isSelected ? "selected" : ""}`;
      chip.innerHTML = `
        <span class="w-2.5 h-2.5 rounded-full" style="background:${b.color};"></span>
        <span class="font-medium text-slate-100">${escapeHTML(b.name)}</span>
        <span class="text-[11px] font-bold text-slate-400 tabular-nums">${b.seats}</span>`;
      chip.addEventListener("click", () => {
        if (isSelected) {
          _pactDraftPartyIds = _pactDraftPartyIds.filter((id) => !memberIds.includes(id));
        } else {
          const next = new Set([..._pactDraftPartyIds, ...memberIds]);
          _pactDraftPartyIds = Array.from(next);
        }
        renderPactometerChips();
      });
      chipsEl.appendChild(chip);
    });
  } else {
    [..._lastComputed.parties]
      .sort((a, b) => b.seats - a.seats)
      .forEach((p) => {
        const isSelected = _pactDraftPartyIds.includes(p.id);
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `pact-chip glass-sub px-3 py-1.5 rounded-full inline-flex items-center gap-2 text-xs ${isSelected ? "selected" : ""}`;
        const logo = p.image
          ? `<span class="w-4 h-4 glass-tile glass-tile-sm p-0.5 flex items-center justify-center"><img src="${p.image}" alt="" class="w-full h-full object-contain"></span>`
          : "";
        chip.innerHTML = `
          ${logo}
          <span class="w-2 h-2 rounded-full" style="background:${p.color};"></span>
          <span class="font-medium text-slate-100">${escapeHTML(p.short)}</span>
          <span class="text-[11px] font-bold text-slate-400 tabular-nums">${p.seats}</span>`;
        chip.addEventListener("click", () => {
          if (isSelected) {
            _pactDraftPartyIds = _pactDraftPartyIds.filter((id) => id !== p.id);
          } else {
            _pactDraftPartyIds.push(p.id);
          }
          renderPactometerChips();
        });
        chipsEl.appendChild(chip);
      });
  }

  const chosen = _pactDraftPartyIds
    .map((id) => _lastComputed.parties.find((p) => p.id === id))
    .filter(Boolean);
  const totalSeats = chosen.reduce((s, p) => s + p.seats, 0);

  let incompatible = false;
  for (let i = 0; i < chosen.length; i++) {
    for (let j = i + 1; j < chosen.length; j++) {
      if (!areCompatible(chosen[i].id, chosen[j].id)) {
        incompatible = true;
        break;
      }
    }
    if (incompatible) break;
  }

  if (barEl) {
    barEl.style.width = `${Math.min(100, (totalSeats / PARLIAMENT_CONFIG.TOTAL_SEATS) * 100)}%`;
    barEl.innerHTML = chosen
      .map((p) => {
        const w = totalSeats > 0 ? ((p.seats / totalSeats) * 100).toFixed(1) : 0;
        const col = _viewMode === "blocs" ? p.blocColor : p.color;
        return `<div style="width:${w}%;background:${col};" class="h-full"></div>`;
      })
      .join("");
  }

  if (statusEl) {
    if (totalSeats >= PARLIAMENT_CONFIG.MAJORITY) {
      statusEl.innerHTML = `<span class="text-emerald-300 font-semibold">${escapeHTML(hemiTr("hemicycle_coalition_majority_reached", "Majorité atteinte ({n} / 217)").replace("{n}", totalSeats))}</span>`;
    } else {
      const rem = PARLIAMENT_CONFIG.MAJORITY - totalSeats;
      statusEl.textContent = `${totalSeats} / 217 · ${hemiTr("hemicycle_coalition_need_more", "Encore {n} sièges pour la majorité").replace("{n}", rem)}`;
    }
  }

  if (warnEl) {
    if (incompatible) {
      warnEl.textContent = hemiTr("hemicycle_coalition_warning", "Alliance idéologiquement incompatible");
      warnEl.classList.remove("hidden");
    } else {
      warnEl.classList.add("hidden");
    }
  }
}

function applyPactometerCoalition() {
  if (_pactDraftPartyIds.length === 0) return;
  const nameInput = document.getElementById("pact-name-input");
  const typedName = nameInput ? nameInput.value.trim() : "";
  const defaultTitle =
    typedName ||
    (_pactDraftPartyIds.length === 1
      ? (_lastComputed.parties.find((p) => p.id === _pactDraftPartyIds[0]) || {}).short
      : hemiTr("hemicycle_coalition_custom_default", "Ma coalition"));

  _savedCustomCoalition = {
    partyIds: [..._pactDraftPartyIds],
    name: defaultTitle,
    logo: _pactDraftLogo || "",
  };
  _pactDraftName = defaultTitle;
  saveCustomizations();

  _selectedCoalitionKey = "custom";
  _filterCoalitionPartyIds = [..._pactDraftPartyIds];
  renderCoalitions(_lastComputed.coalitions);
  refreshCoalitionActiveStyles();
  refreshSeatHighlighting();
}

// ── 7 Progressive Priority Sliders ───────────────────────────────
function getHemiWeightMeta(num) {
  const v = Number.isFinite(num) ? num : 1;
  if (v < 0.05) {
    return {
      label: hemiTr("hemicycle_priority_ignored", "Ignoré"),
      textClass: "text-slate-500",
      fillClass: "level-low",
    };
  }
  if (v < 0.75) {
    return { label: hemiTr("weight_low", "Faible"), textClass: "text-slate-400", fillClass: "level-low" };
  }
  if (v <= 1.25) {
    return { label: hemiTr("weight_normal", "Normal"), textClass: "text-slate-200", fillClass: "" };
  }
  if (v <= 1.6) {
    return { label: hemiTr("weight_high", "Important"), textClass: "text-rose-200", fillClass: "level-high" };
  }
  return {
    label: hemiTr("weight_priority", "Prioritaire"),
    textClass: "text-rose-300 font-semibold",
    fillClass: "level-high",
  };
}

function renderPrioritiesSelector() {
  const container = document.getElementById("priorities-container");
  if (!container) return;
  container.innerHTML = "";

  const axesKeys = typeof axes !== "undefined" ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];

  axesKeys.forEach((axId) => {
    const axConfig =
      typeof axesConfig !== "undefined" && axesConfig[axId]
        ? axesConfig[axId]
        : { name: axId, leftLabel: "", rightLabel: "" };
    const currentNum = Math.min(1.9, Math.max(0, Number(_axisWeights[axId] ?? 1.0)));
    const pct = Math.round((currentNum / 1.9) * 100);
    const info = getHemiWeightMeta(currentNum);

    const axName = hemiTr("ax_" + axId, axConfig.name);
    const axLeft = hemiTr("ax_" + axId + "_left", axConfig.leftLabel);
    const axRight = hemiTr("ax_" + axId + "_right", axConfig.rightLabel);

    const block = document.createElement("div");
    block.innerHTML = `
      <div class="flex items-center justify-between gap-3 mb-2">
        <div class="min-w-0">
          <label for="hemi-weight-${axId}" class="text-sm font-semibold text-slate-100 block leading-tight">${escapeHTML(axName)}</label>
          <span class="text-[11px] text-slate-400 truncate block">${escapeHTML(axLeft)} · ${escapeHTML(axRight)}</span>
        </div>
        <span id="hemi-weight-val-${axId}" class="text-xs font-medium ${info.textClass} flex-shrink-0 transition-colors">${escapeHTML(info.label)}</span>
      </div>
      <div class="tv-prog-wrap">
        <input type="range" id="hemi-weight-${axId}" min="0" max="1.9" step="0.05" value="${currentNum.toFixed(2)}" class="tv-prog-input" />
        <div class="tv-prog-track">
          <div class="tv-prog-center-mark" style="left:52.6%;"></div>
          <div id="hemi-weight-fill-${axId}" class="tv-prog-fill ${info.fillClass}" style="width:${pct}%"></div>
          <div id="hemi-weight-thumb-${axId}" class="tv-prog-thumb" style="left:${pct}%"></div>
        </div>
      </div>`;

    const input = block.querySelector(`#hemi-weight-${axId}`);
    input.addEventListener("input", () => {
      const val = parseFloat(input.value);
      _axisWeights[axId] = val;
      const clamped = Math.min(1.9, Math.max(0, val));
      const newPct = Math.round((clamped / 1.9) * 100);
      const newInfo = getHemiWeightMeta(clamped);
      const fill = document.getElementById(`hemi-weight-fill-${axId}`);
      const thumb = document.getElementById(`hemi-weight-thumb-${axId}`);
      const lbl = document.getElementById(`hemi-weight-val-${axId}`);
      if (fill) {
        fill.style.width = `${newPct}%`;
        fill.className = `tv-prog-fill ${newInfo.fillClass}`;
      }
      if (thumb) thumb.style.left = `${newPct}%`;
      if (lbl) {
        lbl.textContent = newInfo.label;
        lbl.className = `text-xs font-medium flex-shrink-0 transition-colors ${newInfo.textClass}`;
      }
      updateParliament(false);
    });

    container.appendChild(block);
  });
}

function resetAxisWeights() {
  Object.keys(_axisWeights).forEach((k) => {
    _axisWeights[k] = 1.0;
  });
  try {
    sessionStorage.removeItem("tv_axis_weights");
  } catch (e) {
    // ignore
  }
  updateParliament(true);
}

function renderOutdatedParliamentState() {
  const container = document.getElementById("hemicycle-container");
  if (!container) return;
  container.innerHTML = `
    <div class="glass-card glass-card-ruby p-8 sm:p-12 text-center max-w-lg mx-auto mt-6">
      <h2 class="text-2xl font-bold text-slate-50 mb-2.5" data-tv="share_outdated_title">${hemiTr("share_outdated_title", "Lien de partage obsolète")}</h2>
      <p class="text-sm text-slate-300 mb-7 leading-relaxed" data-tv="share_outdated_body">
        ${hemiTr("share_outdated_body", "Ce lien utilise un ancien format qui n'est plus à jour. Vous pouvez refaire le test pour obtenir un nouveau lien de partage.")}
      </p>
      <a href="instructions.html" class="btn-crimson px-7 py-3 text-sm" data-tv="results_no_data_cta">${hemiTr("results_no_data_cta", "Commencer le test")}</a>
    </div>`;
}

function renderEmptyParliamentState() {
  const container = document.getElementById("hemicycle-container");
  if (!container) return;
  container.innerHTML = `
    <div class="glass-card glass-card-ruby p-8 sm:p-12 text-center max-w-lg mx-auto mt-6">
      <h2 class="text-2xl font-bold text-slate-50 mb-2.5" data-tv="results_no_data_title">${hemiTr("results_no_data_title", "Aucun résultat trouvé")}</h2>
      <p class="text-sm text-slate-300 mb-7 leading-relaxed" data-tv="hemicycle_empty_body">
        ${hemiTr("hemicycle_empty_body", "Vous n'avez pas encore passé le quiz. Répondez au questionnaire pour générer la composition de votre parlement.")}
      </p>
      <a href="instructions.html" class="btn-crimson px-7 py-3 text-sm" data-tv="results_no_data_cta">${hemiTr("results_no_data_cta", "Commencer le test")}</a>
    </div>`;
}

function updateLeadSummary(parties, blocs, rulesInfo) {
  const leadBox = document.getElementById("parliament-lead-box");
  if (!leadBox || parties.length === 0) return;

  const isEn = getLangSafe() === "en";
  const topParty = parties.reduce((prev, curr) => (curr.seats > prev.seats ? curr : prev), parties[0]);
  const topBloc = blocs.reduce((prev, curr) => (curr.seats > prev.seats ? curr : prev), blocs[0]);

  const notes = [];
  if (rulesInfo.rejectsOpposition) {
    notes.push(
      isEn
        ? "without parliamentary opposition based on your institutional choices"
        : "sans opposition parlementaire selon vos choix institutionnels",
    );
  } else if (rulesInfo.oppSeats > 0) {
    notes.push(
      isEn
        ? `including ${rulesInfo.oppSeats} opposition seats`
        : `dont ${rulesInfo.oppSeats} sièges d'opposition`,
    );
  }
  if (rulesInfo.banIslamists) {
    notes.push(isEn ? "Islamist parties excluded" : "partis islamistes exclus");
  }
  if (rulesInfo.ban2011Parties) {
    notes.push(isEn ? "2011–2021 ruling parties excluded" : "partis de 2011–2021 exclus");
  }

  const ruleSuffix = notes.length > 0 ? ` (${notes.join(" · ")})` : "";
  const majorityNeed =
    topParty.seats >= PARLIAMENT_CONFIG.MAJORITY
      ? isEn
        ? "holding an absolute majority alone"
        : "détenant la majorité absolue seul"
      : isEn
      ? "requiring a coalition to reach 109 seats"
      : "nécessitant une coalition pour atteindre 109 sièges";

  if (isEn) {
    leadBox.innerHTML = `<strong class="text-slate-50">${escapeHTML(topParty.name)}</strong> (${escapeHTML(topBloc.name)}) leads with <strong class="text-rose-300 tabular-nums">${topParty.seats} seats</strong>${escapeHTML(ruleSuffix)}, ${majorityNeed}.`;
  } else {
    leadBox.innerHTML = `<strong class="text-slate-50">${escapeHTML(topParty.name)}</strong> (${escapeHTML(topBloc.name)}) arrive en tête avec <strong class="text-rose-300 tabular-nums">${topParty.seats} sièges</strong>${escapeHTML(ruleSuffix)}, ${majorityNeed}.`;
  }
}

function updateParliament(rerenderSliders = true) {
  if (!_currentPayload) return;

  const { parties, blocs, rulesInfo } = computeRealisticParliament(_currentPayload);
  const coalitions = findCoalitions(parties);
  _lastComputed = { parties, blocs, coalitions, rulesInfo };

  // Keep active coalition synchronized when seats shift
  const activeC = getActiveCoalitionForDisplay();
  _filterCoalitionPartyIds = activeC ? activeC.parties.map((p) => p.id) : [];

  window._parliamentParties = parties;
  window._parliamentBlocs = blocs;
  window._parliamentCoalitions = coalitions;
  window._hemicycleViewMode = _viewMode;
  window._getActiveHemicycleCoalition = getActiveCoalitionForDisplay;
  window._buildHemicycleDotsLayout = buildHemicycleDotsLayout;

  renderHemicycleSVG(parties, blocs);
  renderGroupsList(parties, blocs);
  renderCoalitions(coalitions);
  if (_pactometerOpen) renderPactometerChips();
  if (rerenderSliders) renderPrioritiesSelector();
  updateLeadSummary(parties, blocs, rulesInfo);
}

function bindFileInputs() {
  document.getElementById("bloc-edit-logo-file")?.addEventListener("change", (ev) => {
    const file = ev.target.files?.[0];
    if (!file || !_editingBlocId) return;
    resizeLogoFileToDataURL(file, (dataUrl) => {
      if (!_blocCustomizations[_editingBlocId]) _blocCustomizations[_editingBlocId] = {};
      _blocCustomizations[_editingBlocId].logo = dataUrl;
      saveCustomizations();
      updateParliament(false);
    });
    ev.target.value = "";
  });

  document.getElementById("pact-logo-file")?.addEventListener("change", (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    resizeLogoFileToDataURL(file, (dataUrl) => {
      _pactDraftLogo = dataUrl;
      document.getElementById("pact-logo-clear")?.classList.remove("hidden");
    });
    ev.target.value = "";
  });

  document.getElementById("coalition-edit-logo-file")?.addEventListener("change", (ev) => {
    const file = ev.target.files?.[0];
    if (!file || !_editingCoalitionKey) return;
    const panel = document.getElementById("coalition-editor-panel");
    resizeLogoFileToDataURL(file, (dataUrl) => {
      if (_editingCoalitionKey === "custom" && _savedCustomCoalition) {
        _savedCustomCoalition.logo = dataUrl;
      } else {
        const sig = panel?.dataset.sig;
        if (sig) {
          if (!_coalitionCustomizations[sig]) _coalitionCustomizations[sig] = {};
          _coalitionCustomizations[sig].logo = dataUrl;
        }
      }
      saveCustomizations();
      renderCoalitions(_lastComputed.coalitions);
    });
    ev.target.value = "";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadCustomizations();

  try {
    const rawW = sessionStorage.getItem("tv_axis_weights");
    if (rawW) {
      const parsed = JSON.parse(rawW);
      Object.keys(_axisWeights).forEach((ax) => {
        if (parsed[ax] !== undefined && Number.isFinite(Number(parsed[ax]))) {
          _axisWeights[ax] = Number(parsed[ax]);
        }
      });
    }
  } catch (e) {
    // ignore
  }

  const currentParams = window.location.search + window.location.hash;
  const backBtn = document.getElementById("nav-back-results");
  if (backBtn && currentParams) backBtn.href = "results.html" + currentParams;

  _currentPayload = loadParliamentResultData();
  if (_currentPayload && _currentPayload.outdated) {
    renderOutdatedParliamentState();
    return;
  }
  if (!_currentPayload) {
    renderEmptyParliamentState();
    return;
  }

  bindFileInputs();
  updateParliament(true);
});

document.addEventListener("tv:langchange", () => {
  if (_currentPayload && _currentPayload.axes) {
    updateParliament(true);
  }
});
