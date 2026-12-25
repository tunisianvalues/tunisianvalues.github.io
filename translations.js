window.TV = (function () {
  let _lang = localStorage.getItem("tv_lang") || "fr";

  const t = {
    fr: {
      site_title: "TUNISIAN VALUES",
      site_subtitle: "TEST POLITIQUE TUNISIEN",

      hero_description:
        "Découvrez vos orientations politiques à travers un questionnaire adapté au contexte tunisien.",
      cta_start: "FAIRE LE TEST",
      card_what_title: "QU'EST-CE QUE TUNISIAN VALUES ?",
      card_what_meta:
        "73 questions (+ 25 optionnelles) • 7 axes politiques • ~10 minutes",
      card_what_body:
        'TunisianValues est un quiz politique adapté au contexte tunisien. Vous répondrez à 73 affirmations principales (+ 25 contextuelles optionnelles) selon votre niveau d\'accord, de "Tout à fait d\'accord" à "Pas du tout d\'accord."',
      card_axes_title: "7 AXES POLITIQUES",
      card_axes_meta: "Une analyse multidimensionnelle de vos valeurs",
      card_axes_body:
        "À la fin, vos réponses vous placeront sur 7 grands axes reflétant les différentes sensibilités politiques présentes en Tunisie : Panarabisme, Coopération internationale, Économie, Religion, Société, Démocratie et Gouvernance.",
      section_axes_title: "LES 7 AXES ANALYSÉS",
      section_axes_sub:
        "Votre position sur les grands enjeux de la politique tunisienne",
      footer_copy: "© 2026 TunisianValues.",

      instructions_title: "INSTRUCTIONS",
      instructions_body:
        "On vous présentera une série d'énoncés. Pour chacun, choisissez l'option qui correspond le mieux à votre opinion.",
      btn_start: "COMMENCER",
      btn_back_home: "Retour à l'accueil",

      quiz_loading: "Chargement...",
      quiz_question_of: "Question {n} sur {total}",
      ans_agree_strong: "Tout à fait d'accord",
      ans_agree: "Plutôt d'accord",
      ans_neutral: "Neutre / Partagé",
      ans_disagree: "Plutôt pas d'accord",
      ans_disagree_strong: "Pas du tout d'accord",
      btn_prev: "← Précédent",
      quiz_context_badge: "Note explicative",
      quiz_context_btn: "Consulter la note de contexte",
      quiz_context_hint: "Afficher les repères historiques et politiques",
      quiz_context_close: "Fermer",
      opt_context_mode:
        "Activer les notes d'aide contextuelle (histoire politique et institutions)",

      // --- TRADUCTIONS DE L'INTERMISSION ---
      quiz_intermission_title: "PARTIE PRINCIPALE TERMINÉE !",
      quiz_intermission_text:
        "Vous avez répondu à toutes les questions de base. Vous pouvez dès à présent voir vos résultats, ou continuer avec quelques questions contextuelles (optionnelles) sur des sujets spécifiques (Palestine, environnement, héritage historique...) pour affiner votre profil.",
      btn_results_now: "Voir mes résultats",
      btn_continue_context: "Affiner avec les questions contextuelles",

      results_title: "Vos Résultats",
      results_closest_party: "Parti le plus proche",
      results_closest_personality: "Personnalité la plus proche",
      results_no_personality: "Aucune figure proche",
      results_opposite_party: "Parti le plus opposé",
      results_opposite_personality: "Personnalité la plus opposée",
      opp_panel_title: "Adversaires politiques",
      opp_role_opposed_party: "Parti le plus opposé",
      opp_role_rival_party: "Parti rival",
      opp_tip_opposed: "Direction idéologique la plus contraire sur les 7 axes (cosinus : {c})",
      opp_tip_rival: "Même espace idéologique (cosinus : {c}), mais fort écart sur {ax} ({g} pts)",
      opp_tip_rival_axes: "Terrain commun sur {s} ({sd} pts), mais désaccord sur {c} ({cd} pts)",
      opp_q_shared_prompt: "Terrain commun avec votre rival ?",
      opp_q_clash_prompt: "Principal sujet de désaccord ?",
      opp_q_scope_prompt: "Quels partis inclure ?",
      opp_opt_auto: "Automatique",
      opp_scope_active_full: "Partis actifs",
      opp_scope_all_full: "Tous les partis",
      opp_back: "Retour",
      results_populism_gap: "Populisme",
      results_your_answer: "Votre réponse",
      results_you_short: "Vous",
      results_uncertain_title: "Résultat incertain",
      results_uncertain_body:
        'Vous avez répondu "Neutre" à une majorité de questions (>50%). Vous êtes probablement Indépendant.',
      results_populism: "Populisme",
      pop_badge_leaning: "Tendance populiste",
      pop_badge_strong: "Populiste",
      pop_level_very_low: "Très faible",
      pop_level_moderate: "Modéré",
      pop_level_high: "Élevé",
      pop_level_very_high: "Très élevé",
      results_independent: "Indépendant / Sans Affiliation",
      results_compass_title: "Boussole Politique",
      results_compass_sub: "Votre position parmi les partis tunisiens",
      results_special_title: "Positions Spéciales",
      results_axes_title: "Axes politiques",
      results_refine_title: "Affiner votre profil et vos priorités",
      results_refine_body:
        "Attribuez une importance à chaque axe pour ajuster le calcul.",
      btn_recalculate: "Recalculer",
      results_ranking_title: "Voir le classement détaillé",
      results_intl_title: "Équivalents Internationaux",
      results_intl_sub:
        "Découvrez quel parti ou mouvement correspond le plus à vos valeurs en France, Belgique et au Québec.",
      results_intl_fr: "France",
      results_intl_be: "Belgique",
      results_intl_qc: "Québec",
      results_intl_no_match:
        "Pas d'équivalent direct dans ce pays (spécificité politique tunisienne)",
      btn_export: "Exporter mes résultats",
      btn_share: "Partager mes résultats",
      btn_redo: "Refaire le Quiz",
      legend_you: "Vous",
      legend_party: "Parti",
      compass_x_left: "SOCIALISME",
      compass_x_right: "LIBÉRALISME",
      compass_y_top: "DÉMOCRATIE",
      compass_y_bottom: "AUTORITARISME",
      result_incompatible: "Incompatible",
      neutral_pct: "Neutre",

      // --- PARTAGE ---
      share_modal_title: "Partager mes résultats",
      share_modal_sub:
        "Générez un lien compact avec votre nom pour le partager",
      share_name_label: "Votre prénom ou pseudo (optionnel) :",
      share_name_placeholder: "Ex: Sami, Yasmine...",
      share_link_label: "Lien de partage :",
      share_btn_copy: "Copier le lien",
      share_btn_copied: "Copié !",
      share_copied: "Lien copié !",
      share_shared_by: "Profil politique partagé par {name}",
      share_shared_by_anon: "Profil politique partagé",
      share_cta_take_test: "Faire le test à mon tour",
      share_outdated_title: "Lien de partage obsolète",
      share_outdated_body:
        "Ce lien utilise un ancien format qui n'est plus à jour. Vous pouvez refaire le test pour obtenir un nouveau lien de partage.",
      results_no_data_title: "Aucun résultat trouvé",
      results_no_data_body:
        "Vous n'avez pas encore passé le test. Répondez au questionnaire pour découvrir votre positionnement.",
      results_no_data_cta: "Commencer le test",

      ax_pana: "Panarabisme",
      ax_coop: "Coopération",
      ax_econ: "Économie",
      ax_reli: "Religion",
      ax_soci: "Sociétal",
      ax_demo: "Démocratie",
      ax_decent: "Gouvernance",

      ax_pana_left: "Panarabisme",
      ax_pana_right: "Nationalisme",
      ax_coop_left: "Internationalisme",
      ax_coop_right: "Souverainisme",
      ax_econ_left: "Socialisme",
      ax_econ_right: "Libéralisme",
      ax_reli_left: "Islamisme",
      ax_reli_right: "Sécularisme",
      ax_soci_left: "Conservatisme",
      ax_soci_right: "Progressisme",
      ax_demo_left: "Démocratie",
      ax_demo_right: "Autoritarisme",
      ax_decent_left: "Décentralisation",
      ax_decent_right: "Centralisation",

      export_title: "Exporter mes résultats",
      export_sub: "Personnalisez votre image avant de la télécharger",
      export_sections: "Sections",
      export_opt_bars: "Barres politiques",
      export_opt_compass: "Boussole politique",
      export_opt_icons: "Positions spéciales",
      export_opt_opponents: "Adversaires politiques",
      export_icons_label: "Icônes à afficher",
      export_preview_label: "Prévisualisation",
      btn_cancel: "Annuler",
      btn_download: "Télécharger",
      btn_generating: "Génération…",
      export_profile_label: "Profil le plus proche",
      export_date_label: "Mon profil politique",

      spec_25juillet: "Soutien au 25 Juillet",
      spec_maghreb: "Union du Maghreb",
      spec_monarchie: "Monarchiste",
      spec_ugtt: "Soutien à l'UGTT",
      spec_ks: "Pro-Kaïs Saïed",
      spec_2011: "Contre la révolution",
      spec_afrique: "Union Africaine",
      spec_fsn: "Pro-FSN",
      spec_bourguibiste: "Bourguibiste",
      spec_benaliste: "Benaliste",
      spec_environnement: "Environnementaliste",
      spec_pana_no_arab: "Tunisianisme",
      spec_anticapitaliste: "Anticapitaliste",
      spec_uget: "UGET",
      spec_ugte: "UGTE",
      spec_courant_bourguibiste: "Bourguibisme",
      spec_courant_youssefiste: "Youssefisme",
      spec_regime_parlementaire: "Régime parlementaire",
      spec_regime_presidentiel: "Régime présidentiel",
      spec_lang_fr: "Maintien de la langue française",
      spec_lang_en: "Transition vers la langue anglaise",
      spec_pro_ivd: "Pro-IVD",
      spec_pro_nidaa_reconcil: "Vision de Nidaa Tounes sur la réconciliation",
      spec_geo_ukraine: "Soutien à l'Ukraine",
      spec_geo_russie: "Soutien à la Russie",
      spec_geo_maduro: "Soutien au chavisme",
      spec_geo_ven_opp: "Soutien à l’opposition vénézuélienne",
      spec_geo_sahara_polisario: "Soutien à l’indépendance du Sahara occidental",
      spec_geo_sahara_maroc: "Soutien à la souveraineté marocaine sur le Sahara occidental",
      spec_geo_libye_tripoli: "Soutien au gouvernement d’unité nationale libyen",
      spec_geo_libye_benghazi: "Soutien au gouvernement de stabilité nationale libyen",

      btn_continue_duels: "Passer aux duels bonus (9 face-à-face)",
      duels_intro_title: "Duels bonus (optionnel)",
      duels_intro_text:
        "9 face-à-face rapides entre deux camps (débats tunisiens et conflits réels). Ces choix ajoutent uniquement des médaillons à vos résultats sans modifier vos scores.",
      duels_series_tunisie: "Tunisie",
      duels_series_conflits: "Conflits",
      duels_series_tn_count: "5 duels · Vie étudiante, histoire, institutions",
      duels_series_cf_count: "4 duels · Ukraine, Venezuela, Sahara, Libye",
      btn_start_duels: "Commencer les duels",
      btn_skip_to_results: "Passer aux résultats",
      duel_selected_badge: "Sélectionné",
      duel_hint_keys: "Raccourcis : ← / → pour choisir, Espace pour neutre",

      compass_x_select: "Axe Horizontal (X)",
      compass_y_select: "Axe Vertical (Y)",

      // History Tabs
      btn_read_history: "Aperçu historique",
      hist_ennahdha:
        "Issu du Mouvement de la Tendance Islamique, Ennahdha a souvent été décrit comme entretenant des affinités idéologiques et des liens historiques avec les Frères musulmans, bien que ces liens soient contestés et niés par le parti. Après 2011, il devient un acteur central du paysage politique tunisien, se présentant comme un parti musulman conservateur et démocrate. Son passage au pouvoir est marqué par des controverses, notamment des accusations de gestion financière opaque et des soupçons de liens avec des réseaux de recrutement djihadistes durant la période de transition. Sur la décennie suivante, son ambiguïté idéologique et sa gestion du pouvoir alimentent une méfiance croissante, et il est largement tenu pour responsable par ses opposants de la crise économique et du blocage institutionnel.",
      hist_pdl:
        "Créé en 2013 sous le nom de Mouvement Destourien, le parti a été rebaptisé en 2016 lors de l'élection d'Abir Moussi à sa présidence. Il se présente comme l'héritier du Néo-Destour de Habib Bourguiba et du Rassemblement Constitutionnel Démocratique (RCD) de Ben Ali. Le PDL base son programme sur l'opposition stricte à l'islam politique et rejette le processus de transition politique initié en 2011, défendant un retour à un État centralisé fort.",
      hist_echaab:
        "Légalisé en 2011, le Mouvement Echaâb est un parti nationaliste arabe d'idéologie nassérienne. Il intègre initialement le Front Populaire, une coalition de partis de gauche, avant de s'en retirer en 2013. Son orientation politique mêle nationalisme panarabe, souverainisme économique et rôle central de l'État. Il a formé un bloc parlementaire conjoint avec le Courant Démocrate entre 2019 et 2021, et s'est positionné en faveur des mesures de suspension du parlement prises en juillet 2021.",
      hist_afek:
        "Fondé en mars 2011, Afek Tounes est un parti d'orientation libérale sur le plan économique et sociétal. En 2012, il participe à la création du parti Al Joumhouri en fusionnant avec d'autres formations centristes, mais s'en retire en 2013 pour reprendre son indépendance. Le parti a participé au gouvernement entre 2015 et 2017 au sein d'une coalition gouvernementale, période durant laquelle il a soutenu des politiques de réformes économiques libérales.",
      hist_pt:
        "Fondé clandestinement en 1986 par Hamma Hammami sous le nom de Parti Communiste des Ouvriers de Tunisie (PCOT), il a constitué une opposition marxiste-léniniste au régime de Ben Ali. Légalisé en 2011, il supprime la référence communiste de son nom en 2012. Il est l'une des principales composantes fondatrices du Front Populaire, une large coalition de partis de gauche et nationalistes qui a exercé une opposition au gouvernement de la Troïka de 2011 à 2014.",
      hist_alkarama:
        "Coalition politique lancée en 2019 par Seifeddine Makhlouf, Al Karama s'est construite sur une ligne islamiste radicale et un discours populiste à la droite d'Ennahdha. Le mouvement a attiré l'attention par ses méthodes de communication conflictuelles, ciblant violemment ses opposants, la presse et les institutions syndicales. Plusieurs de ses cadres dirigeants ont été visés par des poursuites judiciaires.",
      hist_attayar:
        "Créé en 2013 par Mohamed Abbou après sa démission du gouvernement de la Troïka, le Courant Démocrate est un parti social-démocrate. Son programme est historiquement centré sur la lutte contre la corruption financière et administrative, l'application de la loi et le renforcement des institutions étatiques. Le parti a connu une progression électorale en 2019 et a participé au gouvernement d'Elyes Fakhfakh en 2020, avant de s'opposer aux mesures présidentielles de 2021.",
      hist_ettakatol:
        "Le Forum Démocratique pour le Travail et les Libertés (FDTL), ou Ettakatol, a été fondé en 1994 par Mustapha Ben Jaafar et reconnu légalement en 2002. Membre de l'Internationale Socialiste, il s'agissait d'un parti d'opposition toléré sous Ben Ali. Après la révolution de 2011, il participe à la coalition gouvernementale de la Troïka aux côtés d'Ennahdha et du CPR. Mustapha Ben Jaafar préside alors l'Assemblée constituante. Cette alliance a entraîné par la suite une forte baisse de son électorat.",
      hist_aljoumhouri:
        "Pour comprendre Al Joumhouri, il faut remonter au Parti Démocrate Progressiste (PDP). Fondé en 1983 par Ahmed Néjib Chebbi, le PDP a été le principal parti d'opposition légale sous le régime de Ben Ali. En 2012, dans le but d'unifier la famille politique centriste face au gouvernement de la Troïka, le PDP fusionne avec d'autres formations (dont Afek Tounes) pour créer Al Joumhouri. La fusion échoue rapidement : Afek Tounes et plusieurs cadres se retirent, laissant Al Joumhouri amoindri sur le plan électoral au cours de la décennie suivante.",
      hist_baath:
        "Le parti Baath représente la branche tunisienne officielle du mouvement politique panarabe historique du même nom, né au Moyen-Orient. Présent de façon clandestine en Tunisie à partir des années 1950, il a opéré en marge de la politique officielle avant d'être légalisé après 2011. Son idéologie repose sur le nationalisme arabe unificateur. Son poids sur la scène politique et électorale tunisienne contemporaine est resté très limité.",
      hist_25jul:
        "Le Mouvement du 25-Juillet est une formation apparue à la suite des décisions du président Kaïs Saïed du 25 juillet 2021 (gel du parlement, renvoi du chef du gouvernement). Ce regroupement est composé de partisans de ces décisions et de comités de soutien au Président. Leur ligne politique défend un changement radical du système de gouvernance mis en place par la Constitution de 2014 et s'oppose au système des partis politiques traditionnels.",
      hist_tnp:
        "Le Parti Nationaliste Tunisien (TNP) est une formation politique qui s'est fait connaître publiquement au début de l'année 2023. Son discours et ses activités politiques sont presque exclusivement focalisés sur le rejet de la présence des migrants originaires d'Afrique subsaharienne sur le territoire tunisien. Le parti prône une définition stricte de l'identité nationale tunisienne, rejetant les affiliations africaines au profit d'un nationalisme local exacerbé.",
      hist_upl:
        "L'Union Patriotique Libre (UPL) a été créée en 2011 par l'homme d'affaires Slim Riahi. Le parti s'est démarqué lors de ses débuts par l'utilisation de campagnes de communication à très gros budget. Lors des élections législatives de 2014, il a obtenu la troisième place, ce qui lui a permis de participer au gouvernement de coalition. Le parti a cependant disparu de la scène politique quelques années plus tard, parallèlement aux poursuites judiciaires ayant visé son fondateur.",
      hist_watad:
        "Le Mouvement des Patriotes Démocrates (connu sous l'acronyme Watad) est un parti marxiste d'orientation panarabe. Avant 2011, il était très actif dans les milieux syndicaux et étudiants sous le régime de Ben Ali en tant qu'opposition non reconnue. Légalisé après la révolution, il devient une force influente de la gauche. L'histoire du parti a été marquée par l'assassinat en février 2013 de son secrétaire général, Chokri Belaïd, événement qui a déclenché une crise politique majeure en Tunisie.",
      hist_massar:
        "Issu de la fusion en 2012 du mouvement Ettajdid ( anciennement Parti Communiste Tunisien), du Parti du Travail Tunisien et de militants indépendants de gauche, Al Massar se positionne comme un parti social-démocrate, de gauche républicaine et laïque. Actif dans l'opposition à la Troïka au sein de l'Union pour la Tunisie, le parti a vu sa trajectoire compromise par la participation de son secrétaire général Samir Taïeb au gouvernement de Youssef Chahed (2016-2020), un choix qui a provoqué des démissions en cascade, fracturé sa base militante et conduit à sa marginalisation.",
      hist_tahya:
        "Créé au début de l'année 2019, Tahya Tounes est un parti personnel et un véhicule électoral bâti autour du chef du gouvernement de l'époque, Youssef Chahed. Né d'une lutte de factions au sein de Nidaa Tounes contre la faction du Président de la République, le parti s'est constitué depuis le pouvoir grâce au ralliement de députés et de cadres d'horizons divers (Coalition Nationale, Al Moubadara). Défendant un programme libéral sur le plan économique et une gestion technocratique de l'État, le parti a obtenu 14 sièges aux législatives de 2019 avant de disparaître du paysage politique après 2021.",
      hist_frontpopulaire:
        "Fondé en octobre 2012, le Front Populaire était une coalition hétéroclite rassemblant la gauche radicale (marxistes du Parti des Travailleurs, du Watad, trotskystes), des partis nationalistes arabes (nassériens du Courant Populaire, baathistes), ainsi que des courants sociaux-démocrates (Al Qotb) et écologistes. Fer de lance de l'opposition extra-parlementaire à la Troïka et aux islamistes, particulièrement après les assassinats de ses figures Chokri Belaïd et Mohamed Brahmi en 2013, le Front a obtenu 15 députés en 2014 avec un programme antilibéral et d'interventionnisme étatique. Il a fini par imploser en 2019 en raison de son incapacité à organiser l'opposition et de désaccords stratégiques insolubles entre ses composantes.",
      hist_pva:
        "Fondé en 2012 par Fayçal Tebbini, le Parti de la voix des agriculteurs (Sawt El Fellahin) est une formation agrarienne, souverainiste et conservatrice fortement ancrée dans le Nord-Ouest rural (Jendouba). Représenté à l'Assemblée des représentants du peuple entre 2014 et 2021, le parti s'est distingué par son opposition virulente à l'ALECA, à la privatisation des terres domaniales, aux réformes sociétales de la COLIBE et à Ennahdha comme au PDL, ainsi que par une rhétorique populiste défendant les petits producteurs et les régions intérieures marginalisées.",
      btn_hemicycle: "Mon hémicycle",
      hemicycle_title: "Votre hémicycle",
      hemicycle_subtitle: "Assemblée des Représentants du Peuple · 217 sièges",
      hemicycle_btn_export: "Exporter",
      hemicycle_loading: "Calcul de la composition parlementaire en cours…",
      hemicycle_reset_view: "Réinitialiser la sélection",
      hemicycle_groups_label: "Répartition parlementaire",
      hemicycle_view_parties: "Par partis",
      hemicycle_view_blocs: "Par blocs",
      hemicycle_back_results: "← Résultats",
      hemicycle_hover_hint: "Survolez un siège ou sélectionnez un groupe pour l'isoler.",
      hemicycle_edit_bloc: "Personnaliser le bloc",
      hemicycle_bloc_name_ph: "Nom du bloc parlementaire",
      hemicycle_logo_upload: "Importer un logo",
      hemicycle_logo_reset: "Réinitialiser",
      hemicycle_save: "Enregistrer",
      hemicycle_coalitions_title: "Majorités & Pactomètre",
      hemicycle_coalitions_sub: "Activez une coalition ou composez votre propre majorité parlementaire.",
      hemicycle_pactometer_open: "Composer une coalition",
      hemicycle_pactometer_close: "Fermer le pactomètre",
      hemicycle_coalition_name_ph: "Nom de la coalition…",
      hemicycle_coalition_default: "Coalition de majorité",
      hemicycle_coalition_custom_default: "Ma coalition",
      hemicycle_coalition_apply: "Appliquer",
      hemicycle_coalition_warning: "Alliance idéologiquement incompatible",
      hemicycle_coalition_need_more: "Encore {n} sièges pour la majorité",
      hemicycle_coalition_majority_reached: "Majorité atteinte ({n} / 217)",
      hemicycle_priorities_title: "Vos priorités par axe",
      hemicycle_priorities_sub: "Ajustez l'importance de chaque axe pour moduler les 217 sièges.",
      hemicycle_export_title: "Exporter la carte de l'hémicycle",
      hemicycle_export_sub: "Personnalisez l'aperçu avant téléchargement",
      hemicycle_export_dl: "Télécharger en PNG",
      hemicycle_export_opt_blocs: "Vue par blocs parlementaires",
      hemicycle_export_opt_coalition: "Inclure la coalition sélectionnée",
      hemicycle_export_opt_list: "Détail des sièges",
      btn_retry: "Réessayer",
      hemicycle_majority_svg: "MAJORITÉ",
      hemicycle_seats_svg: "SIÈGES",
      hemicycle_priority_ignored: "Ignoré",
      hemicycle_seats_unit: "sièges",
      hemicycle_coalition_majority: "Majorité absolue",
      hemicycle_no_coalition: "Aucune coalition compatible n'atteint les 109 sièges. Utilisez le pactomètre pour explorer d'autres alliances.",
      hemicycle_edit_coalition: "Renommer / logo",
      hemicycle_empty_body:
        "Vous n'avez pas encore passé le quiz. Répondez au questionnaire pour générer la composition de votre parlement.",
      detail_type_party: "Parti politique",
      detail_type_personality: "Personnalité politique",
      detail_compatibility: "Compatibilité",
      detail_far_profile: "Profil éloigné",
      detail_axes_title: "Comparaison sur les 7 axes",
      detail_axes_sub: "Classés du plus grand écart au plus petit",
      detail_history_title: "Aperçu historique",
      detail_disagreements_title: "Principaux désaccords",
      detail_agreements_title: "Points d'accord forts",
      detail_not_found_title: "Profil introuvable",
      detail_not_found_body:
        "Impossible d'afficher le détail pour ce parti ou cette personnalité.",
      detail_back_results: "← Retour aux résultats",

      nav_home: "Accueil",
      nav_test: "Test",
      nav_results: "Résultats",
      nav_hemicycle: "Hémicycle",

      home_headline: "Où vous situez-vous en politique tunisienne ?",
      home_pitch: "73 affirmations, ~10 min, sans compte. Positionnez-vous sur 7 axes, comparez-vous aux partis et figures historiques, et simulez votre hémicycle.",
      home_cta_start: "Lancer le test",
      home_cta_link: "Ouvrir un lien de résultats",
      home_duration: "~10 min",
      home_saved_eyebrow: "Dernier profil enregistré",
      home_saved_open: "Voir mes résultats",
      home_bento_parties_label: "Partis tunisiens comparés",
      home_bento_seats_label: "Sièges simulés à l'ARP",
      home_explorer_title: "Explorer les 7 axes",
      home_explorer_hint: "Touchez un axe pour voir ce qu'il mesure.",
      home_intl_title: "Équivalents internationaux",
      home_intl_sub: "Comparez aussi votre profil avec les forces politiques locales.",

      ax_desc_pana: "Mesure la priorité donnée à l'unité arabe face à la souveraineté et à l'identité nationale tunisienne.",
      ax_desc_coop: "Oppose l'ouverture internationale et le libre-échange à la protection économique et politique nationale.",
      ax_desc_econ: "Évalue la place souhaitée pour l'État et la redistribution face à l'initiative privée et au marché.",
      ax_desc_reli: "Situe la relation entre référentiel religieux islamique et séparation du politique et du religieux.",
      ax_desc_soci: "Compare l'attachement aux valeurs traditionnelles et familiales à l'extension des libertés individuelles.",
      ax_desc_demo: "Oppose les institutions représentatives et contre-pouvoirs à un pouvoir exécutif fort et concentré.",
      ax_desc_decent: "Évalue l'autonomie des régions et municipalités face à la centralisation des décisions à Tunis.",

      instr_perspective_label: "Perspective des résultats",
      instr_perspective_note: "En choisissant France, Belgique ou Québec, le parti équivalent local s'affichera à côté du parti tunisien.",
      instr_standard: "Standard",
      instr_equivalent: "Équivalent",

      quiz_remaining: "{n} restantes",
      quiz_context_toggle: "Note de contexte",

      open_link_title: "Ouvrir un lien de résultats",
      open_link_sub: "Collez une URL complète, un fragment #s=… ou un code v3~…",
      open_link_placeholder: "https://…/results.html#s=v3~… ou v3~…",
      open_link_submit: "Afficher le profil",
      open_link_error: "Lien ou code invalide. Vérifiez qu'il contient #s=… ou v3~…",
      open_link_outdated: "Ce lien de partage n'est plus à jour. Veuillez refaire le test pour générer un nouveau lien.",

      tab_profile: "Profil",
      tab_compass: "Boussole",
      tab_ranking: "Classement",
      tab_refine: "Affiner",
      rank_parties: "Partis",
      rank_personalities: "Personnalités",
      action_share: "Partager",
      action_export: "Exporter",
      action_hemicycle: "Hémicycle",
      action_link: "Lien",
      action_compare: "Comparer",
      action_redo: "Refaire",
      share_return_mine: "Mon profil",
      share_banner_sub: "Consultez ce positionnement ou comparez-le au vôtre.",
      share_compare_cta: "Comparer",
      compare_title: "Comparateur de profils",
      compare_sub: "Visualisez les accords et divergences entre deux résultats",
      compare_you_label: "Vous",
      compare_friend_label: "Ami",
      compare_input_label: "Lien ou code de votre ami",
      compare_input_label_a: "Lien ou code du profil A",
      compare_input_label_b: "Lien ou code du profil B",
      compare_input_placeholder: "https://…/results.html#s=v3~… ou v3~…",
      compare_submit: "Comparer les profils",
      compare_change_friend: "Changer d'ami",
      compare_compatibility: "Compatibilité politique",
      compare_same_party: "Même parti le plus proche",
      compare_diff_party: "Partis différents",
      compare_compass_title: "Boussole comparative",
      compare_compass_sub: "Votre position et celle de votre ami parmi les partis",
      compare_axes_title: "Écarts sur les 7 axes",
      compare_parties_title: "Comparaison sur les partis",
      compare_parties_sub: "Vos partis favoris et les plus grands écarts d'affinité",
      compare_biggest_agree: "Plus grand accord",
      compare_biggest_clash: "Plus grand désaccord",
      compare_gap: "Écart",
      compare_badges_title: "Badges & duels",
      compare_badges_common: "En commun",
      compare_badges_only: "Uniquement {name}",
      compare_badges_none: "Aucun badge en commun.",
      compare_error_invalid: "Lien ou code invalide. Vérifiez qu'il contient #s=… ou v3~…",
      compare_error_outdated: "Ce lien de partage n'est plus à jour. Demandez un nouveau lien généré après le test.",
      compare_pop_label: "Populisme",
      refine_reset: "Réinitialiser",
      weight_low: "Faible",
      weight_normal: "Normal",
      weight_high: "Important",
      weight_priority: "Prioritaire",
      prog_card_title: "Affiner votre profil",
      prog_card_title_done: "Parcours complet",
      prog_card_sub: "Complétez les étapes facultatives sans perdre vos réponses actuelles.",
      prog_card_sub_done: "Toutes les étapes du test ont été complétées.",
      prog_step_main: "Questions principales ({count} / {total})",
      prog_step_context: "Questions contextuelles ({count} / {total})",
      prog_step_duels: "Duels bonus ({count} / {total})",
      prog_status_done: "Terminé",
      prog_btn_complete: "Compléter",
      prog_btn_duels: "Faire les duels",
      prog_btn_review_duels: "Revoir",
      share_resume_cta: "Reprendre le test",
      share_restore_cta: "Importer ce profil",
      share_update_cta: "Mettre à jour ({count} q.)",
      share_banner_outdated_sub: "Ce lien date d'une version antérieure : {count} question(s) modifiée(s) ou ajoutée(s) ont été exclues du calcul.",
      quiz_update_title: "Questionnaire mis à jour",
      quiz_update_body: "{count} question(s) modifiée(s) ou ajoutée(s) nécessitent votre réponse. Vos {valid} autres réponses ont été conservées et vos scores recalculés.",
      share_save_hint: "Ce lien unique permet aussi de sauvegarder votre progression et de reprendre le test plus tard, sur n'importe quel appareil.",
      results_stage_provisional: "Classification provisoire selon vos réponses fournies pour l’instant — les positions des partis et personnalités s’ajustent si vous complétez les questions contextuelles.",
      ranking_stage_provisional: "Classification des partis et personnalités selon vos réponses fournies pour l’instant (questions principales uniquement).",
    },

    en: {
      site_title: "TUNISIAN VALUES",
      site_subtitle: "TUNISIAN POLITICAL TEST",

      hero_description:
        "Discover your political orientations through a questionnaire adapted to the Tunisian context.",
      cta_start: "TAKE THE TEST",
      card_what_title: "WHAT IS TUNISIAN VALUES?",
      card_what_meta:
        "73 questions (+ 25 optional) • 7 political axes • ~10 minutes",
      card_what_body:
        'TunisianValues is a political quiz adapted to the Tunisian context. You will respond to 73 main statements (+ 25 optional contextual ones) according to your level of agreement, from "Strongly Agree" to "Strongly Disagree."',
      card_axes_title: "7 POLITICAL AXES",
      card_axes_meta: "A multidimensional analysis of your values",
      card_axes_body:
        "At the end, your answers will place you on 7 major axes reflecting the different political sensibilities in Tunisia: Pan-Arabism, International Cooperation, Economy, Religion, Society, Democracy and Governance.",
      section_axes_title: "THE 7 AXES ANALYZED",
      section_axes_sub:
        "Your position on the major issues of Tunisian politics",
      footer_copy: "© 2026 TunisianValues.",

      instructions_title: "INSTRUCTIONS",
      instructions_body:
        "You will be presented with a series of statements. For each one, choose the option that best corresponds to your opinion.",
      btn_start: "START",
      btn_back_home: "Back to home",

      quiz_loading: "Loading...",
      quiz_question_of: "Question {n} of {total}",
      ans_agree_strong: "Strongly Agree",
      ans_agree: "Agree",
      ans_neutral: "Neutral",
      ans_disagree: "Disagree",
      ans_disagree_strong: "Strongly Disagree",
      btn_prev: "← Previous",
      quiz_context_badge: "Contextual Note",
      quiz_context_btn: "View contextual background",
      quiz_context_hint: "Show political & historical context",
      quiz_context_close: "Close",
      opt_context_mode:
        "Enable contextual background notes (political history & institutions)",

      quiz_intermission_title: "MAIN PART COMPLETED!",
      quiz_intermission_text:
        "You have answered all the basic questions. You can now view your results, or continue with a few optional contextual questions on specific topics (Palestine, environment, historical heritage...) to refine your profile.",
      btn_results_now: "View my results",
      btn_continue_context: "Refine with contextual questions",

      results_title: "Your Results",
      results_closest_party: "Closest Party",
      results_closest_personality: "Closest Personality",
      results_no_personality: "No close figure",
      results_opposite_party: "Most opposed party",
      results_opposite_personality: "Most opposed personality",
      opp_panel_title: "Political opponents",
      opp_role_opposed_party: "Most opposed party",
      opp_role_rival_party: "Rival party",
      opp_tip_opposed: "Most opposite ideological direction across the 7 axes (cosine: {c})",
      opp_tip_rival: "Same ideological space (cosine: {c}), but sharp gap on {ax} ({g} pts)",
      opp_tip_rival_axes: "Common ground on {s} ({sd} pts), but sharp clash on {c} ({cd} pts)",
      opp_q_shared_prompt: "Common ground with your rival?",
      opp_q_clash_prompt: "Main point of disagreement?",
      opp_q_scope_prompt: "Which parties to include?",
      opp_opt_auto: "Automatic",
      opp_scope_active_full: "Active parties",
      opp_scope_all_full: "All parties",
      opp_back: "Back",
      results_populism_gap: "Populism",
      results_your_answer: "Your answer",
      results_you_short: "You",
      results_uncertain_title: "Uncertain result",
      results_uncertain_body:
        'You answered "Neutral" to the majority of questions (>50%). You are likely Independent.',
      results_populism: "Populism",
      pop_badge_leaning: "Populist leaning",
      pop_badge_strong: "Populist",
      pop_level_very_low: "Very low",
      pop_level_moderate: "Moderate",
      pop_level_high: "High",
      pop_level_very_high: "Very high",
      results_independent: "Independent / No Affiliation",
      results_compass_title: "Political Compass",
      results_compass_sub: "Your position among Tunisian parties",
      results_special_title: "Special Positions",
      results_axes_title: "Political axes",
      results_refine_title: "Refine your profile and priorities",
      results_refine_body:
        "Assign an importance to each axis to adjust the calculation.",
      btn_recalculate: "Recalculate",
      results_ranking_title: "View detailed rankings",
      results_intl_title: "International Equivalents",
      results_intl_sub:
        "Discover which party or movement matches your values in France, Belgium, and Quebec.",
      results_intl_fr: "France",
      results_intl_be: "Belgium",
      results_intl_qc: "Quebec",
      results_intl_no_match:
        "No direct equivalent in this country (specific to the Tunisian political landscape)",
      btn_export: "Export my results",
      btn_share: "Share my results",
      btn_redo: "Retake the Quiz",
      legend_you: "You",
      legend_party: "Party",
      compass_x_left: "SOCIALISM",
      compass_x_right: "LIBERALISM",
      compass_y_top: "DEMOCRACY",
      compass_y_bottom: "AUTHORITARIANISM",
      result_incompatible: "Incompatible",
      neutral_pct: "Neutral",

      // --- SHARING ---
      share_modal_title: "Share my results",
      share_modal_sub:
        "Generate a compact link with your name to share with friends",
      share_name_label: "Your name or nickname (optional):",
      share_name_placeholder: "E.g., Sami, Yasmine...",
      share_link_label: "Shareable link:",
      share_btn_copy: "Copy link",
      share_btn_copied: "Copied!",
      share_copied: "Link copied!",
      share_shared_by: "Political profile shared by {name}",
      share_shared_by_anon: "Shared political profile",
      share_cta_take_test: "Take the test yourself",
      share_outdated_title: "Outdated share link",
      share_outdated_body:
        "This link uses an older format that is no longer supported. Please retake the test to generate an updated share link.",
      results_no_data_title: "No results found",
      results_no_data_body:
        "You haven't taken the test yet. Answer the questionnaire to discover your political profile.",
      results_no_data_cta: "Start the test",

      ax_pana: "Pan-Arabism",
      ax_coop: "Cooperation",
      ax_econ: "Economy",
      ax_reli: "Religion",
      ax_soci: "Society",
      ax_demo: "Democracy",
      ax_decent: "Governance",

      ax_pana_left: "Pan-Arabism",
      ax_pana_right: "Nationalism",
      ax_coop_left: "Internationalism",
      ax_coop_right: "Sovereigntism",
      ax_econ_left: "Socialism",
      ax_econ_right: "Liberalism",
      ax_reli_left: "Islamism",
      ax_reli_right: "Secularism",
      ax_soci_left: "Conservatism",
      ax_soci_right: "Progressivism",
      ax_demo_left: "Democracy",
      ax_demo_right: "Authoritarianism",
      ax_decent_left: "Decentralization",
      ax_decent_right: "Centralization",

      export_title: "Export my results",
      export_sub: "Customize your image before downloading",
      export_sections: "Sections",
      export_opt_bars: "Political bars",
      export_opt_compass: "Political compass",
      export_opt_icons: "Special positions",
      export_opt_opponents: "Political opponents",
      export_icons_label: "Icons to display",
      export_preview_label: "Preview",
      btn_cancel: "Cancel",
      btn_download: "Download",
      btn_generating: "Generating…",
      export_profile_label: "Closest profile",
      export_date_label: "My political profile",

      spec_25juillet: "Support for July 25th",
      spec_maghreb: "Maghreb Union",
      spec_monarchie: "Monarchist",
      spec_ugtt: "Support for UGTT",
      spec_ks: "Pro-Kais Saied",
      spec_2011: "Against the revolution",
      spec_afrique: "African Union",
      spec_fsn: "Pro-NSF",
      spec_bourguibiste: "Bourguibist",
      spec_benaliste: "Ben Alist",
      spec_environnement: "Environmentalist",
      spec_pana_no_arab: "Tunisianism",
      spec_anticapitaliste: "Anticapitalist",
      spec_uget: "UGET",
      spec_ugte: "UGTE",
      spec_courant_bourguibiste: "Bourguibism",
      spec_courant_youssefiste: "Youssefism",
      spec_regime_parlementaire: "Parliamentary regime",
      spec_regime_presidentiel: "Presidential regime",
      spec_lang_fr: "Preservation of the French language",
      spec_lang_en: "Transition to the English language",
      spec_pro_ivd: "Pro-TDC (IVD)",
      spec_pro_nidaa_reconcil: "Nidaa Tounes' vision of reconciliation",
      spec_geo_ukraine: "Support Ukraine",
      spec_geo_russie: "Support Russia",
      spec_geo_maduro: "Support Chavismo",
      spec_geo_ven_opp: "Support for the Venezuelan opposition",
      spec_geo_sahara_polisario: "Support for Western Sahara independence",
      spec_geo_sahara_maroc: "Support for Moroccan sovereignty over Western Sahara",
      spec_geo_libye_tripoli: "Support for the Libyan Government of National Unity",
      spec_geo_libye_benghazi: "Support for the Libyan Government of National Stability",

      btn_continue_duels: "Bonus duels (9 face-offs)",
      duels_intro_title: "Bonus duels (optional)",
      duels_intro_text:
        "9 quick head-to-head choices (Tunisian debates and real conflicts). These choices only add medallions to your results without changing your scores.",
      duels_series_tunisie: "Tunisia",
      duels_series_conflits: "Conflicts",
      duels_series_tn_count: "5 duels · Campus, history, institutions",
      duels_series_cf_count: "4 duels · Ukraine, Venezuela, Sahara, Libya",
      btn_start_duels: "Start duels",
      btn_skip_to_results: "Skip to results",
      duel_selected_badge: "Selected",
      duel_hint_keys: "Shortcuts: ← / → to choose, Space for neutral",

      compass_x_select: "Horizontal Axis (X)",
      compass_y_select: "Vertical Axis (Y)",

      // History Tabs
      btn_read_history: "Historical overview",
      hist_ennahdha:
        "Originating from the Islamic Tendency Movement, Ennahdha has often been described as having ideological affinities and historical links with the Muslim Brotherhood, though these ties are contested and denied by the party itself. After 2011, it became a central actor in Tunisia’s political landscape, presenting itself as a conservative democratic Muslim party. Its time in power was marked by controversies, including accusations of opaque financial management and alleged links to jihadist recruitment networks during the early transition period. Over the following decade, its ideological ambiguity and governance record contributed to growing mistrust, and it was widely blamed by its critics for the economic crisis and institutional deadlock.",
      hist_pdl:
        "Created in 2013 as the Destourian Movement, the party was renamed in 2016 upon Abir Moussi's election to its presidency. It presents itself as the heir to Habib Bourguiba's Neo-Destour and Ben Ali's Democratic Constitutional Rally (RCD). The PDL bases its platform on strict opposition to political Islam and rejects the political transition process initiated in 2011, advocating for a return to a strong centralized state.",
      hist_echaab:
        "Legalized in 2011, the Echaab Movement is an Arab nationalist party of Nasserist ideology. It initially joined the Popular Front, a coalition of left-wing parties, before withdrawing in 2013. Its political orientation blends pan-Arab nationalism, economic sovereignty, and a central role for the state. It formed a joint parliamentary bloc with the Democratic Current between 2019 and 2021, and positioned itself in favor of the parliamentary suspension measures taken in July 2021.",
      hist_afek:
        "Founded in March 2011, Afek Tounes is a party with a liberal orientation both economically and societally. In 2012, it participated in creating the Al Joumhouri party by merging with other centrist formations, but withdrew in 2013 to regain its independence. The party participated in the government between 2015 and 2017 within a governing coalition, during which time it supported liberal economic reform policies.",
      hist_pt:
        "Founded clandestinely in 1986 by Hamma Hammami under the name Communist Workers' Party of Tunisia (PCOT), it formed a Marxist-Leninist opposition to Ben Ali's regime. Legalized in 2011, it dropped the communist reference from its name in 2012. It was one of the main founding components of the Popular Front, a broad coalition of left-wing and nationalist parties that opposed the Troika government from 2011 to 2014.",
      hist_alkarama:
        "Founded in 2019 by Seifeddine Makhlouf, the Al Karama Coalition established itself around a radical Islamist line and a populist discourse positioned to the right of Ennahdha. The movement drew attention for its confrontational communication methods, aggressively targeting its opponents, the press, and trade union institutions. Several of its senior leaders have been the subject of legal proceedings.",
      hist_attayar:
        "Created in 2013 by Mohamed Abbou following his resignation from the Troika government, the Democratic Current is a social-democratic party. Its program has historically focused on fighting financial and administrative corruption, applying the law, and strengthening state institutions. The party experienced electoral growth in 2019 and participated in Elyes Fakhfakh's government in 2020, before opposing the presidential measures of 2021.",
      hist_ettakatol:
        "The Democratic Forum for Labour and Liberties (FDTL), or Ettakatol, was founded in 1994 by Mustapha Ben Jaafar and legally recognized in 2002. A member of the Socialist International, it was an opposition party tolerated under Ben Ali. After the 2011 revolution, it participated in the Troika government coalition alongside Ennahdha and the CPR. Mustapha Ben Jaafar then presided over the Constituent Assembly. This alliance subsequently led to a sharp decline in its electorate.",
      hist_aljoumhouri:
        "To understand Al Joumhouri, one must trace back to the Progressive Democratic Party (PDP). Founded in 1983 by Ahmed Nejib Chebbi, the PDP was the main legal opposition party under Ben Ali's regime. In 2012, aiming to unify the centrist political family against the Troika government, the PDP merged with other formations (including Afek Tounes) to create Al Joumhouri. The merger quickly failed: Afek Tounes and several executives withdrew, leaving Al Joumhouri electorally diminished over the following decade.",
      hist_baath:
        "The Ba'ath party represents the official Tunisian branch of the historic pan-Arab political movement of the same name, which originated in the Middle East. Present clandestinely in Tunisia from the 1950s, it operated on the margins of official politics before being legalized after 2011. Its ideology is based on unifying Arab nationalism. Its weight on the contemporary Tunisian political and electoral scene has remained very limited.",
      hist_25jul:
        "The July 25 Movement is a formation that emerged following President Kais Saied's decisions on July 25, 2021 (freezing parliament, dismissing the head of government). This grouping consists of supporters of these decisions and presidential support committees. Their political line advocates a radical change to the governance system established by the 2014 Constitution and opposes the traditional political party system.",
      hist_tnp:
        "The Tunisian Nationalist Party (TNP) is a political formation that became publicly known in early 2023. Its discourse and political activities are almost exclusively focused on rejecting the presence of migrants from Sub-Saharan Africa on Tunisian territory. The party advocates a strict definition of Tunisian national identity, rejecting African affiliations in favor of heightened local nationalism.",
      hist_upl:
        "The Free Patriotic Union (UPL) was created in 2011 by businessman Slim Riahi. The party stood out in its early days by using very high-budget communication campaigns. In the 2014 legislative elections, it secured third place, which allowed it to participate in the coalition government. However, the party disappeared from the political scene a few years later, parallel to the legal proceedings targeting its founder.",
      hist_watad:
        "The Movement of Democratic Patriots (known by the acronym Watad) is a Marxist party with a pan-Arab orientation. Before 2011, it was highly active in union and student circles under the Ben Ali regime as an unrecognized opposition. Legalized after the revolution, it became an influential force on the left. The party's history was marked by the February 2013 assassination of its secretary general, Chokri Belaid, an event that triggered a major political crisis in Tunisia.",
      hist_massar:
        "Born in 2012 from the merger of the Ettajdid movement (successor to the Tunisian Communist Party), the Tunisian Labour Party, and independent leftists, Al Massar is a secular social-democratic party. Prominent in opposing the Troika through the Union for Tunisia alliance, the party's standing was deeply damaged when its secretary-general, Samir Taïeb, joined Youssef Chahed's coalition cabinet (2016–2020). This decision triggered internal resignations, alienated its activist base, and led to its total electoral collapse in 2019.",
      hist_tahya:
        "Launched in early 2019, Tahya Tounes functioned primarily as a personal political vehicle engineered by and for then-Prime Minister Youssef Chahed. Emerging from an internal power struggle within Nidaa Tounes against Hafedh Caïd Essebsi's faction, the party was built from within state apparatus by recruiting parliamentary defectors (National Coalition bloc) and former regime figures (Al Moubadara). Running on an economically liberal and technocratic platform, it secured 14 seats in the 2019 elections before rapidly disintegrating and vanishing from the political arena after 2021.",
      hist_frontpopulaire:
        "Established in October 2012, the Popular Front was a broad and diverse coalition uniting radical leftists (Marxists from the Workers' Party and Watad, Trotskyists), Arab nationalists (Nasserists from the Popular Current, Ba'athists), as well as social-democrats (Al Qotb) and environmentalists. Acting as the core opposition to the Troika and Islamist governance—especially following the 2013 assassinations of Chokri Belaid and Mohamed Brahmi—it won 15 seats in 2014 on an anti-austerity, state-interventionist platform. The coalition ultimately imploded in 2019 due to bitter personal rivalries and strategic divergences among its factions.",
      hist_pva:
        "Founded in 2012 by Fayçal Tebbini, the Farmers' Voice Party (Sawt El Fellahin) is an agrarian, sovereignist, and socially conservative party rooted in Tunisia's rural northwest (Jendouba). Represented in parliament from 2014 to 2021, it stood out for its fierce opposition to the EU-Tunisia DCFTA (ALECA), state land privatization, COLIBE social reforms, and both Ennahdha and the PDL, pairing populist anti-corruption rhetoric with the defense of small farmers and marginalized interior regions.",
      btn_hemicycle: "My parliament",
      hemicycle_title: "Your Parliament",
      hemicycle_subtitle: "Assembly of the Representatives of the People · 217 seats",
      hemicycle_btn_export: "Export",
      hemicycle_loading: "Calculating parliamentary composition…",
      hemicycle_reset_view: "Reset selection",
      hemicycle_groups_label: "Parliamentary breakdown",
      hemicycle_view_parties: "By parties",
      hemicycle_view_blocs: "By blocs",
      hemicycle_back_results: "← Results",
      hemicycle_hover_hint: "Hover a seat or select a group to highlight it.",
      hemicycle_edit_bloc: "Customize bloc",
      hemicycle_bloc_name_ph: "Parliamentary bloc name",
      hemicycle_logo_upload: "Upload logo",
      hemicycle_logo_reset: "Reset",
      hemicycle_save: "Save",
      hemicycle_coalitions_title: "Majorities & Pactometer",
      hemicycle_coalitions_sub: "Select a compatible majority or build your own coalition.",
      hemicycle_pactometer_open: "Build coalition",
      hemicycle_pactometer_close: "Close builder",
      hemicycle_coalition_name_ph: "Coalition name…",
      hemicycle_coalition_default: "Majority Coalition",
      hemicycle_coalition_custom_default: "My Coalition",
      hemicycle_coalition_apply: "Apply",
      hemicycle_coalition_warning: "Ideologically incompatible alliance",
      hemicycle_coalition_need_more: "{n} more seats needed for majority",
      hemicycle_coalition_majority_reached: "Majority reached ({n} / 217)",
      hemicycle_priorities_title: "Your axis priorities",
      hemicycle_priorities_sub: "Adjust the importance of each axis to redistribute the 217 seats.",
      hemicycle_export_title: "Export parliament card",
      hemicycle_export_sub: "Customize preview before download",
      hemicycle_export_dl: "Download PNG",
      hemicycle_export_opt_blocs: "Parliamentary blocs view",
      hemicycle_export_opt_coalition: "Include selected coalition",
      hemicycle_export_opt_list: "Seat breakdown list",
      btn_retry: "Retry",
      hemicycle_majority_svg: "MAJORITY",
      hemicycle_seats_svg: "SEATS",
      hemicycle_priority_ignored: "Ignored",
      hemicycle_seats_unit: "seats",
      hemicycle_coalition_majority: "Absolute majority",
      hemicycle_no_coalition: "No compatible coalition reaches 109 seats. Use the builder to explore custom alliances.",
      hemicycle_edit_coalition: "Rename / logo",
      hemicycle_empty_body:
        "You haven't taken the quiz yet. Complete the questionnaire to generate your parliament composition.",
      detail_type_party: "Political party",
      detail_type_personality: "Political figure",
      detail_compatibility: "Match",
      detail_far_profile: "Distant profile",
      detail_axes_title: "Comparison across the 7 axes",
      detail_axes_sub: "Sorted from largest gap to smallest",
      detail_history_title: "Historical overview",
      detail_disagreements_title: "Main disagreements",
      detail_agreements_title: "Strong points of agreement",
      detail_not_found_title: "Profile not found",
      detail_not_found_body:
        "Unable to display details for this party or personality.",
      detail_back_results: "← Back to results",

      nav_home: "Home",
      nav_test: "Test",
      nav_results: "Results",
      nav_hemicycle: "Hemicycle",

      home_headline: "Where do you stand in Tunisian politics?",
      home_pitch: "73 statements, ~10 min, no account needed. Map yourself across 7 axes, compare with parties and historical figures, and simulate your parliament.",
      home_cta_start: "Start the test",
      home_cta_link: "Open a results link",
      home_duration: "~10 min",
      home_saved_eyebrow: "Last saved profile",
      home_saved_open: "View my results",
      home_bento_parties_label: "Tunisian parties compared",
      home_bento_seats_label: "Simulated ARP seats",
      home_explorer_title: "Explore the 7 axes",
      home_explorer_hint: "Tap an axis to see what it measures.",
      home_intl_title: "International equivalents",
      home_intl_sub: "Compare your profile with local political forces too.",

      ax_desc_pana: "Measures the priority given to Arab unity versus Tunisian national identity and interests.",
      ax_desc_coop: "Contrasts international openness and cooperation with national political and economic sovereignty.",
      ax_desc_econ: "Assesses the preferred role of the state and redistribution versus private enterprise and markets.",
      ax_desc_reli: "Places the relationship between Islamic political reference and state-religion separation.",
      ax_desc_soci: "Compares attachment to traditional and family values against expanding individual liberties.",
      ax_desc_demo: "Contrasts representative institutions and checks and balances with concentrated executive power.",
      ax_desc_decent: "Evaluates regional and municipal autonomy versus centralized decision-making in Tunis.",

      instr_perspective_label: "Results perspective",
      instr_perspective_note: "Choosing France, Belgium or Québec displays the closest local equivalent alongside the Tunisian party.",
      instr_standard: "Standard",
      instr_equivalent: "Equivalent",

      quiz_remaining: "{n} left",
      quiz_context_toggle: "Context note",

      open_link_title: "Open a results link",
      open_link_sub: "Paste a full URL, a #s=… fragment, or a bare v3~… code",
      open_link_placeholder: "https://…/results.html#s=v3~… or v3~…",
      open_link_submit: "View profile",
      open_link_error: "Invalid link or code. Make sure it contains #s=… or v3~…",
      open_link_outdated: "This share link is out of date. Please retake the test to generate a new link.",

      tab_profile: "Profile",
      tab_compass: "Compass",
      tab_ranking: "Ranking",
      tab_refine: "Refine",
      rank_parties: "Parties",
      rank_personalities: "Figures",
      action_share: "Share",
      action_export: "Export",
      action_hemicycle: "Hemicycle",
      action_link: "Link",
      action_compare: "Compare",
      action_redo: "Retake",
      share_return_mine: "My profile",
      share_banner_sub: "View this profile or compare it with your own.",
      share_compare_cta: "Compare",
      compare_title: "Profile comparator",
      compare_sub: "Visualize agreements and differences between two results",
      compare_you_label: "You",
      compare_friend_label: "Friend",
      compare_input_label: "Your friend's link or code",
      compare_input_label_a: "Profile A link or code",
      compare_input_label_b: "Profile B link or code",
      compare_input_placeholder: "https://…/results.html#s=v3~… or v3~…",
      compare_submit: "Compare profiles",
      compare_change_friend: "Change friend",
      compare_compatibility: "Political compatibility",
      compare_same_party: "Same closest party",
      compare_diff_party: "Different parties",
      compare_compass_title: "Comparative compass",
      compare_compass_sub: "Your position and your friend's among Tunisian parties",
      compare_axes_title: "Gaps across the 7 axes",
      compare_parties_title: "Party comparison",
      compare_parties_sub: "Your top parties and biggest affinity gaps",
      compare_biggest_agree: "Closest match",
      compare_biggest_clash: "Biggest divide",
      compare_gap: "Gap",
      compare_badges_title: "Badges & duels",
      compare_badges_common: "In common",
      compare_badges_only: "Only {name}",
      compare_badges_none: "No badges in common.",
      compare_error_invalid: "Invalid link or code. Make sure it contains #s=… or v3~…",
      compare_error_outdated: "This share link is outdated. Ask for a newly generated link.",
      compare_pop_label: "Populism",
      refine_reset: "Reset",
      weight_low: "Low",
      weight_normal: "Normal",
      weight_high: "Important",
      weight_priority: "Priority",
      prog_card_title: "Refine your profile",
      prog_card_title_done: "Full journey complete",
      prog_card_sub: "Complete the optional steps without losing your current answers.",
      prog_card_sub_done: "All steps of the test have been completed.",
      prog_step_main: "Main questions ({count} / {total})",
      prog_step_context: "Contextual questions ({count} / {total})",
      prog_step_duels: "Bonus duels ({count} / {total})",
      prog_status_done: "Done",
      prog_btn_complete: "Complete",
      prog_btn_duels: "Take duels",
      prog_btn_review_duels: "Review",
      share_resume_cta: "Resume test",
      share_restore_cta: "Import profile",
      share_update_cta: "Update ({count} q.)",
      share_banner_outdated_sub: "This link comes from an earlier version: {count} modified or newly added question(s) were excluded from scoring.",
      quiz_update_title: "Questionnaire updated",
      quiz_update_body: "{count} modified or newly added question(s) need your answer. Your {valid} other answers were kept and scores recalculated.",
      share_save_hint: "This single link also saves your progress so you can resume the test later on any device.",
      results_stage_provisional: "Provisional classification based on the answers you have provided so far — party and personality positions adjust if you complete the contextual questions.",
      ranking_stage_provisional: "Classification of parties and personalities based on the answers provided so far (main questions only).",
    },
  };

  const questionsEN = {
    pana_alliances:
      "Tunisia should prioritize alliances with Arab countries over other regions.",
    pana_unity:
      "The political and economic unity of the Arab world is a priority objective.",
    pana_culture:
      "Artistic and cultural competitions at the Arab world level should be developed.",
    pana_identity: "Tunisians primarily share an Arab identity.",
    pana_army: "A common Arab army would be beneficial to Tunisia's security.",
    pana_conflict:
      "Tunisia should automatically support its Arab neighbors in conflicts with non-Arab countries.",
    pana_afro: "Tunisia is more Arab than African.",
    pana_national_interest:
      "Tunisia must above all defend its national interests, even against Arab countries.",
    pana_independent:
      "Tunisian policies should be designed independently of Arab world priorities.",
    pana_distinct_culture:
      "Tunisian culture is distinct and must be protected from external influences, including from the Arab world.",
    pana_diplo:
      "Tunisia's diplomatic decisions should not be influenced by Arab causes that do not directly concern it.",
    pana_no_arab: "The Arab world does not exist.",
    coop_active:
      "Tunisia must actively participate in international organizations.",
    coop_treaties:
      "International treaties are necessary to protect Tunisian interests.",
    coop_west_partners:
      "Tunisia should strengthen its partnerships with Western powers such as France, Italy, or the United States.",
    coop_fdi:
      "Openness to foreign investment is essential for the country's development.",
    coop_peacekeeping:
      "Tunisia should engage in humanitarian and peacekeeping missions abroad.",
    coop_sovereignty:
      "Tunisia must remain in control of its own political choices, even at the cost of international isolation.",
    coop_bad_institutions:
      "International institutions do not respect Tunisia's sovereignty and do not protect its fundamental interests.",
    coop_autonomy:
      "Tunisia should reduce its dependence on foreign aid and partnerships.",
    coop_neutrality:
      "Tunisia would benefit from following the Bourguibist doctrine of neutrality and non-interference in external conflicts.",
    econ_state_control:
      "The Tunisian state must control strategic economic sectors such as energy, transport, and telecommunications.",
    econ_services:
      "Essential public services such as health and education must remain free and accessible to all, even if this requires raising taxes.",
    econ_no_private: "Private companies must be abolished.",
    econ_regulation:
      "Large private companies must be regulated to prevent abuses.",
    econ_redistribution:
      "Redistribution of wealth is essential to reduce inequalities.",
    econ_competition:
      "Free competition stimulates innovation and economic growth.",
    econ_tax_cuts: "Corporate taxes should be reduced to encourage investment.",
    econ_private_eff:
      "The private sector is more efficient than the state in economic management.",
    econ_privatization:
      "The privatization of some state-owned companies would be beneficial.",
    econ_inequality: "Inequalities are inevitable in a prosperous economy.",
    econ_subsidies:
      "The state should massively subsidize bread, fuel and electricity.",
    econ_phd_jobs:
      "The Tunisian state should exceptionally recruit unemployed PhD holders to resolve the employment crisis in higher education.",
    econ_corrupt_elite:
      "The Tunisian economic model could work, but it is held hostage by a corrupt elite that enriches itself while the people grow poorer.",
    reli_sharia: "Sharia should inspire Tunisian legislation.",
    reli_politics: "Religion must play a central role in political life.",
    reli_values: "Islamic values are indispensable to guide society.",
    reli_state_support:
      "The state must actively support religious institutions.",
    reli_parties: "Islamist political parties must be permitted.",
    reli_separation: "Religion and politics must be completely separated.",
    reli_civil_law:
      "Laws should be based solely on civil principles, not religious ones.",
    reli_neutrality: "Public institutions must be neutral towards all beliefs.",
    reli_freedom:
      "Freedom of religion must include the freedom not to believe.",
    reli_influence:
      "Religious discourse must not influence political decisions.",
    reli_constitution:
      "Any mention of Islam should be removed from the constitution.",
    reli_education:
      "Tunisia's education system should align more closely with the principles of Islam as a moral and identity foundation.",
    reli_identity_primacy:
      "My religious identity takes precedence over my national belonging — I am Muslim before I am Tunisian.",
    soci_tradition:
      "The state should enforce the daytime closure of cafés and restaurants during Ramadan to preserve collective morality.",
    soci_reforms:
      "Tunisian society requires rapid and significant social reforms.",
    soci_family:
      "Tunisian law should abolish the concept of “head of the family” assigned to the husband and establish equal co-responsibility between spouses.",
    soci_western_model:
      "Tunisian society should break with traditional moral and family norms to prioritize individual emancipation.",
    soci_gender:
      "Full equality between men and women must be guaranteed by law.",
    soci_lgbt: "Sexual minorities must have the same rights as other citizens.",
    soci_derja:
      "Derja should replace Arabic as the official language of Tunisia.",
    soci_liberty:
      "Traditions that limit individual freedoms must be abolished.",
    soci_languages:
      "It is appropriate for Tunisia to integrate foreign languages into its society.",
    demo_elections:
      "Free and regular elections must be respected, even when the political camp you oppose threatens to win.",
    demo_checks:
      "Checks and balances (judiciary, parliament, media) must be protected.",
    demo_protest: "Peaceful protest is a fundamental right.",
    demo_pluralism: "Political pluralism is essential to democracy.",
    demo_transparency: "Government transparency is a priority.",
    demo_strong_leader:
      "A strong leader is sometimes necessary, even at the expense of political freedoms.",
    demo_press_limit:
      "In certain situations, it is acceptable to limit press freedom.",
    demo_opposition:
      "Political opponents threaten the stability of the country.",
    demo_authoritarian:
      "An authoritarian government is more effective than a liberal democracy.",
    demo_speed:
      "Important decisions must be made quickly, even without public debate.",
    decent_local:
      "Local authorities better understand the needs of their population.",
    decent_election_gov: "Governors should be elected locally.",
    decent_central_unity:
      "A strong central power is necessary to prevent regional divisions.",
    decent_central_econ:
      "Economic decisions must remain in the hands of the central government.",
    decent_resources:
      "Management of natural resources must remain under central government control.",
    decent_council_regions:
      "The creation of the National Council of Regions and Districts to represent territories and rationalize parliamentary power is a fundamentally positive initiative.",
    decent_uniform_laws:
      "The same laws must apply uniformly across the entire territory.",
    decent_post_rev:
      "Post-revolution decentralization is essential to improve governance and bring decisions closer to citizens.",
    spec_monarchy:
      "It would be preferable for Tunisia to restore a constitutional monarchy.",
    spec_ugtt:
      "The UGTT plays a positive role in Tunisian political and social life.",
    spec_25jul:
      "The measures taken by Kais Saied on July 25, 2021 were necessary and justified to save the country.",
    spec_ks: "Kais Saied is a good president.",
    spec_2011: "Tunisia should have avoided the revolutionary process of 2011.",
    spec_maghreb:
      "Tunisia's future lies in a united Maghreb, built on our historical and cultural ties.",
    spec_africa:
      "Tunisia is part of Africa and must play a leading role in building a strong and sovereign African union.",
    ctx_normalisation:
      "The Tunisian parliament must adopt a law criminalizing any form of normalization with the Zionist entity.",
    spec_bourguiba:
      "The political legacy of Habib Bourguiba is overall positive.",
    ctx_gabes:
      "To end the ecological disaster in Gabès, citizens should be able to have their say and decide on closing the Chemical Group.",
    ctx_imf:
      "Tunisia must refuse the dictates of the International Monetary Fund in order to preserve its sovereignty.",
    ctx_mig:
      "The state should require young doctors and engineers trained in the public system to work a few years in Tunisia before being allowed to emigrate.",
    ctx_mor:
      "Tunisia should lift the moratorium on the death penalty and restore its application for the most serious crimes.",
    ctx_civ:
      "Foreign-funded Tunisian associations and NGOs should be strictly regulated, or even banned, as they serve foreign agendas.",
    ctx_ben:
      "Zine el-Abidine Ben Ali is a president whose record is positive for Tunisia.",
    ctx_sub:
      "Irregular immigration from Sub-Saharan Africa constitutes a demographic and security threat to Tunisia.",
    ctx_corp:
      "State-promoted community enterprises are the best solution for developing marginalized regions and generating genuine local wealth creation.",
    ctx_dl54:
      "The enforcement of Decree 54 is an absolute necessity to cleanse social media of misinformation and defamation.",
    ctx_gafsa:
      "The state has the right to use the army to prohibit sit-ins and strikes that block the production and transport of phosphate in the Gafsa mining basin.",
    ctx_amb:
      "Tunisia should systematically expel any foreign ambassador who meets political opponents or members of civil society without prior approval from the Ministry of Foreign Affairs.",
    ctx_infl:
      "The state is right to imprison content creators on TikTok and Instagram who violate “public decency” and moral standards.",
    ctx_nsf:
      "The self-proclaimed “National Salvation Front” is an unnatural alliance that only seeks to return the country to the dysfunctions that existed before July 25.",
    ctx_ugtt:
      "Today, the UGTT behaves like a “state within the state” and represents the main obstacle to the country’s economic reforms.",
    ctx_party:
      "All political parties that took part in governing during the 2011–2021 decade should be permanently excluded from Tunisian political life.",
  };

  function tr(key) {
    const s = t[_lang];
    return s && s[key] !== undefined ? s[key] : t["fr"][key] || key;
  }

  function getQuestion(id) {
    if (_lang === "en" && questionsEN[id]) return questionsEN[id];
    return null;
  }

  function getLang() {
    return _lang;
  }

  function setLang(lang) {
    if (!t[lang]) return;
    _lang = lang;
    localStorage.setItem("tv_lang", lang);
    applyTranslations();
    if (typeof questions !== "undefined" && lang === "en") {
      questions.forEach((q) => {
        if (questionsEN[q.id]) q._question_en = questionsEN[q.id];
      });
    }
    document.dispatchEvent(
      new CustomEvent("tv:langchange", { detail: { lang } }),
    );
  }

  function applyTranslations() {
    document.querySelectorAll("[data-tv]").forEach((el) => {
      const key = el.getAttribute("data-tv");
      const raw = tr(key);
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = raw;
      } else {
        el.textContent = raw;
      }
    });
    document.querySelectorAll("[data-tv-html]").forEach((el) => {
      el.innerHTML = tr(el.getAttribute("data-tv-html"));
    });
    document.documentElement.lang = _lang;
    updateToggleButtons();
  }

  function updateToggleButtons() {
    document.querySelectorAll("[data-tv-lang]").forEach((b) => {
      const active = b.getAttribute("data-tv-lang") === _lang;
      b.classList.toggle("tv-lang-active", active);
      const check = b.querySelector(".tv-lang-check");
      if (check) check.style.opacity = active ? "1" : "0";
    });
    const trigger = document.getElementById("tv-lang-trigger");
    if (trigger) {
      trigger.setAttribute(
        "aria-label",
        _lang === "fr" ? "Langue : Français" : "Language: English",
      );
    }
  }

  function injectSwitcher() {
    const slot = document.getElementById("tv-lang-slot");
    let container = slot;
    if (!container) {
      const headers = document.querySelectorAll(
        "header .container > div, header .container, header > div",
      );
      const target = headers[0];
      if (!target) return;
      const flexChildren = Array.from(target.children).filter(
        (el) => el.classList && el.classList.contains("flex"),
      );
      container = flexChildren.length > 0 ? flexChildren[flexChildren.length - 1] : target;
    }
    if (document.getElementById("tv-lang-switcher")) return;

    const flagFR =
      window.tvFlagHTML
        ? window.tvFlagHTML("fr", "tv-flag-sm")
        : `<span class="tv-flag tv-flag-sm" aria-hidden="true"><img src="https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/fr.svg" alt="France" class="w-full h-full object-cover block" /></span>`;
    const flagGB =
      window.tvFlagHTML
        ? window.tvFlagHTML("gb", "tv-flag-sm")
        : `<span class="tv-flag tv-flag-sm" aria-hidden="true"><img src="https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/gb.svg" alt="English" class="w-full h-full object-cover block" /></span>`;

    const sw = document.createElement("div");
    sw.id = "tv-lang-switcher";
    sw.className = "tv-lang-wrap";
    sw.innerHTML = `
      <button type="button" id="tv-lang-trigger" class="icon-btn-glass" aria-haspopup="true" aria-expanded="false" aria-label="Choisir la langue">
        <i class="bi bi-translate text-[17px] leading-none" aria-hidden="true"></i>
      </button>
      <div id="tv-lang-menu" class="tv-lang-menu hidden" role="menu">
        <button type="button" data-tv-lang="fr" class="tv-lang-option" role="menuitem">
          <span class="flex items-center gap-2.5">${flagFR}<span>Français</span></span>
          <i class="bi bi-check2 tv-lang-check text-base text-rose-400 flex-shrink-0 leading-none" aria-hidden="true"></i>
        </button>
        <button type="button" data-tv-lang="en" class="tv-lang-option" role="menuitem">
          <span class="flex items-center gap-2.5">${flagGB}<span>English</span></span>
          <i class="bi bi-check2 tv-lang-check text-base text-rose-400 flex-shrink-0 leading-none" aria-hidden="true"></i>
        </button>
      </div>
    `;

    container.appendChild(sw);

    const trigger = sw.querySelector("#tv-lang-trigger");
    const menu = sw.querySelector("#tv-lang-menu");
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains("hidden");
      menu.classList.toggle("hidden", !willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
    sw.querySelectorAll("[data-tv-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.getAttribute("data-tv-lang"));
        menu.classList.add("hidden");
        trigger.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", (e) => {
      if (!sw.contains(e.target)) {
        menu.classList.add("hidden");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
    updateToggleButtons();
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectSwitcher();
    if (_lang !== "fr") applyTranslations();
    else updateToggleButtons();
  });

  return { tr, getQuestion, getLang, setLang };
})();
