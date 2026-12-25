// ════════════════════════════════════════════════
// UTILITAIRES
// ════════════════════════════════════════════════

function getParam(v) {
    for (const p of window.location.search.substring(1).split("&")) {
        const eqIdx = p.indexOf("=");
        const k = eqIdx === -1 ? p : p.substring(0, eqIdx);
        const val = eqIdx === -1 ? "" : p.substring(eqIdx + 1);
        if (decodeURIComponent(k) === v) return decodeURIComponent(val || "");
    }
    return null;
}

function parseAnswers(s) {
    if (!s) return {};
    if (typeof s === 'object' && s !== null) return s;
    const m = {};
    s.split(',').forEach(p => { 
        const [k,v] = p.split(':'); 
        if (k && v !== undefined) m[k] = parseFloat(v); 
    });
    return m;
}

function pctToVector(l, r) { 
    return r - l; 
}

function cosineSimilarity(vecA, vecB, weights) {
    let dot = 0, magA = 0, magB = 0;
    for (const k in vecA) {
        const rawW = weights ? weights[k] : undefined;
        const w = (rawW !== undefined && rawW !== null && rawW !== "" && typeof rawW !== "boolean" && Number.isFinite(Number(rawW))) ? Number(rawW) : 1;
        const a = vecA[k]*w, b = vecB[k]*w;
        dot += a*b; magA += a*a; magB += b*b;
    }
    if (!magA || !magB) return 0;
    return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

const POPULISM_DISPLAY_THRESHOLD = 50;

function getQuestionsList(qm) {
    if (Array.isArray(qm)) return qm;
    return (typeof questions !== 'undefined' && Array.isArray(questions)) ? questions : [];
}

function getDuelsList(duels) {
    if (Array.isArray(duels)) return duels;
    return (typeof TV_DUELS !== 'undefined' && Array.isArray(TV_DUELS)) ? TV_DUELS : [];
}

function computeParticipationStatus(ans, duelChoices, qm, duels) {
    const qList = getQuestionsList(qm);
    const dList = getDuelsList(duels);
    const answers = (ans && typeof ans === 'object') ? ans : {};
    const dChoices = (duelChoices && typeof duelChoices === 'object') ? duelChoices : {};

    const w1 = qList.filter(q => q.category !== 'contextual');
    const w2 = qList.filter(q => q.category === 'contextual');

    let w1Count = 0;
    for (let i = 0; i < w1.length; i++) {
        if (answers[w1[i].id] !== undefined) w1Count++;
    }
    let w2Count = 0;
    for (let i = 0; i < w2.length; i++) {
        if (answers[w2[i].id] !== undefined) w2Count++;
    }
    let duelsCount = 0;
    for (let i = 0; i < dList.length; i++) {
        if (dChoices[dList[i].id] !== undefined) duelsCount++;
    }

    const wave1Done = w1.length > 0 && w1Count >= w1.length;
    const wave2Done = w2.length > 0 && w2Count >= w2.length;
    const duelsDone = dList.length > 0 && duelsCount >= dList.length;

    return {
        wave1Total: w1.length,
        wave1Count: w1Count,
        wave1Done: wave1Done,
        wave2Total: w2.length,
        wave2Count: w2Count,
        wave2Done: wave2Done,
        duelsTotal: dList.length,
        duelsCount: duelsCount,
        duelsDone: duelsDone,
        allDone: wave1Done && wave2Done && duelsDone
    };
}

function isWave2Complete(ans, stages, qm) {
    if (stages && typeof stages.wave2Done === 'boolean') {
        return stages.wave2Done;
    }
    const qList = getQuestionsList(qm);
    const w2 = qList.filter(q => q.category === 'contextual');
    if (w2.length === 0) return true;
    const answers = (ans && typeof ans === 'object') ? ans : {};
    let count = 0;
    for (let i = 0; i < w2.length; i++) {
        if (answers[w2[i].id] !== undefined) count++;
    }
    return count >= w2.length;
}

function evaluateVetoRule(answers, qId, rule) {
    if (!rule || !answers || answers[qId] === undefined) return false;
    const v = answers[qId];
    return (rule.type === 'greater' && v > rule.val) || (rule.type === 'less' && v < rule.val);
}

function evaluateBoostRule(answers, qId, rule) {
    if (!rule || !answers || answers[qId] === undefined) return false;
    const v = answers[qId];
    return (rule.type === 'greater' && v > rule.val) || (rule.type === 'less' && v < rule.val);
}

function calculatePopulismScore(ans, qm) {
    const qList = getQuestionsList(qm);
    if (!ans || !qList.length) return 0;
    let coreNum = 0, coreDen = 0;
    let illibNum = 0, illibDen = 0;
    qList.forEach(q => {
        const p = q.populism;
        if (!p || ans[q.id] === undefined) return;
        const w = p.weight || 1;
        const val = ans[q.id] > 0 ? ans[q.id] : 0;
        if (p.role === 'core') {
            coreDen += w;
            coreNum += val * w;
        } else if (p.role === 'illiberal') {
            illibDen += w;
            illibNum += val * w;
        }
    });
    const core = coreDen > 0 ? coreNum / coreDen : 0;
    const illib = illibDen > 0 ? illibNum / illibDen : 0;
    if (!coreDen && !illibDen) return 0;
    return Math.max(0, Math.min(100, Math.round(100 * (0.35 * core + 0.15 * illib + 0.50 * Math.sqrt(core * illib)))));
}

function getEffectivePopulism(ans, stages, qm) {
    const ready = isWave2Complete(ans, stages, qm);
    if (!ready) return { ready: false, score: 0 };
    return { ready: true, score: calculatePopulismScore(ans, qm) };
}

function computeProfileFromAnswers(ans, duelChoices, qm, duels) {
    const qList = getQuestionsList(qm);
    const dList = getDuelsList(duels);
    const axesKeys = (typeof axes !== 'undefined') ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];
    const answers = (ans && typeof ans === 'object') ? ans : {};
    const dChoices = (duelChoices && typeof duelChoices === 'object') ? duelChoices : {};

    const resAxes = {};
    axesKeys.forEach(ax => { resAxes[ax] = { s: 0, n: 0, m: 0 }; });
    const specialIcons = [];

    qList.forEach(q => {
        if (!q || !q.id || answers[q.id] === undefined) return;
        const mult = answers[q.id];
        const eff = q.effect || {};
        const asym = q.asymmetry;
        let scale = 1.0;
        if (asym && typeof asym === 'object') {
            if (mult > 0) scale = typeof asym.pos === 'number' ? asym.pos : 1.0;
            else if (mult < 0) scale = typeof asym.neg === 'number' ? asym.neg : 1.0;
            else {
                const kp = typeof asym.pos === 'number' ? asym.pos : 1.0;
                const kn = typeof asym.neg === 'number' ? asym.neg : 1.0;
                scale = (kp + kn) / 2;
            }
        }
        axesKeys.forEach(ax => {
            const p = (eff[ax] || 0) * scale;
            resAxes[ax].m += Math.abs(p);
            if (mult === 0.0) {
                resAxes[ax].n += Math.abs(p);
            } else {
                resAxes[ax].s += mult * p;
            }
        });
        if (q.special) {
            let triggersSpecial = false;
            if (typeof q.specialExact === 'number') {
                triggersSpecial = mult === q.specialExact;
            } else if (q.specialOnDisagree) {
                triggersSpecial = mult < 0;
            } else {
                triggersSpecial = mult > 0;
            }
            if (triggersSpecial && !specialIcons.includes(q.special)) {
                specialIcons.push(q.special);
            }
        }
    });

    dList.forEach(d => {
        const chosenId = dChoices[d.id];
        if (chosenId && chosenId !== 'neutral' && !specialIcons.includes(chosenId)) {
            specialIcons.push(chosenId);
        }
    });

    const normalizedIcons = (typeof window !== 'undefined' && typeof window.normalizeSpecialIcons === 'function')
        ? window.normalizeSpecialIcons(specialIcons)
        : specialIcons;

    return {
        axes: resAxes,
        icons: normalizedIcons,
        duelChoices: dChoices,
        stages: computeParticipationStatus(answers, dChoices, qList, dList)
    };
}

function getEntityRangeVector(party, popReadyOrStages) {
    if (!party) return {};
    const useFull = typeof popReadyOrStages === 'boolean'
        ? popReadyOrStages
        : Boolean(popReadyOrStages && popReadyOrStages.wave2Done);
    if (!useFull && party.range_vector_w1) return party.range_vector_w1;
    return party.range_vector || {};
}

function getEntityVector(personality, popReadyOrStages) {
    if (!personality) return {};
    const useFull = typeof popReadyOrStages === 'boolean'
        ? popReadyOrStages
        : Boolean(popReadyOrStages && popReadyOrStages.wave2Done);
    if (!useFull && personality.vector_w1) return personality.vector_w1;
    return personality.vector || {};
}

function inferDuelChoicesFromIcons(icons, duels) {
    const dList = getDuelsList(duels);
    const out = {};
    if (!Array.isArray(icons) || !dList.length) return out;
    const set = new Set(icons);
    dList.forEach(d => {
        if (set.has(d.left.id)) out[d.id] = d.left.id;
        else if (set.has(d.right.id)) out[d.id] = d.right.id;
    });
    return out;
}

function getQuestionVersion(q) {
    return (q && typeof q.version === 'number' && Number.isFinite(q.version) && q.version >= 1)
        ? Math.floor(q.version)
        : 1;
}

function getQuestionSchemaVersions(qm) {
    const qList = getQuestionsList(qm);
    const out = {};
    for (let i = 0; i < qList.length; i++) {
        const q = qList[i];
        if (q && q.id) out[q.id] = getQuestionVersion(q);
    }
    return out;
}

function reconcileAnswersWithSchema(ans, savedVersions, qm, opts) {
    const qList = getQuestionsList(qm);
    const rawAnswers = (ans && typeof ans === 'object') ? ans : {};
    const versionsIn = (savedVersions && typeof savedVersions === 'object') ? savedVersions : null;
    const options = (opts && typeof opts === 'object') ? opts : {};

    const qById = new Map();
    for (let i = 0; i < qList.length; i++) {
        const q = qList[i];
        if (q && q.id) qById.set(q.id, q);
    }

    const cleanAnswers = {};
    const cleanVersions = {};
    const outdatedIds = [];
    const removedIds = [];
    let rawW2Count = 0;
    let outdatedW2Count = 0;

    Object.keys(rawAnswers).forEach(qId => {
        const val = rawAnswers[qId];
        if (val === undefined || val === null || val === "" || typeof val === "boolean" || !Number.isFinite(Number(val))) return;
        const q = qById.get(qId);
        if (!q) {
            removedIds.push(qId);
            return;
        }
        if (q.category === 'contextual') rawW2Count++;
        const currentVer = getQuestionVersion(q);
        const savedVer = (versionsIn && typeof versionsIn[qId] === 'number' && Number.isFinite(versionsIn[qId]))
            ? Math.floor(versionsIn[qId])
            : 1;
        if (savedVer < currentVer) {
            outdatedIds.push(qId);
            if (q.category === 'contextual') outdatedW2Count++;
            return;
        }
        cleanAnswers[qId] = Number(val);
        cleanVersions[qId] = currentVer;
    });

    const w1 = qList.filter(q => q && q.category !== 'contextual');
    const w2 = qList.filter(q => q && q.category === 'contextual');
    const missingW1Ids = w1.filter(q => cleanAnswers[q.id] === undefined).map(q => q.id);
    const missingW2Ids = w2.filter(q => cleanAnswers[q.id] === undefined).map(q => q.id);

    const wave2Relevant = Boolean(options.wave2CompletedHint || rawW2Count > 0 || outdatedW2Count > 0);
    const pendingW2Ids = wave2Relevant
        ? missingW2Ids
        : [];
    const updateCount = missingW1Ids.length + pendingW2Ids.length;

    let nextStep = 'main';
    if (missingW1Ids.length > 0) nextStep = 'main';
    else if (pendingW2Ids.length > 0) nextStep = 'context';

    return {
        answers: cleanAnswers,
        questionVersions: cleanVersions,
        outdatedIds: outdatedIds,
        removedIds: removedIds,
        missingW1Ids: missingW1Ids,
        missingW2Ids: missingW2Ids,
        pendingW2Ids: pendingW2Ids,
        validCount: Object.keys(cleanAnswers).length,
        updateCount: updateCount,
        nextStep: nextStep,
        needsUpdate: updateCount > 0
    };
}

function normalizeStoredProfile(parsed, qm, duels) {
    if (!parsed || typeof parsed !== 'object' || !parsed.axes) return null;
    const qList = getQuestionsList(qm);
    const dList = getDuelsList(duels);
    const rawAnswers = (parsed.answers && typeof parsed.answers === 'object') ? parsed.answers : {};
    const rawIcons = Array.isArray(parsed.icons) ? parsed.icons.slice() : [];
    const duelChoices = (parsed.duelChoices && typeof parsed.duelChoices === 'object')
        ? Object.assign({}, parsed.duelChoices)
        : inferDuelChoicesFromIcons(rawIcons, dList);

    const wave2Hint = Boolean(parsed.stages && parsed.stages.wave2Done);
    const reconciled = qList.length > 0
        ? reconcileAnswersWithSchema(rawAnswers, parsed.questionVersions || null, qList, { wave2CompletedHint: wave2Hint })
        : {
            answers: Object.assign({}, rawAnswers),
            questionVersions: (parsed.questionVersions && typeof parsed.questionVersions === 'object') ? Object.assign({}, parsed.questionVersions) : {},
            outdatedIds: [],
            removedIds: [],
            missingW1Ids: [],
            missingW2Ids: [],
            pendingW2Ids: [],
            validCount: Object.keys(rawAnswers).length,
            updateCount: 0,
            nextStep: 'main',
            needsUpdate: false
        };

    let axesData = parsed.axes;
    let finalIcons = rawIcons;
    let stages = (parsed.stages && typeof parsed.stages === 'object')
        ? Object.assign({}, parsed.stages)
        : null;

    if (qList.length > 0 && Object.keys(reconciled.answers).length > 0) {
        const recomp = computeProfileFromAnswers(reconciled.answers, duelChoices, qList, dList);
        if (recomp) {
            if (recomp.axes) axesData = recomp.axes;
            if (recomp.stages) stages = recomp.stages;
            if (reconciled.outdatedIds.length > 0 || reconciled.removedIds.length > 0 || finalIcons.length === 0) {
                finalIcons = recomp.icons || [];
            }
        }
    } else if (!stages) {
        stages = computeParticipationStatus(reconciled.answers, duelChoices, qList, dList);
    }

    if (typeof window !== 'undefined' && typeof window.normalizeSpecialIcons === 'function') {
        finalIcons = window.normalizeSpecialIcons(finalIcons);
    }

    return {
        name: parsed.name || "",
        axes: axesData,
        icons: finalIcons,
        answers: reconciled.answers,
        duelChoices: duelChoices,
        stages: stages,
        questionVersions: reconciled.questionVersions,
        updateInfo: reconciled,
        isShared: Boolean(parsed.isShared)
    };
}

// ════════════════════════════════════════════════
// ENCODAGE & DÉCODAGE UNIVERSEL (V3 PAR IDENTIFIANTS + ÉTAPES/DUELS + VERSIONS)
// ════════════════════════════════════════════════

const _valToCode = { "-1": 1, "-0.5": 2, "0": 3, "0.5": 4, "1": 5 };
const _codeToVal = [undefined, -1, -0.5, 0, 0.5, 1];

function encodeResultsShare(payload) {
    try {
        if (!payload) return "";
        const name = payload.name ? String(payload.name).trim().substring(0, 30) : "";
        const axesObj = payload.axes || {};
        const icons = Array.isArray(payload.icons) ? payload.icons : [];
        const answers = payload.answers || {};
        const qList = getQuestionsList();
        const qById = new Map(qList.map(q => [q.id, q]));
        const dList = getDuelsList();
        const duelChoices = (payload.duelChoices && typeof payload.duelChoices === 'object')
            ? payload.duelChoices
            : inferDuelChoicesFromIcons(icons, dList);
        const savedVersions = (payload.questionVersions && typeof payload.questionVersions === 'object')
            ? payload.questionVersions
            : null;

        const axesKeys = (typeof axes !== 'undefined') ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];

        // 1. Encodage exact des scores d'axes (s, n, m)
        const axesStr = axesKeys.map(ax => {
            const a = axesObj[ax] || { s: 0, n: 0, m: 0 };
            return `${Math.round(parseFloat(a.s || 0) * 10) / 10},${Math.round(parseFloat(a.n || 0) * 10) / 10},${Math.round(parseFloat(a.m || 0) * 10) / 10}`;
        }).join(";");

        // 2. Encodage des badges spéciaux
        const iconsStr = icons.map(ic => encodeURIComponent(ic)).join(",");

        // 3. Encodage pérenne des réponses indexé par identifiant de question (id:code)
        const qvEntries = [];
        const ansEntries = Object.keys(answers)
            .map(qId => {
                const v = answers[qId];
                const code = v !== undefined ? _valToCode[String(v)] : undefined;
                if (!code) return "";
                const q = qById.get(qId);
                const ver = savedVersions
                    ? (typeof savedVersions[qId] === 'number' && Number.isFinite(savedVersions[qId])
                        ? Math.floor(savedVersions[qId])
                        : 1)
                    : (q ? getQuestionVersion(q) : 1);
                if (ver > 1) {
                    qvEntries.push(`${encodeURIComponent(qId)}:${ver}`);
                }
                return `${encodeURIComponent(qId)}:${code}`;
            })
            .filter(Boolean)
            .join(",");

        // 4. Segment optionnel V3.1 : état des étapes + choix exacts des duels + versions de questions (>1)
        const status = computeParticipationStatus(answers, duelChoices);
        const flags = (status.wave2Done ? 1 : 0) | (status.duelsDone ? 2 : 0);
        const duelEntries = dList
            .map(d => {
                const choice = duelChoices[d.id];
                if (!choice) return "";
                const c = choice === d.left.id ? "l" : choice === d.right.id ? "r" : choice === "neutral" ? "n" : "";
                return c ? `${encodeURIComponent(d.id)}:${c}` : "";
            })
            .filter(Boolean)
            .join(",");
        let metaStr = `f=${flags}`;
        if (duelEntries) metaStr += `;d=${duelEntries}`;
        if (qvEntries.length > 0) metaStr += `;qv=${qvEntries.join(",")}`;

        const encName = encodeURIComponent(name);
        return `v3~${encName}~${axesStr}~${iconsStr}~${ansEntries}~${metaStr}`;
    } catch(e) {
        console.error("Erreur lors de l'encodage du partage :", e);
        return "";
    }
}

function decodeResultsShare(str) {
    try {
        if (!str || typeof str !== "string") return null;
        str = str.trim();
        if (str.startsWith("s=")) str = str.substring(2);
        if (str.startsWith("share=")) str = str.substring(6);
        if (!str) return null;

        const axesKeys = (typeof axes !== 'undefined') ? axes : ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];

        // ── FORMAT FINAL V3 (5 segments hérités ou 6 segments universels) ──
        if (str.startsWith("v3~")) {
            const parts = str.split("~");
            if (parts.length < 5) return null;

            let name = "";
            try { name = decodeURIComponent(parts[1] || ""); } catch(e) { name = parts[1] || ""; }
            const axesPart = parts[2] || "";
            const iconsPart = parts[3] || "";
            const ansPart = parts[4] || "";
            const metaPart = parts[5] || "";

            const resAxes = {};
            const axesList = axesPart.split(";");
            if (axesList.length !== axesKeys.length) return null;

            for (let idx = 0; idx < axesKeys.length; idx++) {
                const ax = axesKeys[idx];
                const raw = axesList[idx] ? axesList[idx].split(",") : [];
                if (raw.length < 3) return null;
                const s = parseFloat(raw[0]);
                const n = parseFloat(raw[1]);
                const m = parseFloat(raw[2]);
                if (!Number.isFinite(s) || !Number.isFinite(n) || !Number.isFinite(m)) return null;
                resAxes[ax] = { s, n, m };
            }

            const icons = iconsPart
                ? iconsPart.split(",").filter(Boolean).map(ic => {
                    try { return decodeURIComponent(ic); } catch(e) { return ic; }
                }).filter(ic => /^[a-z0-9_-]+$/i.test(ic))
                : [];

            const answersMap = {};
            if (ansPart) {
                ansPart.split(",").forEach(entry => {
                    const sep = entry.lastIndexOf(":");
                    if (sep <= 0) return;
                    let qId = entry.substring(0, sep);
                    try { qId = decodeURIComponent(qId); } catch(e) {}
                    const code = parseInt(entry.substring(sep + 1), 10);
                    if (qId && _codeToVal[code] !== undefined) {
                        answersMap[qId] = _codeToVal[code];
                    }
                });
            }

            const dList = getDuelsList();
            const dById = new Map(dList.map(d => [d.id, d]));
            let duelChoices = {};
            let metaFlags = null;
            const parsedVersions = {};

            if (metaPart) {
                metaPart.split(";").forEach(seg => {
                    if (seg.startsWith("f=")) {
                        const n = parseInt(seg.substring(2), 10);
                        if (Number.isFinite(n)) metaFlags = n;
                    } else if (seg.startsWith("d=")) {
                        const rawDuels = seg.substring(2);
                        if (rawDuels) {
                            rawDuels.split(",").forEach(entry => {
                                const sep = entry.lastIndexOf(":");
                                if (sep <= 0) return;
                                let dId = entry.substring(0, sep);
                                try { dId = decodeURIComponent(dId); } catch(e) {}
                                const code = entry.substring(sep + 1);
                                const duel = dById.get(dId);
                                if (!duel) return;
                                if (code === "l") duelChoices[dId] = duel.left.id;
                                else if (code === "r") duelChoices[dId] = duel.right.id;
                                else if (code === "n") duelChoices[dId] = "neutral";
                            });
                        }
                    } else if (seg.startsWith("qv=")) {
                        const rawQv = seg.substring(3);
                        if (rawQv) {
                            rawQv.split(",").forEach(entry => {
                                const sep = entry.lastIndexOf(":");
                                if (sep <= 0) return;
                                let qId = entry.substring(0, sep);
                                try { qId = decodeURIComponent(qId); } catch(e) {}
                                const ver = parseInt(entry.substring(sep + 1), 10);
                                if (qId && Number.isFinite(ver) && ver >= 1) {
                                    parsedVersions[qId] = ver;
                                }
                            });
                        }
                    }
                });
            } else {
                // Rétrocompatibilité avec les liens v3~ à 5 segments
                duelChoices = inferDuelChoicesFromIcons(icons, dList);
            }

            const qList = getQuestionsList();
            const wave2Hint = metaFlags !== null ? Boolean(metaFlags & 1) : false;
            const reconciled = qList.length > 0
                ? reconcileAnswersWithSchema(answersMap, parsedVersions, qList, { wave2CompletedHint: wave2Hint })
                : {
                    answers: answersMap,
                    questionVersions: parsedVersions,
                    outdatedIds: [],
                    removedIds: [],
                    missingW1Ids: [],
                    missingW2Ids: [],
                    pendingW2Ids: [],
                    validCount: Object.keys(answersMap).length,
                    updateCount: 0,
                    nextStep: 'main',
                    needsUpdate: false
                };

            const cleanAnswers = reconciled.answers;
            const stages = computeParticipationStatus(cleanAnswers, duelChoices, qList, dList);
            if (metaFlags !== null) {
                // Honore le drapeau uniquement si les questions/duels sont réellement présents
                if ((metaFlags & 1) === 0) stages.wave2Done = false;
                if ((metaFlags & 2) === 0) stages.duelsDone = false;
                stages.allDone = stages.wave1Done && stages.wave2Done && stages.duelsDone;
            }

            let finalAxes = resAxes;
            let finalIcons = icons;
            if (Object.keys(cleanAnswers).length > 0 && qList.length > 0) {
                const recomputed = computeProfileFromAnswers(cleanAnswers, duelChoices, qList, dList);
                if (recomputed && recomputed.axes) finalAxes = recomputed.axes;
                if (recomputed && (reconciled.outdatedIds.length > 0 || reconciled.removedIds.length > 0 || finalIcons.length === 0)) {
                    finalIcons = recomputed.icons || [];
                }
            }

            return {
                version: 3,
                name: name,
                axes: finalAxes,
                icons: finalIcons,
                answers: cleanAnswers,
                duelChoices: duelChoices,
                stages: stages,
                questionVersions: reconciled.questionVersions,
                updateInfo: reconciled,
                isShared: true
            };
        }

        // ── ANCIENS FORMATS (V1 / V2) ABANDONNÉS ──
        if (str.startsWith("v2~") || str.startsWith("eyJ") || str.includes("~") || str.length >= 6) {
            return { outdated: true };
        }

        return null;
    } catch(e) {
        console.error("Erreur lors du décodage du partage :", e);
        return null;
    }
}

function shuffleIdsCopy(ids) {
    const arr = ids.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }
    return arr;
}

function buildQuizResumeState(rawData, targetStep) {
    const qList = getQuestionsList();
    const dList = getDuelsList();
    const rawAnswers = (rawData && rawData.answers && typeof rawData.answers === 'object')
        ? rawData.answers
        : {};
    const reconciled = qList.length > 0
        ? reconcileAnswersWithSchema(rawAnswers, rawData && rawData.questionVersions, qList)
        : { answers: Object.assign({}, rawAnswers), questionVersions: {} };
    const answers = reconciled.answers;
    const duelChoices = (rawData && rawData.duelChoices && typeof rawData.duelChoices === 'object')
        ? Object.assign({}, rawData.duelChoices)
        : inferDuelChoicesFromIcons(rawData && rawData.icons, dList);

    const w1 = qList.filter(q => q.category !== 'contextual');
    const w2 = qList.filter(q => q.category === 'contextual');

    const answeredW1 = w1.filter(q => answers[q.id] !== undefined).map(q => q.id);
    const missingW1 = shuffleIdsCopy(w1.filter(q => answers[q.id] === undefined).map(q => q.id));
    const normalIds = answeredW1.concat(missingW1);

    const answeredW2 = w2.filter(q => answers[q.id] !== undefined).map(q => q.id);
    const missingW2 = shuffleIdsCopy(w2.filter(q => answers[q.id] === undefined).map(q => q.id));
    const contextIds = answeredW2.concat(missingW2);

    const status = computeParticipationStatus(answers, duelChoices, qList, dList);
    let step = targetStep || "";
    if (!step) {
        if (!status.wave1Done) step = "main";
        else if (!status.wave2Done) step = "context";
        else if (!status.duelsDone) step = "duels";
        else step = "context";
    }

    let phase = 1;
    let qn = answeredW1.length;
    let duelIdx = 0;
    let duelsEntry = status.wave2Done ? "phase2" : "intermission";

    if (step === "main" && !status.wave1Done) {
        phase = 1;
        qn = answeredW1.length;
    } else if (step === "context") {
        phase = 2;
        qn = w1.length + (missingW2.length > 0 ? answeredW2.length : 0);
        duelsEntry = "phase2";
    } else if (step === "duels") {
        const firstMissingDuel = dList.findIndex(d => duelChoices[d.id] === undefined);
        if (firstMissingDuel >= 0 && Object.keys(duelChoices).length > 0) {
            phase = 4;
            duelIdx = firstMissingDuel;
        } else {
            phase = 3;
            duelIdx = 0;
        }
        qn = status.wave2Done ? w1.length + w2.length : w1.length;
    }

    return {
        normalIds: normalIds,
        contextIds: contextIds,
        qn: qn,
        phase: phase,
        duelIdx: duelIdx,
        duelChoices: duelChoices,
        duelsEntry: duelsEntry,
        answers: answers,
        questionVersions: getQuestionSchemaVersions(qList),
        name: (rawData && rawData.name) ? String(rawData.name).trim() : "",
        updatedAt: Date.now()
    };
}

if (typeof window !== 'undefined') {
    window.getQuestionVersion = getQuestionVersion;
    window.getQuestionSchemaVersions = getQuestionSchemaVersions;
    window.reconcileAnswersWithSchema = reconcileAnswersWithSchema;
    window.normalizeStoredProfile = normalizeStoredProfile;
    window.computeParticipationStatus = computeParticipationStatus;
    window.isWave2Complete = isWave2Complete;
    window.evaluateVetoRule = evaluateVetoRule;
    window.evaluateBoostRule = evaluateBoostRule;
    window.getEffectivePopulism = getEffectivePopulism;
    window.computeProfileFromAnswers = computeProfileFromAnswers;
    window.getEntityRangeVector = getEntityRangeVector;
    window.getEntityVector = getEntityVector;
    window.inferDuelChoicesFromIcons = inferDuelChoicesFromIcons;
    window.buildQuizResumeState = buildQuizResumeState;
    window.encodeResultsShare = encodeResultsShare;
    window.decodeResultsShare = decodeResultsShare;
}