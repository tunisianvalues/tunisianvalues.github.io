// ════════════════════════════════════════════════
// CONFIGURATION DES AXES
// ════════════════════════════════════════════════
const axes = ["pana", "coop", "econ", "reli", "soci", "demo", "decent"];

const axesConfig = {
  pana: {
    name: "Panarabisme",
    leftLabel: "Panarabisme",
    rightLabel: "Nationalisme",
    leftColor: "#047857",
    rightColor: "#dc2626",
  },
  coop: {
    name: "Coopération",
    leftLabel: "Internationalisme",
    rightLabel: "Souverainisme",
    leftColor: "#2563eb",
    rightColor: "#4b5563",
  },
  econ: {
    name: "Économie",
    leftLabel: "Socialisme",
    rightLabel: "Libéralisme",
    leftColor: "#b91c1c",
    rightColor: "#eab308",
  },
  reli: {
    name: "Religion",
    leftLabel: "Islamisme",
    rightLabel: "Sécularisme",
    leftColor: "#15803d",
    rightColor: "#9333ea",
  },
  soci: {
    name: "Sociétal",
    leftLabel: "Conservatisme",
    rightLabel: "Progressisme",
    leftColor: "#d97706",
    rightColor: "#db2777",
  },
  demo: {
    name: "Démocratie",
    leftLabel: "Démocratie",
    rightLabel: "Autoritarisme",
    leftColor: "#0ea5e9",
    rightColor: "#1e293b",
  },
  decent: {
    name: "Gouvernance",
    leftLabel: "Décentralisation",
    rightLabel: "Centralisation",
    leftColor: "#4f46e5",
    rightColor: "#64748b",
  },
};

const specialLabels = {
  "25juillet": "Soutien au 25 Juillet",
  maghreb: "Union du Maghreb",
  monarchie: "Monarchiste",
  ugtt: "Soutien à l'UGTT",
  ks: "Pro-Kaïs Saïed",
  2011: "Contre la révolution",
  afrique: "Union Africaine",
  fsn: "Pro-FSN",
  bourguibiste: "Bourguibiste",
  benaliste: "Benaliste",
  environnement: "Environnementaliste",
  pana_no_arab: "Tunisianisme",
  anticapitaliste: "Anticapitaliste",
  uget: "UGET",
  ugte: "UGTE",
  courant_bourguibiste: "Bourguibisme",
  courant_youssefiste: "Youssefisme",
  regime_parlementaire: "Régime parlementaire",
  regime_presidentiel: "Régime présidentiel",
  lang_fr: "Maintien de la langue française",
  lang_en: "Transition vers la langue anglaise",
  pro_ivd: "Pro-IVD",
  pro_nidaa_reconcil: "Vision de Nidaa Tounes sur la réconciliation",
  geo_ukraine: "Soutien à l'Ukraine",
  geo_russie: "Soutien à la Russie",
  geo_maduro: "Soutien au chavisme",
  geo_ven_opp: "Soutien à l’opposition vénézuélienne",
  geo_sahara_polisario: "Soutien à l’indépendance du Sahara occidental",
  geo_sahara_maroc: "Soutien à la souveraineté marocaine sur le Sahara occidental",
  geo_libye_tripoli: "Soutien au gouvernement d’unité nationale libyen",
  geo_libye_benghazi: "Soutien au gouvernement de stabilité nationale libyen",
};

// ════════════════════════════════════════════════
// PARTIS TUNISIENS (INTACTS - Système de zone)
// ════════════════════════════════════════════════
const ideologies = [
  {
    id: "ennahdha",
    name: "Ennahdha",
    image: "images/ennahdha.png",
    range_vector: {
      pana: [-35, -15],
      coop: [-55, -35],
      econ: [15, 35],
      reli: [-55, -25],
      soci: [-55, -30],
      demo: [-60, -45],
      decent: [-55, -35],
    },
    range_vector_w1: {
      pana: [-35, -10],
      coop: [-55, -25],
      econ: [15, 35],
      reli: [-55, -25],
      soci: [-60, -35],
      demo: [-70, -45],
      decent: [-70, -45],
    },
    populism: 10,
    vetos: {
      reli_separation: {
        val: 0.9,
        type: "greater",
      },
      soci_lgbt: {
        val: 0.4,
        type: "greater",
      },
      ctx_party: {
        val: 0.4,
        type: "greater",
      },
    },
  },
  {
    id: "pdl",
    name: "Parti Destourien Libre",
    image: "images/pdl.png",
    range_vector: {
      pana: [65, 80],
      coop: [20, 40],
      econ: [30, 50],
      reli: [70, 85],
      soci: [-10, 10],
      demo: [25, 45],
      decent: [80, 95],
    },
    range_vector_w1: {
      pana: [70, 85],
      coop: [5, 35],
      econ: [20, 45],
      reli: [70, 85],
      soci: [-10, 15],
      demo: [30, 55],
      decent: [85, 100],
    },
    populism: 50,
    vetos: {
      spec_2011: {
        val: -0.1,
        type: "less",
      },
      reli_parties: {
        val: 0.4,
        type: "greater",
      },
      ctx_ben: {
        val: -0.1,
        type: "less",
      },
      spec_bourguiba: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "echaab",
    name: "Mouvement Echaâb",
    image: "images/echaab.png",
    range_vector: {
      pana: [-95, -80],
      coop: [30, 45],
      econ: [-70, -50],
      reli: [15, 40],
      soci: [-35, -10],
      demo: [-25, -5],
      decent: [-5, 20],
    },
    range_vector_w1: {
      pana: [-95, -80],
      coop: [40, 65],
      econ: [-70, -50],
      reli: [15, 40],
      soci: [-35, -5],
      demo: [-25, 0],
      decent: [10, 40],
    },
    populism: 45,
    vetos: {
      pana_no_arab: {
        val: 0.4,
        type: "greater",
      },
      ctx_dl54: {
        val: 0.9,
        type: "greater",
      },
    },
  },
  {
    id: "afek",
    name: "Afek Tounes",
    image: "images/afektounes.png",
    range_vector: {
      pana: [45, 65],
      coop: [-80, -60],
      econ: [60, 75],
      reli: [70, 85],
      soci: [60, 80],
      demo: [-80, -60],
      decent: [-25, 0],
    },
    range_vector_w1: {
      pana: [45, 70],
      coop: [-90, -65],
      econ: [60, 75],
      reli: [70, 85],
      soci: [65, 85],
      demo: [-90, -70],
      decent: [-40, -5],
    },
    populism: 0,
    vetos: {
      econ_no_private: {
        val: 0.4,
        type: "greater",
      },
      demo_authoritarian: {
        val: 0.4,
        type: "greater",
      },
      spec_ks: {
        val: 0.4,
        type: "greater",
      },
      ctx_infl: {
        val: 0.9,
        type: "greater",
      },
      ctx_dl54: {
        val: 0.4,
        type: "greater",
      },
    },
  },
  {
    id: "pt",
    name: "Parti des Travailleurs",
    image: "images/pt.png",
    range_vector: {
      pana: [-35, -15],
      coop: [15, 35],
      econ: [-100, -85],
      reli: [80, 95],
      soci: [65, 80],
      demo: [-85, -65],
      decent: [-50, -25],
    },
    range_vector_w1: {
      pana: [-35, -10],
      coop: [35, 65],
      econ: [-100, -85],
      reli: [80, 95],
      soci: [60, 85],
      demo: [-85, -60],
      decent: [-45, -15],
    },
    populism: 15,
    vetos: {
      econ_competition: {
        val: 0.4,
        type: "greater",
      },
      econ_privatization: {
        val: 0.4,
        type: "greater",
      },
      spec_ugtt: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "alkarama",
    name: "Coalition Al Karama",
    image: "images/alkarama.png",
    range_vector: {
      pana: [-80, -55],
      coop: [20, 40],
      econ: [-20, 0],
      reli: [-95, -75],
      soci: [-80, -65],
      demo: [-30, -10],
      decent: [-40, -15],
    },
    range_vector_w1: {
      pana: [-80, -55],
      coop: [25, 55],
      econ: [-25, 0],
      reli: [-95, -75],
      soci: [-85, -65],
      demo: [-30, -5],
      decent: [-50, -20],
    },
    populism: 45,
    vetos: {
      reli_separation: {
        val: 0.4,
        type: "greater",
      },
      soci_lgbt: {
        val: 0.4,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
      reli_sharia: {
        val: -0.1,
        type: "less",
      },
      reli_parties: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "attayar",
    name: "Courant Démocrate (Attayar)",
    image: "images/attayar.png",
    range_vector: {
      pana: [-5, 20],
      coop: [-35, -15],
      econ: [-20, 5],
      reli: [45, 65],
      soci: [25, 50],
      demo: [-95, -75],
      decent: [-50, -25],
    },
    range_vector_w1: {
      pana: [-5, 20],
      coop: [-25, 5],
      econ: [-20, 0],
      reli: [40, 65],
      soci: [15, 50],
      demo: [-100, -80],
      decent: [-55, -25],
    },
    populism: 5,
    vetos: {
      ctx_dl54: {
        val: 0.4,
        type: "greater",
      },
      ctx_civ: {
        val: 0.4,
        type: "greater",
      },
      ctx_gabes: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "ettakatol",
    name: "Ettakatol",
    image: "images/ettakatol.png",
    range_vector: {
      pana: [5, 30],
      coop: [-60, -40],
      econ: [-10, 10],
      reli: [65, 80],
      soci: [60, 80],
      demo: [-95, -75],
      decent: [-70, -50],
    },
    range_vector_w1: {
      pana: [5, 30],
      coop: [-65, -35],
      econ: [-10, 10],
      reli: [65, 85],
      soci: [60, 85],
      demo: [-95, -80],
      decent: [-80, -50],
    },
    populism: 0,
    vetos: {
      demo_strong_leader: {
        val: 0.9,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
      ctx_gabes: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "aljoumhouri",
    name: "Al Joumhouri",
    image: "images/aljoumhouri.png",
    range_vector: {
      pana: [0, 20],
      coop: [-60, -40],
      econ: [10, 30],
      reli: [35, 60],
      soci: [40, 60],
      demo: [-90, -75],
      decent: [-50, -25],
    },
    range_vector_w1: {
      pana: [0, 25],
      coop: [-60, -35],
      econ: [10, 30],
      reli: [35, 60],
      soci: [35, 60],
      demo: [-100, -80],
      decent: [-50, -20],
    },
    populism: 0,
    vetos: {
      demo_authoritarian: {
        val: 0.4,
        type: "greater",
      },
      spec_ks: {
        val: 0.4,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
      ctx_party: {
        val: 0.4,
        type: "greater",
      },
      ctx_nsf: {
        val: 0.4,
        type: "greater",
      },
    },
  },
  {
    id: "baath",
    name: "Parti Baath",
    image: "images/baath.png",
    range_vector: {
      pana: [-100, -95],
      coop: [25, 45],
      econ: [-85, -65],
      reli: [35, 60],
      soci: [-40, -20],
      demo: [-5, 15],
      decent: [15, 40],
    },
    range_vector_w1: {
      pana: [-100, -95],
      coop: [45, 60],
      econ: [-90, -70],
      reli: [35, 60],
      soci: [-45, -25],
      demo: [0, 25],
      decent: [40, 70],
    },
    populism: 50,
    vetos: {
      pana_no_arab: {
        val: 0.4,
        type: "greater",
      },
    },
  },
  {
    id: "25jul",
    name: "Mouvement du 25-Juillet",
    image: "images/almassar.png",
    range_vector: {
      pana: [-15, 15],
      coop: [35, 55],
      econ: [-50, -30],
      reli: [-10, 20],
      soci: [-50, -30],
      demo: [35, 55],
      decent: [10, 35],
    },
    range_vector_w1: {
      pana: [-15, 20],
      coop: [40, 65],
      econ: [-55, -35],
      reli: [-10, 20],
      soci: [-55, -25],
      demo: [40, 70],
      decent: [35, 65],
    },
    populism: 80,
    vetos: {
      spec_25jul: {
        val: -0.1,
        type: "less",
      },
      ctx_imf: {
        val: -0.1,
        type: "less",
      },
      ctx_nsf: {
        val: -0.1,
        type: "less",
      },
      ctx_amb: {
        val: -0.1,
        type: "less",
      },
      ctx_party: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "tnp",
    name: "Parti Nationaliste Tunisien",
    image: "images/tnp.png",
    range_vector: {
      pana: [75, 90],
      coop: [60, 80],
      econ: [-25, -5],
      reli: [30, 55],
      soci: [-50, -30],
      demo: [50, 70],
      decent: [50, 75],
    },
    range_vector_w1: {
      pana: [80, 95],
      coop: [60, 80],
      econ: [-30, -5],
      reli: [30, 55],
      soci: [-50, -25],
      demo: [50, 75],
      decent: [65, 90],
    },
    populism: 80,
    vetos: {
      spec_25jul: {
        val: -0.1,
        type: "less",
      },
      ctx_sub: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "upl",
    name: "Union Patriotique Libre",
    image: "images/UPL.png",
    range_vector: {
      pana: [20, 45],
      coop: [-50, -30],
      econ: [30, 50],
      reli: [0, 30],
      soci: [10, 30],
      demo: [-40, -20],
      decent: [5, 30],
    },
    range_vector_w1: {
      pana: [20, 45],
      coop: [-50, -25],
      econ: [30, 55],
      reli: [0, 25],
      soci: [10, 35],
      demo: [-40, -15],
      decent: [5, 40],
    },
    populism: 5,
    vetos: {
      econ_no_private: {
        val: 0.4,
        type: "greater",
      },
      ctx_party: {
        val: 0.4,
        type: "greater",
      },
      ctx_imf: {
        val: 0.9,
        type: "greater",
      },
      spec_2011: {
        val: 0.9,
        type: "greater",
      },
    },
  },
  {
    id: "watad",
    name: "Mouvement des Patriotes Démocrates (Watad)",
    image: "images/watad.png",
    range_vector: {
      pana: [-65, -45],
      coop: [25, 40],
      econ: [-100, -85],
      reli: [80, 95],
      soci: [30, 50],
      demo: [-5, 10],
      decent: [-55, -30],
    },
    range_vector_w1: {
      pana: [-70, -45],
      coop: [40, 65],
      econ: [-100, -85],
      reli: [80, 95],
      soci: [35, 60],
      demo: [10, 35],
      decent: [-40, -10],
    },
    populism: 65,
    vetos: {
      pana_no_arab: {
        val: 0.4,
        type: "greater",
      },
      econ_privatization: {
        val: 0.4,
        type: "greater",
      },
      spec_ugtt: {
        val: -0.1,
        type: "less",
      },
      ctx_civ: {
        val: -0.1,
        type: "less",
      },
      ctx_normalisation: {
        val: -0.1,
        type: "less",
      },
    },
  },
  {
    id: "massar",
    name: "Al Massar",
    image: "images/almassarsd.png",
    range_vector: {
      pana: [0, 25],
      coop: [-50, -30],
      econ: [-45, -25],
      reli: [80, 95],
      soci: [60, 80],
      demo: [-95, -80],
      decent: [-70, -45],
    },
    range_vector_w1: {
      pana: [0, 25],
      coop: [-50, -20],
      econ: [-45, -25],
      reli: [80, 95],
      soci: [60, 80],
      demo: [-95, -80],
      decent: [-70, -45],
    },
    populism: 0,
    vetos: {
      ctx_ugtt: {
        val: 0.4,
        type: "greater",
      },
      econ_inequality: {
        val: 0.9,
        type: "greater",
      },
    },
  },
  {
    id: "tahya",
    name: "Tahya Tounes",
    image: "images/tahyatounes.png",
    range_vector: {
      pana: [35, 60],
      coop: [-65, -40],
      econ: [30, 50],
      reli: [45, 70],
      soci: [40, 60],
      demo: [-65, -45],
      decent: [-10, 15],
    },
    range_vector_w1: {
      pana: [40, 65],
      coop: [-75, -50],
      econ: [30, 50],
      reli: [45, 70],
      soci: [40, 65],
      demo: [-75, -50],
      decent: [-15, 15],
    },
    populism: 0,
    vetos: {
      econ_no_private: {
        val: 0.4,
        type: "greater",
      },
      ctx_party: {
        val: 0.4,
        type: "greater",
      },
      ctx_imf: {
        val: 0.9,
        type: "greater",
      },
      demo_authoritarian: {
        val: 0.9,
        type: "greater",
      },
    },
  },
  {
    id: "frontpopulaire",
    name: "Front Populaire",
    image: "images/fp.png",
    range_vector: {
      pana: [-65, -40],
      coop: [15, 35],
      econ: [-95, -75],
      reli: [75, 95],
      soci: [50, 75],
      demo: [-80, -65],
      decent: [-50, -25],
    },
    range_vector_w1: {
      pana: [-65, -40],
      coop: [30, 55],
      econ: [-95, -80],
      reli: [75, 95],
      soci: [50, 80],
      demo: [-85, -60],
      decent: [-45, -15],
    },
    populism: 25,
    vetos: {
      ctx_normalisation: {
        val: -0.1,
        type: "less",
      },
      ctx_ugtt: {
        val: 0.4,
        type: "greater",
      },
      econ_privatization: {
        val: 0.4,
        type: "greater",
      },
    },
  },
  {
    id: "pva",
    name: "Parti de la voix des agriculteurs",
    image: "images/pva.png",
    range_vector: {
      pana: [-5, 10],
      coop: [30, 45],
      econ: [-40, -20],
      reli: [-30, -10],
      soci: [-60, -40],
      demo: [0, 15],
      decent: [-40, -25],
    },
    range_vector_w1: {
      pana: [-5, 15],
      coop: [40, 65],
      econ: [-50, -30],
      reli: [-30, -10],
      soci: [-70, -45],
      demo: [-5, 15],
      decent: [-50, -25],
    },
    populism: 40,
    vetos: {
      coop_fdi: {
        val: 0.4,
        type: "greater",
      },
      soci_gender: {
        val: 0.4,
        type: "greater",
      },
      soci_lgbt: {
        val: 0.4,
        type: "greater",
      },
      econ_privatization: {
        val: 0.4,
        type: "greater",
      },
    },
  },
];

// ════════════════════════════════════════════════
// ÉQUIVALENTS INTERNATIONAUX (France 🇫🇷, Belgique 🇧🇪, Québec ⚜️)
// ════════════════════════════════════════════════
const internationalEquivalents = {
  _countryMeta: {
    tn: { name: "Tunisie", flag: "images/flag_tn.svg" },
    fr: { name: "France", flag: "images/flag_fr.svg" },
    be: { name: "Belgique", flag: "images/flag_be.svg" },
    qc: { name: "Québec", flag: "images/flag_qc.svg" },
  },
  ennahdha: {
    fr: null,
    be: null,
    qc: null,
  },
  pdl: {
    fr: {
      name: "Les Républicains (LR)",
      desc: "Droite républicaine d'autorité, laïcité stricte, filiation historique RPR/UMP et centralisme d'État.",
      logo: "images/foreign/lr.png",
    },
    be: {
      name: "Nieuw-Vlaamse Alliantie",
      desc: "Nationalisme flamand, autorité de l'État, fermeté sécuritaire et défense de l'identité culturelle.",
      logo: "images/foreign/nva.webp",
    },
    qc: {
      name: "Parti Conservateur du Québec (PCQ)",
      desc: "Droite conservatrice québécoise, critique du consensus politique, défense des libertés économiques et fermeté identitaire.",
      logo: "images/foreign/pacq.png",
    },
  },
  echaab: {
    fr: null,
    be: null,
    qc: null,
  },
  afek: {
    fr: {
      name: "Renaissance",
      desc: "Libéralisme économique, réformisme pro-marché et intégration internationale.",
      logo: "images/foreign/re.jpg",
    },
    be: {
      name: "Mouvement Réformateur (MR)",
      desc: "Libéralisme institutionnel, compétitivité économique et ouverture européenne.",
      logo: "images/foreign/mr.png",
    },
    qc: {
      name: "Parti Libéral du Québec (PLQ)",
      desc: "Pragmatisme des affaires, libre-marché et réformisme institutionnel.",
      logo: "images/foreign/plq.webp",
    },
  },
  pt: {
    fr: {
      name: "La France Insoumise (LFI)",
      logo: "images/foreign/lfi.webp",
    },
    be: {
      name: "Parti du Travail de Belgique (PTB-PVDA)",
      desc: "Marxisme combatif, défense intransigeante de la classe travailleuse et justice sociale.",
      logo: "images/foreign/ptb.png",
    },
    qc: {
      name: "Parti Communiste du Québec (PCQ)",
      desc: "Socialisme anticapitaliste, internationalisme prolétarien et rupture avec le libéralisme.",
      logo: "images/foreign/pcq.png",
    },
  },
  alkarama: {
    fr: null,
    be: {
      name: "Parti ISLAM",
      desc: "Revendication politique confessionnelle et conservatisme religieux.",
      logo: "images/foreign/islam.svg",
    },
    qc: null,
  },
  attayar: {
    fr: {
      name: "Parti Socialiste (PS)",
      desc: "Social-démocratie républicaine, combat anticorruption, moralisation publique et primauté de l'État de droit.",
      logo: "images/foreign/ps.png",
    },
    be: {
      name: "Parti Socialiste (PS)",
      desc: "Social-démocratie réformatrice, défense des services publics et gouvernance éthique.",
      logo: "images/foreign/ps_b.png",
    },
    qc: {
      name: "Québec Solidaire (QS)",
      desc: "Justice sociale, intégrité politique, redistribution et institutions démocratiques.",
      logo: "images/foreign/qs.jpg",
    },
  },
  ettakatol: {
    fr: {
      name: "Parti Socialiste (PS)",
      desc: "Social-démocratie réformiste européenne, humanisme civique et centre-gauche démocrate.",
      logo: "images/foreign/ps.png",
    },
    be: {
      name: "Parti Socialiste (PS)",
      desc: "Social-démocratie modérée, concertation sociale et progressisme équilibré.",
      logo: "images/foreign/ps_b.png",
    },
    qc: {
      name: "Parti Québécois (PQ)",
      desc: "Tradition sociale-démocrate réformiste, interventionnisme étatique modéré et modèle civique.",
      logo: "images/foreign/pq.png",
    },
  },
  aljoumhouri: {
    fr: {
      name: "Place Publique (PP)",
      desc: "Centrisme républicain, modération démocratique, humanisme et réformisme institutionnel.",
      logo: "images/foreign/pp.png",
    },
    be: {
      name: "Parti Socialiste (PS)",
      desc: "Social-démocratie modérée, concertation sociale et progressisme équilibré.",
      logo: "images/foreign/ps_b.png",
    },
    qc: {
      name: "Parti Québécois (PQ)",
      desc: "Tradition sociale-démocrate réformiste, interventionnisme étatique modéré et modèle civique.",
      logo: "images/foreign/pq.png",
    },
  },
  baath: {
    fr: null,
    be: null,
    qc: null,
  },
  "25jul": {
    fr: null,
    be: null,
    qc: null,
  },
  tnp: {
    fr: {
      name: "Reconquête!",
      desc: "Nationalisme identitaire sans concession, priorité nationale et discours sécuritaire anti-immigration.",
      logo: "images/foreign/rec.png",
    },
    be: {
      name: "Chez Nous",
      desc: "Nationalisme identitaire radical, souverainisme strict et contrôle dur des frontières.",
      logo: "images/foreign/fn.png",
    },
    qc: {
      name: "Fédération des Québécois de souche",
      desc: "Nationalisme identitaire strict et préservation culturelle sans compromis.",
    },
  },
  upl: {
    fr: {
      name: "Modem (Mouvement Démocrate)",
      logo: "images/foreign/modem.webp",
      desc: "Centrisme pragmatique, libéralisme économique et politique d'investissements.",
    },
    be: {
      name: "Mouvement Réformateur (MR)",
      logo: "images/foreign/mr.png",
      desc: "Gestion pragmatique, promotion de l'entrepreneuriat et libéralisme économique.",
    },
    qc: {
      name: "Coalition Avenir Québec (CAQ)",
      logo: "images/foreign/caq.webp",
      desc: "Pragmatisme des affaires, relance économique et gestion entrepreneuriale.",
    },
  },
  watad: {
    fr: {
      name: "PRCF (Pôle de Renaissance Communiste en France)",
      logo: "images/foreign/prcf.jpg",
      desc: "Marxisme-léninisme orthodoxe, anti-impérialisme radical, laïcité sans compromis et souverainisme populaire.",
    },
    be: {
      name: "Parti Communiste de Belgique (PCB-CPB)",
      logo: "images/foreign/pcb.jpg",
      desc: "Marxisme révolutionnaire, anti-impérialisme et engagement ouvrier historique.",
    },
    qc: {
      name: "Parti Communiste du Québec",
      logo: "images/foreign/pcq.png",
      desc: "Marxisme conséquent, anticolonialisme et émancipation des classes laborieuses.",
    },
  },
  massar: {
    fr: {
      name: "Parti Communiste Français (PCF)",
      logo: "images/foreign/pcf.jpg",
      desc: "Gauche républicaine historique, progrès social, défense des services publics et laïcité.",
    },
    be: {
      name: "Parti Socialiste (PS)",
      logo: "images/foreign/ps_b.png",
      desc: "Gauche républicaine et syndicale, transformation sociale et justice distributive.",
    },
    qc: {
      name: "Québec Solidaire (QS)",
      logo: "images/foreign/qs.jpg",
      desc: "Gauche progressiste, justice sociale, égalité des droits et réformisme démocratique.",
    },
  },
  tahya: {
    fr: {
      name: "Renaissance",
      logo: "images/foreign/re.jpg",
      desc: "Centre moderniste gestionnaire, technocratie d'État et continuité des réformes libérales.",
    },
    be: {
      name: "Mouvement Réformateur (MR)",
      logo: "images/foreign/mr.png",
      desc: "Centre-droit gestionnaire, modernisation administrative et soutien à l'activité économique.",
    },
    qc: {
      name: "Parti Libéral du Québec (PLQ)",
      logo: "images/foreign/plq.webp",
      desc: "Gestion gouvernementale pragmatique, modernisme institutionnel et modération.",
    },
  },
  frontpopulaire: {
    fr: {
      name: "Nouveau Front Populaire (NFP)",
      logo: "images/foreign/nfp.webp",
      desc: "Rassemblement des gauches sociales, écologistes et républicaines contre l'austérité et pour la justice sociale.",
    },
    be: null,
    qc: {
      name: "Québec Solidaire (QS)",
      logo: "images/foreign/qs.jpg",
      desc: "Coalition unitaire des mouvements citoyens, syndicaux et de gauche écologiste.",
    },
  },
  pva: {
    fr: null,
    be: null,
    qc: null,
  },
};

const personalities = [
  {
    id: "rached_ghannouchi",
    name: "Rached Ghannouchi",
    image: "images/rached_ghannouchi.png",
    vector: {
      pana: -25,
      coop: -45,
      econ: 15,
      reli: -45,
      soci: -40,
      demo: -50,
      decent: -45,
    },
    vector_w1: {
      pana: -25,
      coop: -40,
      econ: 15,
      reli: -45,
      soci: -45,
      demo: -55,
      decent: -50,
    },
    populism: 10,
    vetos: {
      reli_separation: {
        val: 0.9,
        type: "greater",
      },
      soci_lgbt: {
        val: 0.4,
        type: "greater",
      },
      reli_parties: {
        val: -0.9,
        type: "less",
      },
    },
    boosts: {
      reli_parties: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      reli_politics: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
    },
  },
  {
    id: "abir_moussi",
    name: "Abir Moussi",
    image: "images/abir_moussi.png",
    vector: {
      pana: 70,
      coop: 35,
      econ: 35,
      reli: 80,
      soci: 0,
      demo: 45,
      decent: 80,
    },
    vector_w1: {
      pana: 70,
      coop: 30,
      econ: 30,
      reli: 80,
      soci: 0,
      demo: 55,
      decent: 85,
    },
    populism: 60,
    vetos: {
      spec_2011: {
        val: -0.1,
        type: "less",
      },
      reli_parties: {
        val: 0.4,
        type: "greater",
      },
      reli_sharia: {
        val: 0.4,
        type: "greater",
      },
      ctx_ben: {
        val: -0.1,
        type: "less",
      },
      spec_bourguiba: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {
      spec_2011: {
        val: 0.9,
        type: "greater",
        bonus: 5,
      },
      spec_bourguiba: {
        val: 0.9,
        type: "greater",
        bonus: 5,
      },
      ctx_ben: {
        val: 0.9,
        type: "greater",
        bonus: 20,
      },
      ctx_party: {
        val: 0.4,
        type: "greater",
        bonus: 5,
      },
    },
  },
  {
    id: "zouhair_maghzaoui",
    name: "Zouhair Maghzaoui",
    image: "images/zouhair_maghzaoui.png",
    vector: {
      pana: -80,
      coop: 35,
      econ: -70,
      reli: 35,
      soci: -40,
      demo: -35,
      decent: 10,
    },
    vector_w1: {
      pana: -80,
      coop: 50,
      econ: -70,
      reli: 35,
      soci: -40,
      demo: -35,
      decent: 25,
    },
    populism: 40,
    vetos: {
      pana_no_arab: {
        val: 0.4,
        type: "greater",
      },
      spec_ugtt: {
        val: -0.9,
        type: "less",
      },
    },
    boosts: {
      spec_25jul: {
        val: 0.4,
        type: "greater",
        bonus: 5,
      },
      spec_ugtt: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      ctx_ugtt: {
        val: -0.9,
        type: "less",
        bonus: 10,
      },
    },
  },
  {
    id: "fadhel_abdelkefi",
    name: "Fadhel Abdelkefi",
    image: "images/fadhel_abdelkefi.png",
    vector: {
      pana: 65,
      coop: -65,
      econ: 70,
      reli: 80,
      soci: 65,
      demo: -65,
      decent: 10,
    },
    vector_w1: {
      pana: 65,
      coop: -75,
      econ: 65,
      reli: 80,
      soci: 70,
      demo: -80,
      decent: 5,
    },
    populism: 0,
    vetos: {
      econ_no_private: {
        val: 0.4,
        type: "greater",
      },
      econ_corrupt_elite: {
        val: 0.9,
        type: "greater",
      },
      demo_authoritarian: {
        val: 0.9,
        type: "greater",
      },
      spec_ks: {
        val: 0.9,
        type: "greater",
      },
    },
    boosts: {
      econ_tax_cuts: {
        val: 0.9,
        type: "greater",
        bonus: 5,
      },
    },
  },
  {
    id: "hamma_hammami",
    name: "Hamma Hammami",
    image: "images/hamma_hammami.png",
    vector: {
      pana: -20,
      coop: 25,
      econ: -90,
      reli: 85,
      soci: 75,
      demo: -80,
      decent: -40,
    },
    vector_w1: {
      pana: -20,
      coop: 50,
      econ: -95,
      reli: 85,
      soci: 80,
      demo: -80,
      decent: -30,
    },
    populism: 25,
    vetos: {
      econ_privatization: {
        val: 0.4,
        type: "greater",
      },
      spec_ugtt: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {
      econ_subsidies: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      econ_phd_jobs: {
        val: 0.4,
        type: "greater",
        bonus: 5,
      },
      econ_corrupt_elite: {
        val: 0.9,
        type: "greater",
        bonus: 5,
      },
    },
  },
  {
    id: "seifeddine_makhlouf",
    name: "Seifeddine Makhlouf",
    image: "images/seifeddine_makhlouf.png",
    vector: {
      pana: -65,
      coop: 35,
      econ: -10,
      reli: -95,
      soci: -80,
      demo: -20,
      decent: -30,
    },
    vector_w1: {
      pana: -70,
      coop: 50,
      econ: -15,
      reli: -95,
      soci: -85,
      demo: -15,
      decent: -35,
    },
    populism: 45,
    vetos: {
      reli_separation: {
        val: 0.4,
        type: "greater",
      },
      soci_lgbt: {
        val: 0.4,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
      reli_parties: {
        val: -0.1,
        type: "less",
      },
      reli_sharia: {
        val: -0.1,
        type: "less",
      },
      reli_constitution: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      reli_sharia: {
        val: 0.9,
        type: "greater",
        bonus: 30,
      },
    },
  },
  {
    id: "mohamed_abbou",
    name: "Mohamed Abbou",
    image: "images/mohamed_abbou.png",
    vector: {
      pana: 0,
      coop: -15,
      econ: -10,
      reli: 50,
      soci: 30,
      demo: -80,
      decent: -30,
    },
    vector_w1: {
      pana: 0,
      coop: -5,
      econ: -15,
      reli: 50,
      soci: 25,
      demo: -90,
      decent: -30,
    },
    populism: 5,
    vetos: {
      demo_elections: {
        val: -0.1,
        type: "less",
      },
      spec_ks: {
        val: 0.4,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      ctx_dl54: {
        val: -0.9,
        type: "less",
        bonus: 10,
      },
      spec_ks: {
        val: -0.9,
        type: "less",
        bonus: 10,
      },
    },
  },
  {
    id: "mustapha_ben_jaafar",
    name: "Mustapha Ben Jaafar",
    image: "images/mustapha_ben_jaafar.png",
    vector: {
      pana: 15,
      coop: -50,
      econ: -10,
      reli: 65,
      soci: 50,
      demo: -85,
      decent: -30,
    },
    vector_w1: {
      pana: 15,
      coop: -50,
      econ: -15,
      reli: 65,
      soci: 50,
      demo: -85,
      decent: -20,
    },
    populism: 0,
    vetos: {
      demo_strong_leader: {
        val: 0.9,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      demo_checks: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      ctx_mor: {
        val: -0.9,
        type: "less",
        bonus: 10,
      },
    },
  },
  {
    id: "nejib_chebbi",
    name: "Néjib Chebbi",
    image: "images/nejib_chebbi.png",
    vector: {
      pana: 10,
      coop: -35,
      econ: 15,
      reli: 35,
      soci: 35,
      demo: -85,
      decent: -30,
    },
    vector_w1: {
      pana: 10,
      coop: -35,
      econ: 15,
      reli: 35,
      soci: 30,
      demo: -90,
      decent: -25,
    },
    populism: 0,
    vetos: {
      demo_authoritarian: {
        val: 0.4,
        type: "greater",
      },
      spec_ks: {
        val: 0.9,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      ctx_nsf: {
        val: -0.9,
        type: "less",
        bonus: 10,
      },
      ctx_party: {
        val: -0.9,
        type: "less",
        bonus: 5,
      },
      ctx_dl54: {
        val: -0.9,
        type: "less",
        bonus: 5,
      },
    },
  },
  {
    id: "maya_jribi",
    name: "Maya Jribi",
    image: "images/maya_jribi.png",
    vector: {
      pana: 15,
      coop: -40,
      econ: 0,
      reli: 60,
      soci: 40,
      demo: -70,
      decent: -35,
    },
    vector_w1: {
      pana: 15,
      coop: -45,
      econ: 0,
      reli: 60,
      soci: 40,
      demo: -85,
      decent: -35,
    },
    populism: 0,
    vetos: {
      demo_authoritarian: {
        val: 0.4,
        type: "greater",
      },
      spec_ks: {
        val: 0.9,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      soci_gender: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      soci_liberty: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
    },
  },
  {
    id: "kais_saied",
    name: "Kaïs Saïed",
    image: "images/kais_saied.png",
    vector: {
      pana: -10,
      coop: 45,
      econ: -50,
      reli: 0,
      soci: -40,
      demo: 60,
      decent: 30,
    },
    vector_w1: {
      pana: -10,
      coop: 55,
      econ: -55,
      reli: 0,
      soci: -35,
      demo: 70,
      decent: 60,
    },
    populism: 95,
    vetos: {
      spec_25jul: {
        val: -0.1,
        type: "less",
      },
      spec_ks: {
        val: -0.1,
        type: "less",
      },
      econ_corrupt_elite: {
        val: -0.9,
        type: "less",
      },
    },
    boosts: {
      spec_ks: {
        val: 0.9,
        type: "greater",
        bonus: 20,
      },
      spec_25jul: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      econ_corrupt_elite: {
        val: 0.4,
        type: "greater",
        bonus: 5,
      },
      ctx_party: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      ctx_corp: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
    },
  },
  {
    id: "chokri_belaid",
    name: "Chokri Belaïd",
    image: "images/chokri_belaid.png",
    vector: {
      pana: -65,
      coop: 20,
      econ: -85,
      reli: 80,
      soci: 60,
      demo: -60,
      decent: -45,
    },
    vector_w1: {
      pana: -70,
      coop: 45,
      econ: -90,
      reli: 80,
      soci: 65,
      demo: -65,
      decent: -45,
    },
    populism: 15,
    vetos: {
      pana_no_arab: {
        val: 0.4,
        type: "greater",
      },
      econ_privatization: {
        val: 0.4,
        type: "greater",
      },
      spec_ugtt: {
        val: -0.1,
        type: "less",
      },
      econ_private_eff: {
        val: 0.9,
        type: "greater",
      },
      econ_redistribution: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {
      econ_state_control: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      reli_parties: {
        val: -0.9,
        type: "less",
        bonus: 5,
      },
      pana_unity: {
        val: 0.9,
        type: "greater",
        bonus: 20,
      },
      econ_subsidies: {
        val: 0.9,
        type: "greater",
        bonus: 15,
      },
    },
  },
  {
    id: "moncef_bey",
    name: "Moncef Bey",
    image: "images/moncef_bey.png",
    vector: {
      pana: 20,
      coop: 5,
      econ: -15,
      reli: -25,
      soci: -20,
      demo: -20,
      decent: 20,
    },
    vector_w1: {
      pana: 20,
      coop: 15,
      econ: -15,
      reli: -25,
      soci: -25,
      demo: -35,
      decent: 30,
    },
    populism: 5,
    vetos: {
      spec_monarchy: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {
      spec_monarchy: {
        val: 0.4,
        type: "greater",
        bonus: 50,
      },
    },
  },
  {
    id: "abdelaziz_thaalbi",
    name: "Abdelaziz Thâalbi",
    image: "images/abdelaziz_thaalbi.png",
    vector: {
      pana: -10,
      coop: 5,
      econ: -10,
      reli: -35,
      soci: -20,
      demo: -30,
      decent: 15,
    },
    vector_w1: {
      pana: -10,
      coop: 15,
      econ: -15,
      reli: -35,
      soci: -25,
      demo: -45,
      decent: 20,
    },
    populism: 5,
    vetos: {
      reli_identity_primacy: {
        val: -0.1,
        type: "less",
      },
      soci_family: {
        val: 0.9,
        type: "greater",
      },
    },
    boosts: {
      reli_values: {
        val: 0.9,
        type: "greater",
        bonus: 20,
      },
    },
  },
  {
    id: "habib_bourguiba",
    name: "Habib Bourguiba",
    image: "images/habib_bourguiba.png",
    vector: {
      pana: 75,
      coop: -25,
      econ: 10,
      reli: 75,
      soci: 55,
      demo: 50,
      decent: 50,
    },
    vector_w1: {
      pana: 70,
      coop: -30,
      econ: 5,
      reli: 75,
      soci: 70,
      demo: 70,
      decent: 60,
    },
    populism: 15,
    vetos: {
      spec_monarchy: {
        val: 0.4,
        type: "greater",
      },
      demo_strong_leader: {
        val: -0.1,
        type: "less",
      },
      spec_bourguiba: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {
      spec_bourguiba: {
        val: 0.9,
        type: "greater",
        bonus: 40,
      },
    },
  },
  {
    id: "salah_ben_youssef",
    name: "Salah Ben Youssef",
    image: "images/salah_ben_youssef.png",
    vector: {
      pana: -85,
      coop: 10,
      econ: 15,
      reli: -40,
      soci: -45,
      demo: 5,
      decent: 15,
    },
    vector_w1: {
      pana: -90,
      coop: 30,
      econ: 20,
      reli: -40,
      soci: -55,
      demo: 10,
      decent: 20,
    },
    populism: 20,
    vetos: {
      pana_alliances: {
        val: -0.9,
        type: "less",
      },
      pana_unity: {
        val: -0.9,
        type: "less",
      },
    },
    boosts: {
      spec_bourguiba: {
        val: -0.9,
        type: "less",
        bonus: 20,
      },
    },
  },
  {
    id: "ahmed_ben_salah",
    name: "Ahmed Ben Salah",
    image: "images/ahmed_ben_salah.png",
    vector: {
      pana: -10,
      coop: 20,
      econ: -75,
      reli: 45,
      soci: 25,
      demo: 5,
      decent: 35,
    },
    vector_w1: {
      pana: -10,
      coop: 35,
      econ: -80,
      reli: 45,
      soci: 25,
      demo: 10,
      decent: 45,
    },
    populism: 30,
    vetos: {
      econ_redistribution: {
        val: -0.1,
        type: "less",
      },
      econ_services: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {},
  },
  {
    id: "hedi_nouira",
    name: "Hédi Nouira",
    image: "images/hedi_nouira.png",
    vector: {
      pana: 70,
      coop: -40,
      econ: 60,
      reli: 70,
      soci: 35,
      demo: 55,
      decent: 50,
    },
    vector_w1: {
      pana: 70,
      coop: -55,
      econ: 60,
      reli: 75,
      soci: 45,
      demo: 75,
      decent: 60,
    },
    populism: 10,
    vetos: {
      econ_privatization: {
        val: -0.1,
        type: "less",
      },
      coop_west_partners: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {
      ctx_imf: {
        val: -0.9,
        type: "less",
        bonus: 20,
      },
      spec_bourguiba: {
        val: 0.4,
        type: "greater",
        bonus: 5,
      },
    },
  },
  {
    id: "mohamed_mzali",
    name: "Mohamed Mzali",
    image: "images/mohamed_mzali.png",
    vector: {
      pana: -10,
      coop: -25,
      econ: 25,
      reli: -15,
      soci: -20,
      demo: 15,
      decent: 20,
    },
    vector_w1: {
      pana: -10,
      coop: -30,
      econ: 25,
      reli: -15,
      soci: -25,
      demo: 20,
      decent: 30,
    },
    populism: 5,
    vetos: {
      econ_subsidies: {
        val: 0.4,
        type: "greater",
      },
      soci_tradition: {
        val: -0.1,
        type: "less",
      },
      soci_derja: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {},
  },
  {
    id: "ahmed_mestiri",
    name: "Ahmed Mestiri",
    image: "images/ahmed_mestiri.png",
    vector: {
      pana: 20,
      coop: -45,
      econ: -10,
      reli: 55,
      soci: 40,
      demo: -70,
      decent: -20,
    },
    vector_w1: {
      pana: 20,
      coop: -50,
      econ: -10,
      reli: 55,
      soci: 50,
      demo: -90,
      decent: -25,
    },
    populism: 0,
    vetos: {},
    boosts: {},
  },
  {
    id: "ben_ali",
    name: "Zine El Abidine Ben Ali",
    image: "images/ben_ali.png",
    vector: {
      pana: 60,
      coop: -30,
      econ: 45,
      reli: 60,
      soci: 35,
      demo: 75,
      decent: 75,
    },
    vector_w1: {
      pana: 60,
      coop: -45,
      econ: 45,
      reli: 60,
      soci: 35,
      demo: 95,
      decent: 80,
    },
    populism: 30,
    vetos: {
      spec_2011: {
        val: -0.1,
        type: "less",
      },
      ctx_ben: {
        val: -0.1,
        type: "less",
      },
    },
    boosts: {
      ctx_ben: {
        val: 0.9,
        type: "greater",
        bonus: 30,
      },
    },
  },
  {
    id: "moncef_marzouki",
    name: "Moncef Marzouki",
    image: "images/moncef_marzouki.png",
    vector: {
      pana: -40,
      coop: -25,
      econ: -30,
      reli: 30,
      soci: 25,
      demo: -85,
      decent: -50,
    },
    vector_w1: {
      pana: -40,
      coop: -25,
      econ: -35,
      reli: 30,
      soci: 15,
      demo: -95,
      decent: -50,
    },
    populism: 5,
    vetos: {
      ctx_party: {
        val: 0.4,
        type: "greater",
      },
      spec_2011: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      reli_parties: {
        val: 0.4,
        type: "greater",
        bonus: 10,
      },
    },
  },
  {
    id: "beji_caid_essebsi",
    name: "Béji Caïd Essebsi",
    image: "images/beji_caid_essebsi.png",
    vector: {
      pana: 55,
      coop: -45,
      econ: 35,
      reli: 60,
      soci: 45,
      demo: -35,
      decent: 15,
    },
    vector_w1: {
      pana: 60,
      coop: -50,
      econ: 30,
      reli: 60,
      soci: 55,
      demo: -50,
      decent: 20,
    },
    populism: 0,
    vetos: {
      spec_bourguiba: {
        val: -0.9,
        type: "less",
      },
    },
    boosts: {
      spec_bourguiba: {
        val: 0.9,
        type: "greater",
        bonus: 20,
      },
    },
  },
  {
    id: "youssef_chahed",
    name: "Youssef Chahed",
    image: "images/youssef_chahed.png",
    vector: {
      pana: 50,
      coop: -55,
      econ: 40,
      reli: 60,
      soci: 45,
      demo: -45,
      decent: -5,
    },
    vector_w1: {
      pana: 50,
      coop: -50,
      econ: 40,
      reli: 60,
      soci: 50,
      demo: -55,
      decent: -5,
    },
    populism: 0,
    vetos: {
      econ_competition: {
        val: -0.9,
        type: "less",
      },
    },
    boosts: {
      ctx_imf: {
        val: -0.9,
        type: "less",
        bonus: 10,
      },
      coop_fdi: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
    },
  },
  {
    id: "elyes_fakhfakh",
    name: "Elyes Fakhfakh",
    image: "images/elyes_fakhfakh.png",
    vector: {
      pana: 20,
      coop: -50,
      econ: -10,
      reli: 70,
      soci: 65,
      demo: -60,
      decent: -25,
    },
    vector_w1: {
      pana: 20,
      coop: -50,
      econ: -10,
      reli: 70,
      soci: 70,
      demo: -65,
      decent: -20,
    },
    populism: 0,
    vetos: {},
    boosts: {
      econ_redistribution: {
        val: 0.9,
        type: "greater",
        bonus: 5,
      },
      soci_lgbt: {
        val: 0.9,
        type: "greater",
        bonus: 10,
      },
      reli_separation: {
        val: 0.9,
        type: "greater",
        bonus: 5,
      },
    },
  },
  {
    id: "nabil_karoui",
    name: "Nabil Karoui",
    image: "images/nabil_karoui.png",
    vector: {
      pana: 50,
      coop: -40,
      econ: 20,
      reli: 40,
      soci: 10,
      demo: -45,
      decent: 15,
    },
    vector_w1: {
      pana: 50,
      coop: -45,
      econ: 25,
      reli: 40,
      soci: 5,
      demo: -45,
      decent: 20,
    },
    populism: 0,
    vetos: {
      ctx_party: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      demo_press_limit: {
        val: -0.9,
        type: "less",
        bonus: 15,
      },
      econ_no_private: {
        val: -0.9,
        type: "less",
        bonus: 5,
      },
    },
  },
  {
    id: "mongi_rahoui",
    name: "Mongi Rahoui",
    image: "images/mongi_rahoui.png",
    vector: {
      pana: -55,
      coop: 25,
      econ: -85,
      reli: 85,
      soci: 40,
      demo: 5,
      decent: -40,
    },
    vector_w1: {
      pana: -55,
      coop: 40,
      econ: -90,
      reli: 85,
      soci: 45,
      demo: 25,
      decent: -25,
    },
    populism: 65,
    vetos: {
      reli_parties: {
        val: 0.4,
        type: "greater",
      },
      ctx_ben: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {},
  },
  {
    id: "mondher_zenaidi",
    name: "Mondher Zenaidi",
    image: "images/zenaidi.png",
    vector: {
      pana: 40,
      coop: -50,
      econ: 20,
      reli: 50,
      soci: 25,
      demo: -70,
      decent: -5,
    },
    vector_w1: {
      pana: 40,
      coop: -45,
      econ: 25,
      reli: 50,
      soci: 25,
      demo: -80,
      decent: -10,
    },
    populism: 0,
    vetos: {
      spec_ks: {
        val: 0.4,
        type: "greater",
      },
      ctx_dl54: {
        val: 0.4,
        type: "greater",
      },
      econ_no_private: {
        val: 0.4,
        type: "greater",
      },
      ctx_civ: {
        val: 0.4,
        type: "greater",
      },
      spec_monarchy: {
        val: 0.4,
        type: "greater",
      },
    },
    boosts: {
      demo_checks: {
        val: 0.9,
        type: "greater",
        bonus: 8,
      },
      decent_post_rev: {
        val: 0.4,
        type: "greater",
        bonus: 6,
      },
      ctx_dl54: {
        val: -0.9,
        type: "less",
        bonus: 5,
      },
    },
  },
];
