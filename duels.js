// ════════════════════════════════════════════════
// DUELS BONUS — DÉBATS TUNISIENS & CONFLITS CONCRETS
// (Badges uniquement : aucun impact sur les 7 axes ni la compatibilité)
// ════════════════════════════════════════════════

const TV_DUELS = [
  // ── Série A : Débats & clivages tunisiens ──
  {
    id: "duel_students",
    series: "tunisie",
    theme_fr: "Syndicalisme étudiant",
    theme_en: "Student unionism",
    question_fr: "Dans le syndicalisme étudiant tunisien, quel camp vous représente le mieux ?",
    question_en: "In Tunisian student unionism, which camp represents you best?",
    neutral_fr: "Aucun des deux",
    neutral_en: "Neither",
    left: {
      id: "uget",
      label_fr: "UGET",
      label_en: "UGET",
      desc_fr: "",
      desc_en: "",
      monogram: "UG",
      tint: "rgba(225, 29, 72, 0.34)",
    },
    right: {
      id: "ugte",
      label_fr: "UGTE",
      label_en: "UGTE",
      desc_fr: "",
      desc_en: "",
      monogram: "TE",
      tint: "rgba(234, 179, 8, 0.30)",
    },
  },
  {
    id: "duel_indep",
    series: "tunisie",
    theme_fr: "Mémoire de l'indépendance",
    theme_en: "Independence legacy",
    question_fr: "Quel courant fondateur de la Tunisie indépendante vous parle le plus ?",
    question_en: "Which founding current of independent Tunisia resonates with you most?",
    neutral_fr: "Nuancé / Les deux",
    neutral_en: "Nuanced / Both",
    left: {
      id: "courant_bourguibiste",
      label_fr: "Bourguibisme",
      label_en: "Bourguibism",
      desc_fr: "",
      desc_en: "",
      monogram: "BG",
      tint: "rgba(56, 189, 248, 0.28)",
    },
    right: {
      id: "courant_youssefiste",
      label_fr: "Youssefisme",
      label_en: "Youssefism",
      desc_fr: "",
      desc_en: "",
      monogram: "YS",
      tint: "rgba(16, 185, 129, 0.28)",
    },
  },
  {
    id: "duel_regime",
    series: "tunisie",
    theme_fr: "Architecture du pouvoir",
    theme_en: "Political regime",
    question_fr: "Quel modèle constitutionnel préférez-vous pour la Tunisie ?",
    question_en: "Which constitutional model do you prefer for Tunisia?",
    neutral_fr: "Régime mixte",
    neutral_en: "Mixed regime",
    left: {
      id: "regime_parlementaire",
      label_fr: "Régime parlementaire",
      label_en: "Parliamentary regime",
      desc_fr: "",
      desc_en: "",
      monogram: "PA",
      tint: "rgba(99, 102, 241, 0.30)",
    },
    right: {
      id: "regime_presidentiel",
      label_fr: "Régime présidentiel",
      label_en: "Presidential regime",
      desc_fr: "",
      desc_en: "",
      monogram: "PR",
      tint: "rgba(225, 29, 72, 0.30)",
    },
  },
  {
    id: "duel_langue",
    series: "tunisie",
    theme_fr: "Langue d'avenir",
    theme_en: "Future language",
    question_fr: "Quelle première langue étrangère privilégiez-vous à l'école et au travail ?",
    question_en: "Which primary foreign language do you favor in education and at work?",
    neutral_fr: "Neutre",
    neutral_en: "Neutral",
    left: {
      id: "lang_fr",
      label_fr: "Maintien de la langue française",
      label_en: "Preservation of the French language",
      desc_fr: "",
      desc_en: "",
      monogram: "FR",
      tint: "rgba(59, 130, 246, 0.30)",
    },
    right: {
      id: "lang_en",
      label_fr: "Transition vers la langue anglaise",
      label_en: "Transition to the English language",
      desc_fr: "",
      desc_en: "",
      monogram: "EN",
      tint: "rgba(244, 63, 94, 0.28)",
    },
  },
  {
    id: "duel_ivd",
    series: "tunisie",
    theme_fr: "Justice transitionnelle",
    theme_en: "Transitional justice",
    question_fr: "Quelle vision de la justice transitionnelle préférez-vous après 2011 ?",
    question_en: "Which vision of transitional justice do you prefer after 2011?",
    neutral_fr: "Aucun des deux",
    neutral_en: "Neither",
    left: {
      id: "pro_ivd",
      label_fr: "IVD",
      label_en: "TDC (IVD)",
      desc_fr: "",
      desc_en: "",
      monogram: "IVD",
      tint: "rgba(16, 185, 129, 0.28)",
    },
    right: {
      id: "pro_nidaa_reconcil",
      label_fr: "Nidaa Tounes",
      label_en: "Nidaa Tounes",
      desc_fr: "",
      desc_en: "",
      monogram: "NT",
      tint: "rgba(245, 158, 11, 0.28)",
    },
  },

  // ── Série B : Conflits & dossiers géopolitiques concrets ──
  {
    id: "duel_ukraine",
    series: "conflits",
    theme_fr: "Guerre en Ukraine",
    theme_en: "War in Ukraine",
    question_fr: "Quelle position devrait adopter la Tunisie face à la guerre en Ukraine ?",
    question_en: "What stance should Tunisia adopt on the war in Ukraine?",
    neutral_fr: "Non-aligné",
    neutral_en: "Non-aligned",
    left: {
      id: "geo_ukraine",
      label_fr: "Soutien à l'Ukraine",
      label_en: "Support Ukraine",
      desc_fr: "",
      desc_en: "",
      monogram: "UA",
      tint: "rgba(56, 189, 248, 0.30)",
    },
    right: {
      id: "geo_russie",
      label_fr: "Soutien à la Russie",
      label_en: "Support Russia",
      desc_fr: "",
      desc_en: "",
      monogram: "RU",
      tint: "rgba(225, 29, 72, 0.30)",
    },
  },
  {
    id: "duel_venezuela",
    series: "conflits",
    theme_fr: "Crise au Venezuela",
    theme_en: "Venezuela crisis",
    question_fr: "Quelle position sur la crise politique au Venezuela ?",
    question_en: "What is your stance on the political crisis in Venezuela?",
    neutral_fr: "Neutre",
    neutral_en: "Neutral",
    left: {
      id: "geo_maduro",
      label_fr: "Soutien au chavisme",
      label_en: "Support Chavismo",
      desc_fr: "",
      desc_en: "",
      monogram: "VE",
      tint: "rgba(239, 68, 68, 0.30)",
    },
    right: {
      id: "geo_ven_opp",
      label_fr: "Soutien à l'opposition",
      label_en: "Support opposition",
      desc_fr: "",
      desc_en: "",
      monogram: "OP",
      tint: "rgba(234, 179, 8, 0.28)",
    },
  },
  {
    id: "duel_sahara",
    series: "conflits",
    theme_fr: "Sahara occidental",
    theme_en: "Western Sahara",
    question_fr: "Quelle position privilégiez-vous sur le dossier du Sahara occidental ?",
    question_en: "Which position do you favor on Western Sahara?",
    neutral_fr: "Neutralité",
    neutral_en: "Neutrality",
    left: {
      id: "geo_sahara_polisario",
      label_fr: "Soutien à l’indépendance",
      label_en: "Support independence",
      desc_fr: "Sahara occidental",
      desc_en: "Western Sahara",
      monogram: "PS",
      tint: "rgba(16, 185, 129, 0.28)",
    },
    right: {
      id: "geo_sahara_maroc",
      label_fr: "Soutien à la souveraineté marocaine",
      label_en: "Support Moroccan sovereignty",
      desc_fr: "Sahara occidental",
      desc_en: "Western Sahara",
      monogram: "MA",
      tint: "rgba(225, 29, 72, 0.30)",
    },
  },
  {
    id: "duel_libye",
    series: "conflits",
    theme_fr: "Libye voisine",
    theme_en: "Neighboring Libya",
    question_fr: "Face à la division politique en Libye voisine, quel camp soutenez-vous ?",
    question_en: "Amid the political split in neighboring Libya, which side do you lean toward?",
    neutral_fr: "Neutre",
    neutral_en: "Neutral",
    left: {
      id: "geo_libye_tripoli",
      label_fr: "Gouvernement d'unité nationale",
      label_en: "Government of National Unity",
      desc_fr: "Ouest",
      desc_en: "West",
      monogram: "TR",
      tint: "rgba(14, 165, 233, 0.28)",
    },
    right: {
      id: "geo_libye_benghazi",
      label_fr: "Gouvernement de stabilité nationale",
      label_en: "Government of National Stability",
      desc_fr: "Est",
      desc_en: "East",
      monogram: "BN",
      tint: "rgba(148, 163, 184, 0.30)",
    },
  },
];

const TV_DUEL_META = {};
TV_DUELS.forEach((d) => {
  TV_DUEL_META[d.left.id] = { ...d.left, series: d.series, duelId: d.id };
  TV_DUEL_META[d.right.id] = { ...d.right, series: d.series, duelId: d.id };
});

function getTvIconMonogram(iconId) {
  if (TV_DUEL_META[iconId]) {
    return {
      text: TV_DUEL_META[iconId].monogram,
      tint: TV_DUEL_META[iconId].tint,
    };
  }
  const clean = String(iconId || "?")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 2)
    .toUpperCase();
  return {
    text: clean || "?",
    tint: "rgba(148, 163, 184, 0.22)",
  };
}

const TV_SPECIAL_ALIASES = {
  bourguibiste: "courant_bourguibiste",
};

function normalizeSpecialIcons(icons) {
  if (!Array.isArray(icons)) return [];
  const out = [];
  icons.forEach((raw) => {
    if (!raw) return;
    const canonical = TV_SPECIAL_ALIASES[raw] || raw;
    if (!out.includes(canonical)) out.push(canonical);
  });
  return out;
}

if (typeof window !== "undefined") {
  window.TV_DUELS = TV_DUELS;
  window.TV_DUEL_META = TV_DUEL_META;
  window.TV_SPECIAL_ALIASES = TV_SPECIAL_ALIASES;
  window.getTvIconMonogram = getTvIconMonogram;
  window.normalizeSpecialIcons = normalizeSpecialIcons;
}
