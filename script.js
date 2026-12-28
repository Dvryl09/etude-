// =========================================================
// 1. BASE DE DONNÉES QUIZ (MATHS, SVT, PC, PHILO, HIST-GÉO)
// =========================================================
const questionsData = [
    // --- MATHS (Limites, Log, Exp, Complexes, Suites, Intégrales, Stats, Équa Diff) ---
    {
        id: "math-1",
        matiere: "Maths",
        question: "Quelle est la limite quand x tend vers +∞ de f(x) = -1/2 x⁵ + x² - 2 ?",
        options: ["-∞", "+∞", "0"],
        correct: 0,
        explication: "La limite en +∞ d'un polynôme est celle de son terme de plus haut degré : lim (-1/2 x⁵) = -∞ car le coefficient -1/2 est négatif.",
        astuce: "En +∞ ou -∞, ignore toujours les termes de degrés inférieurs."
    },
    {
        id: "math-2",
        matiere: "Maths",
        question: "Quelle est la limite quand x tend vers 2 de (x³ - 8) / (x - 2) ?",
        options: ["4", "12", "+∞"],
        correct: 1,
        explication: "Forme indéterminée 0/0. On factorise : x³ - 8 = (x - 2)(x² + 2x + 4). Après simplification par (x - 2), on remplace x par 2 : 2² + 2(2) + 4 = 12.",
        astuce: "On peut aussi reconnaître le nombre dérivé de f(x) = x³ en 2 : f'(2) = 3 × 2² = 12."
    },
    {
        id: "math-3",
        matiere: "Maths",
        question: "Dans ]0 ; +∞[, quel est l'ensemble des solutions de (ln x)² + ln x - 6 = 0 ?",
        options: ["{e⁻³ ; e²}", "{e² ; e³}", "{-3 ; 2}"],
        correct: 0,
        explication: "On pose X = ln x. L'équation X² + X - 6 = 0 a pour racines X₁ = -3 et X₂ = 2. Comme ln x = X, alors x = e⁻³ et x = e².",
        astuce: "Ne confonds pas les valeurs de X et les valeurs finales de x !"
    },
    {
        id: "math-4",
        matiere: "Maths",
        question: "Quelle est la forme algébrique de (cos(π/15) + i sin(π/15))¹⁵ ?",
        options: ["1 + i", "i", "-1"],
        correct: 2,
        explication: "D'après la formule de De Moivre, l'argument est multiplié par 15 : 15 × (π/15) = π. Or cos(π) + i sin(π) = -1.",
        astuce: "Retiens : e^(iπ) = -1."
    },
    {
        id: "math-5",
        matiere: "Maths",
        question: "Quelle est la solution de l'équation x ∈ ℝ, e²ˣ - e = 0 ?",
        options: ["e", "√e", "1/2"],
        correct: 2,
        explication: "e²ˣ = e¹ ⇔ 2x = 1 ⇔ x = 1/2.",
        astuce: "Piège classique : e = e¹, donc l'exposant vaut 1."
    },
    {
        id: "math-6",
        matiere: "Maths",
        question: "Quelles sont les solutions de l'équation différentielle f'' = 25f ?",
        options: [
            "f(x) = A e⁵ˣ + B e⁻⁵ˣ (A, B ∈ ℝ)",
            "f(x) = A cos(5x) + B sin(5x) (A, B ∈ ℝ)",
            "f(x) = A e²⁵ˣ + B e⁻²⁵ˣ (A, B ∈ ℝ)"
        ],
        correct: 0,
        explication: "Une équation de la forme f'' - ω²f = 0 (avec ω = 5) a pour solutions f(x) = A e^(ωx) + B e^(-ωx).",
        astuce: "Avec un signe + (f'' + ω²f = 0), on utilise cos et sin. Avec un signe - (f'' = ω²f), on utilise l'exponentielle."
    },
    {
        id: "math-7",
        matiere: "Maths",
        question: "Soit (Uₙ) une suite arithmétique de raison -0,5 telle que U₂ = 7. Combien vaut Uₙ ?",
        options: ["8 - 0,5n", "7 - 0,2n", "7 - 0,5n"],
        correct: 0,
        explication: "Uₙ = U₂ + (n - 2)r = 7 + (n - 2)(-0,5) = 7 - 0,5n + 1 = 8 - 0,5n.",
        astuce: "Vérifie toujours en remplaçant n par 2 : 8 - 0,5(2) = 7 !"
    },
    {
        id: "math-8",
        matiere: "Maths",
        question: "Quelle est la valeur de l'intégrale I = ∫₁² 1 / (3u - 1) du ?",
        options: ["1/3 ln(5/2)", "1/3 ln(2/5)", "1/2 ln(5/2)"],
        correct: 0,
        explication: "Une primitive de u' / u = 3 / (3u - 1) est ln|3u - 1|. Donc I = [1/3 ln(3u - 1)]₁² = 1/3 (ln 5 - ln 2) = 1/3 ln(5/2).",
        astuce: "N'oublie pas de diviser par la dérivée intérieure (ici 3)."
    },

    // --- SVT (Sujets 1 à 10 + Résumé Gagnoa) ---
    {
        id: "svt-1",
        matiere: "SVT",
        question: "Quel est l'effet de la stimulation des nerfs vagues (nerfs X) sur le rythme cardiaque ?",
        options: [
            "Accélération du rythme cardiaque (tachycardie)",
            "Ralentissement du rythme cardiaque (bradycardie)",
            "Aucun effet sur le cœur"
        ],
        correct: 1,
        explication: "Les nerfs vagues (pneumogastriques) sont des nerfs parasympathiques cardiomodérateurs : ils libèrent de l'acétylcholine qui ralentit le cœur (~30 batt/min).",
        astuce: "Au niveau du cœur, l'acétylcholine est inhibitrice (alors qu'elle est excitatrice sur le muscle squelettique)."
    },
    {
        id: "svt-2",
        matiere: "SVT",
        question: "Dans l'expérience in-vitro sur la myofibrille, dans quel milieu observe-t-on une contraction ?",
        options: [
            "Actine + ATP + Ca²⁺",
            "Myosine + Actine + ATP (sans Ca²⁺)",
            "Myosine + Actine + ATP + Ca²⁺"
        ],
        correct: 2,
        explication: "Il faut impérativement les 4 éléments : actine, myosine, ATP (énergie) et Ca²⁺ (pour démasquer les sites de fixation sur l'actine).",
        astuce: "Sans Ca²⁺, la tropomyosine bloque la formation des ponts acto-myosine."
    },
    {
        id: "svt-3",
        matiere: "SVT",
        question: "Comment reconnaît-on sur un pedigree qu'un allèle morbide est RÉCESSIF ?",
        options: [
            "Chaque individu malade a au moins un parent malade",
            "Des parents apparemment sains donnent naissance à au moins un enfant malade",
            "La maladie touche uniquement les garçons"
        ],
        correct: 1,
        explication: "Des parents sains ayant un enfant malade portent l'allèle morbide à l'état masqué (hétérozygotes). L'allèle est donc récessif.",
        astuce: "C'est la justification standard à rédiger en premier dans tout exercice de génétique humaine."
    },
    {
        id: "svt-4",
        matiere: "SVT",
        question: "Chez la souris thymectomisée et irradiée (Sujet 5), quel lot produit des anticorps anti-GRM ?",
        options: [
            "Lot 2 : Cellules de thymus + GRM",
            "Lot 3 : Cellules de thymus + Cellules de moelle osseuse + GRM",
            "Lot 4 : Cellules de moelle osseuse + GRM"
        ],
        correct: 1,
        explication: "La production d'anticorps nécessite la coopération cellulaire entre les lymphocytes T (maturés dans le thymus) et les lymphocytes B (maturés dans la moelle osseuse).",
        astuce: "Les LB se transforment en plasmocytes sécréteurs d'anticorps uniquement s'ils sont activés par les LT4."
    },
    {
        id: "svt-5",
        matiere: "SVT",
        question: "Quel est l'effet de l'injection d'extraits post-hypophysaires (ADH / vasopressine) sur la diurèse ?",
        options: [
            "Elle diminue fortement le volume d'urine émis",
            "Elle augmente le volume d'urine émis",
            "Elle provoque une glycosurie"
        ],
        correct: 0,
        explication: "L'ADH (hormone antidiurétique) stimule la réabsorption facultative de l'eau au niveau du tube collecteur du néphron, ce qui réduit la diurèse.",
        astuce: "Un déficit en ADH provoque le diabète insipide (polyurie)."
    },

    // --- PHYSIQUE-CHIMIE (Prépa Bac Sujets 1 à 10) ---
    {
        id: "pc-1",
        matiere: "Physique-Chimie",
        question: "Une particule chargée entre dans un champ magnétique uniforme B avec V₀ perpendiculaire à B. Quelle est sa trajectoire ?",
        options: ["Une droite", "Une parabole", "Un cercle"],
        correct: 2,
        explication: "La force de Lorentz F = q(V ∧ B) est toujours perpendiculaire à la vitesse. Le mouvement est plan, circulaire et uniforme.",
        astuce: "Si V₀ est parallèle à B, la force de Lorentz est nulle et la trajectoire est une droite."
    },
    {
        id: "pc-2",
        matiere: "Physique-Chimie",
        question: "Lorsqu'on double l'intensité du champ magnétique B dans le cas d'une trajectoire circulaire, le rayon R est :",
        options: ["Multiplié par 2", "Divisé par 2", "Multiplié par 4"],
        correct: 1,
        explication: "R = (m · v) / (|q| · B). Le rayon R est inversement proportionnel à B.",
        astuce: "Plus le champ magnétique est fort, plus la particule tourne serré."
    },
    {
        id: "pc-3",
        matiere: "Physique-Chimie",
        question: "Quelles sont les caractéristiques de la réaction entre un chlorure d'acyle et un alcool ?",
        options: [
            "Lente, limitée et athermique",
            "Rapide, totale et exothermique",
            "Lente, totale et endothermique"
        ],
        correct: 1,
        explication: "Contrairement à l'acide carboxylique (réaction lente et limitée), le chlorure d'acyle réagit de façon rapide, totale et exothermique en dégageant du HCl.",
        astuce: "L'anhydride d'acide donne aussi une réaction rapide et totale, mais sans dégagement de HCl."
    },
    {
        id: "pc-4",
        matiere: "Physique-Chimie",
        question: "Dans un circuit RLC série en résonance d'intensité, quelle relation relie la pulsation ω₀, L et C ?",
        options: ["L · C · ω₀² = 1", "L · ω₀ = C", "ω₀ = 2π L C"],
        correct: 0,
        explication: "À la résonance, Lω₀ = 1 / (Cω₀), d'où L · C · ω₀² = 1 et T₀ = 2π√(LC).",
        astuce: "À la résonance, la tension u(t) et l'intensité i(t) sont en phase (φ = 0) et Z = R."
    },

    // --- PHILO (Prépa Bac Fiches 1 à 5) ---
    {
        id: "philo-1",
        matiere: "Philo",
        question: "Selon Spinoza, quelle est la fin (le but) véritable de l'État ?",
        options: ["La domination", "La liberté", "La richesse"],
        correct: 1,
        explication: "Dans le Traité théologico-politique, Spinoza écrit : « En vérité, le but de l'État, c'est la liberté. »",
        astuce: "Citation incontournable pour tout sujet sur l'État, la loi ou la liberté."
    },
    {
id: "philo-2",
matiere: "Philo",
question: "Quel est le critère de scientificité d'une théorie selon Karl Popper ?",
options: [
"La possibilité de la réfuter (la falsifiabilité)",
"Le fait qu'elle soit acceptée par tout le monde",
"L'absence totale d'expérimentation"
],
correct: 0,
explication: "Pour Popper, une théorie est scientifique si l'on peut concevoir une expérience capable de la tester et éventuellement de l'invalider.",
astuce: "Ce qui est irréfutable relève du dogme ou de la croyance, pas de la science."
},
{
id: "philo-3",
matiere: "Philo",
question: "Que signifie le mot grec « tripalium » d'où vient le mot travail ?",
options: [
"Un instrument de torture à trois pieux",
"Une fête agricole",
"Un outil de mesure géométrique"
],
correct: 0,
explication: "Étymologiquement, le travail renvoie d'abord à la contrainte, à la peine et à la souffrance physique avant de devenir un moyen de libération.",
astuce: "Idéal pour introduire une dissertation sur le travail."
},
// --- HISTOIRE-GÉO (Prépa Bac Fiches 1 à 5) ---
{
id: "hg-1",
matiere: "Histoire-Géo",
question: "En quelle année et par qui a été créée la Loi-cadre accordant l'autonomie interne aux colonies ?",
options: [
"En 1956 par Gaston Defferre et Félix Houphouët-Boigny",
"En 1946 par le Général de Gaulle",
"En 1960 par l'ONU"
],
correct: 0,
explication: "Adoptée en juin 1956, la loi-cadre (loi Defferre) instaure le suffrage universel, des conseils de gouvernement locaux et l'africanisation des cadres.",
astuce: "C'est une étape décisive vers les indépendances de 1960."
},
{
id: "hg-2",
matiere: "Histoire-Géo",
question: "Quels pays composent le groupe des BRICS ?",
options: [
"Brésil, Russie, Inde, Chine, Afrique du Sud",
"Belgique, Russie, Inde, Canada, Suède",
"Brésil, Roumanie, Indonésie, Chili, Sénégal"
],
correct: 0,
explication: "Les BRICS regroupent les principales puissances émergentes qui contestent l'hégémonie occidentale dans un monde multipolaire.",
astuce: "S = South Africa (Afrique du Sud)."
},
{
id: "hg-3",
matiere: "Histoire-Géo",
question: "En quelle année a été créée la CEDEAO (Communauté Économique des États de l'Afrique de l'Ouest) ?",
options: ["Mai 1975", "Août 1960", "Janvier 1994"],
correct: 0,
explication: "La CEDEAO a été lancée en mai 1975 pour créer un grand marché ouest-africain et harmoniser les politiques économiques.",
astuce: "Ne pas confondre avec l'UEMOA créée en janvier 1994."
}
];
// =========================================================
// 2. FICHES DE COURS SVT (RESUME INTEGRAL TLE D GAGNOA)
// =========================================================
const fichesSVT = [
{
theme: "Thème I — Le Milieu Intérieur",
savoir: "Quels sont les 3 rôles essentiels des reins et les 3 fonctions du néphron ?",
retenir: "1. Rôle de filtre (filtration glomérulaire : laisse passer eau, sels minéraux, glucose, urée ; retient protéines et lipides). 2. Rôle sécréteur (sécrétion tubulaire d'acide hippurique et d'ammoniaque). 3. Rôle excréteur (élimination de l'urine définitive)."
},
{
theme: "Thème I — Régulation de l'eau et du sodium",
savoir: "Comment interviennent l'ADH et l'Aldostérone dans l'homéostasie ?",
retenir: "• L'ADH (posthypophyse) est sécrétée en cas de baisse de volémie ou hausse de pression osmotique : elle augmente la réabsorption d'eau au tube collecteur (baisse de la diurèse). • L'Aldostérone (corticosurrénales, via le système rénine-angiotensine) est sécrétée en cas d'hyponatrémie : elle stimule la réabsorption de Na⁺."
},
{
theme: "Thème II — Défense de l'organisme & VIH",
savoir: "Quelles sont les 3 phases d'une réponse immunitaire spécifique (RIMH / RIMC) ?",
retenir: "1. Phase d'induction : les macrophages phagocytent l'Ag et présentent ses déterminants antigéniques aux LB et LT. 2. Phase d'amplification/différenciation : les LT4 sécrètent des interleukines ; les LB deviennent plasmocytes (anticorps) et les LT8 deviennent LTc (cytotoxiques). 3. Phase effectrice : formation de complexes immuns (RIMH) ou lyse par perforine (RIMC)."
},
{
theme: "Thème III — Tissu Nerveux & Synapse",
savoir: "Expliquer les 4 phases du potentiel d'action (PA) monophasique et le fonctionnement de la synapse.",
retenir: "• PA : Dépolarisation (entrée massive de Na⁺), Repolarisation (sortie de K⁺), Hyperpolarisation (sortie excessive de K⁺), Retour au PM (pompe Na⁺/K⁺ : sort 3 Na⁺, entre 2 K⁺). • Synapse : Arrivée du PA → entrée de Ca²⁺ → exocytose du neurotransmetteur → fixation sur récepteurs post-synaptiques → PPSE (entrée Na⁺) ou PPSI (entrée Cl⁻ / sortie K⁺)."
},
{
theme: "Thème III — Muscle & Cœur",
savoir: "Quelles sont les 4 phases de la contraction musculaire et le siège de l'automatisme cardiaque ?",
retenir: "• Contraction : 1. Repos (tropomyosine cache les sites). 2. Attachement (Ca²⁺ libéré démasque les sites → ponts acto-myosine). 3. Pivotement (hydrolyse ATP → glissement de l'actine → raccourcissement du sarcomère). 4. Détachement (nouvel ATP + réabsorption de Ca²⁺). • Cœur : Tissu nodal (nœud sinusal = pacemaker à 110 cycles/min, nœud septal, faisceau de His, réseau de Purkinje)."
},
{
theme: "Thème IV — Reproduction & Spermaphytes",
savoir: "Expliquer le mode d'action de la pilule et la double fécondation chez les spermaphytes.",
retenir: "• Pilule combinée : les œstroprogestatifs de synthèse exercent un rétrocontrôle négatif sur le complexe hypothalamo-hypophysaire → suppression du pic de LH → pas d'ovulation. • Double fécondation : 1 anthérozoïde + oosphère = œuf principal (2n → embryon) ; 1 anthérozoïde + 2 noyaux centraux = œuf accessoire (3n → albumen)."
},
{
theme: "Thème V, VI, VII — Génétique, Géologie & Sols",
savoir: "Distinguer les 3 types de gisements aurifères et les techniques d'amélioration des sols.",
retenir: "• Gisements : Primaire (filonien, cristallisation fractionnée), Secondaire résiduel (altération sur place), Secondaire alluvionnaire / placer (transport par l'eau et dépôt par gravité). • Sols : Amendements calcaires (Ca²⁺ favorise le complexe argilo-humique et corrige l'acidité), paillage (matière morte), plantes de couverture (matière vivante), jachère et assolement."
}
];
// =========================================================
// 3. TOUTES LES CITATIONS PHILOSOPHIQUES DE TON FICHIER PDF
// =========================================================
const citationsPhilo = [
{ theme: "La Conscience", citation: "« Conscience signifie d'abord mémoire. »", auteur: "Henri Bergson (1859–1941)", explication: "La conscience relie le passé au présent pour éclairer nos choix futurs." },
{ theme: "La Conscience", citation: "« Je pense, donc je suis. »", auteur: "René Descartes (1596–1650)", explication: "Le cogito est la première vérité indubitable fondée sur la conscience de soi." },
{ theme: "La Conscience", citation: "« Ce n'est pas la conscience qui détermine la vie, mais la vie qui détermine la conscience. »", auteur: "Karl Marx (1818–1883)", explication: "Nos conditions matérielles et sociales façonnent notre façon de penser." },
{ theme: "La Perception", citation: "« Être, c'est être perçu. »", auteur: "George Berkeley (1685–1753)", explication: "Thèse immatérialiste : les choses n'existent qu'à travers la perception d'un esprit." },
{ theme: "L'Inconscient", citation: "« L'interprétation des rêves est la voie royale de la connaissance de l'inconscient. »", auteur: "Sigmund Freud (1856–1939)", explication: "Le rêve est l'expression déguisée de désirs refoulés." },
{ theme: "L'Inconscient", citation: "« L'inconscient est une méprise sur le moi, c'est une idolâtrie du corps. »", auteur: "Alain (1868–1951)", explication: "Critique de Freud : inventer un inconscient revient à déresponsabiliser l'homme." },
{ theme: "Autrui", citation: "« L'enfer, c'est les autres. »", auteur: "Jean-Paul Sartre (1905–1980)", explication: "Le regard d'autrui nous juge, nous fige et limite notre liberté." },
{ theme: "Autrui", citation: "« Le monde auquel je suis est toujours un monde que je partage avec d'autres. »", auteur: "Martin Heidegger (1889–1976)", explication: "L'existence humaine est par essence coexistence (être-avec)." },
{ theme: "Le Désir", citation: "« Le désir est l'appétit accompagné de la conscience de lui-même. »", auteur: "Baruch Spinoza (1632–1677)", explication: "Le désir est l'essence même de l'homme, la force qui le pousse à persévérer dans son être." },
{ theme: "Le Désir", citation: "« Ce n'est pas par la satisfaction des désirs que s'obtient la liberté, mais par la destruction du désir. »", auteur: "Épictète (50–125)", explication: "Thèse stoïcienne : maîtriser ses désirs évite d'être esclave des choses extérieures." },
{ theme: "Le Temps", citation: "« Qu'est-ce donc que le temps ? Si personne ne me le demande, je le sais ; mais si on me le demande et que je veuille l'expliquer, je ne le sais plus. »", auteur: "Saint Augustin (354–430)", explication: "Montre la difficulté de définir rationnellement l'expérience intime du temps." },
{ theme: "Théorie & Expérience", citation: "« Le critère de la scientificité d'une théorie réside dans la possibilité de l'invalider, de la réfuter ou encore de la tester. »", auteur: "Karl Popper (1902–1994)", explication: "Une théorie scientifique doit pouvoir être mise à l'épreuve des faits." },
{ theme: "Théorie & Expérience", citation: "« L'expérience n'est qu'une observation invoquée dans un but de contrôle. »", auteur: "Claude Bernard (1813–1878)", explication: "L'expérimentation sert à vérifier une hypothèse élaborée par la raison." },
{ theme: "La Vérité", citation: "« La vérité est fille de discussion, non pas fille de sympathie. »", auteur: "Gaston Bachelard (1884–1962)", explication: "La vérité scientifique se construit par la critique et le débat rationnel." },
{ theme: "Le Langage", citation: "« Les limites de mon langage signifient les limites de mon propre monde. »", auteur: "Ludwig Wittgenstein (1889–1951)", explication: "Ce que nous ne pouvons pas nommer reste hors de portée de notre pensée." },
{ theme: "L'Art", citation: "« L'œuvre d'art n'est pas la représentation d'une belle chose, mais la belle représentation d'une chose. »", auteur: "Emmanuel Kant (1724–1804)", explication: "La beauté artistique réside dans le regard et le génie créateur de l'artiste." },
{ theme: "Travail & Technique", citation: "« Le règne de la liberté commence seulement à partir du moment où cesse le travail dicté par la nécessité. »", auteur: "Karl Marx (1818–1883)", explication: "Le travail contraint aliène l'homme ; la vraie liberté commence au-delà du besoin." },
{ theme: "La Religion", citation: "« C'est l'homme qui fait la religion, ce n'est pas la religion qui fait l'homme. »", auteur: "Karl Marx (1818–1883)", explication: "La religion est une projection humaine face à la misère sociale." },
{ theme: "L'Histoire", citation: "« Celui qui ne connaît pas l'histoire est condamné à la revivre. »", auteur: "Karl Marx (1818–1883)", explication: "La connaissance du passé permet d'éviter de répéter les mêmes erreurs." },
{ theme: "La Société", citation: "« L'homme est un animal politique. »", auteur: "Aristote (384–322 av. J.-C.)", explication: "L'homme ne peut s'accomplir pleinement qu'au sein de la cité organisée." },
{ theme: "Justice & Droit", citation: "« La justice sans la force est impuissante, la force sans la justice est tyrannique. »", auteur: "Blaise Pascal (1623–1662)", explication: "Le droit a besoin de la force publique pour être respecté, mais la force doit rester légitime." },
{ theme: "L'État", citation: "« En vérité le but de l'État, c'est la liberté. »", auteur: "Baruch Spinoza (1632–1677)", explication: "L'État protège les individus de la peur et leur permet d'exercer leur raison." },
{ theme: "La Liberté", citation: "« Les hommes se croient libres pour cette seule cause qu'ils sont conscients de leurs actions et ignorants des causes par où ils sont déterminés. »", auteur: "Baruch Spinoza (1632–1677)", explication: "Critique de l'illusion du libre arbitre : nous ignorons ce qui nous détermine." },
{ theme: "Le Devoir", citation: "« Agis uniquement d'après la maxime qui fait que tu peux vouloir en même temps qu'elle devienne une loi universelle. »", auteur: "Emmanuel Kant (1724–1804)", explication: "Formule de l'impératif catégorique : la morale exige l'universalité." },
{ theme: "Le Bonheur", citation: "« Le bonheur est un idéal de l'imagination et non de la raison. »", auteur: "Emmanuel Kant (1724–1804)", explication: "On ne peut pas définir rationnellement une recette universelle du bonheur." }
];
// =========================================================
// 4. TOUS LES SUJETS DE RÉSUMÉ DE TEXTE (FRANÇAIS PRÉPA BAC)
// =========================================================
const sujetsResume = [
{
titre: "Fiche 1 : Vaincre la faim (Jacques Diouf)",
totalMots: 733,
cible: 183,
min: 165,
max: 201,
points: [
"Constat : Malgré une production agricole suffisante, plus de 800 millions de personnes souffrent encore de malnutrition faute d'accès équitable.",
"Retard et aggravation : Les objectifs du sommet de 1996 sont loin d'être atteints, d'autant que le sida décime la main-d'œuvre agricole en Afrique.",
"Enjeux : Lutter contre la faim est vital pour l'économie, la paix civile et la limitation des migrations.",
"Solutions : Les pays riches doivent financer, transférer des technologies et ouvrir leurs marchés ; les pays pauvres doivent investir dans leur agriculture locale."
]
},
{
titre: "Fiche 2 : La non-violence (Martin Luther King)",
totalMots: 733,
cible: 183,
min: 165,
max: 201,
points: [
"Courage actif : La non-violence n'est pas une lâcheté passive, mais un combat spirituel exigeant.",
"Réconciliation : Elle vise à convaincre l'adversaire plutôt qu'à l'humilier, en s'attaquant à l'injustice et non aux personnes.",
"Acceptation de la souffrance : Le résistant non-violent accepte de subir des coups sans jamais user de représailles.",
"Amour universel : Elle rejette aussi la haine intérieure pour briser le cycle de la violence par l'amour."
]
},
{
titre: "Fiche 3 : La fuite des cerveaux (Nathan Musengeshi)",
totalMots: 737,
cible: 184,
min: 166,
max: 202,
points: [
"Manque de cadres : L'Afrique accuse un retard dans les secteurs clés faute de ressources humaines qualifiées suffisantes.",
"Causes de l'exil : L'immobilisme des institutions étatiques, les crises et la charge familiale poussent les diplômés africains à émigrer.",
"Conséquence : Cet exode compromet gravement l'avenir et le développement du continent.",
"Solutions : Les États africains doivent moderniser leurs structures et valoriser leurs compétences locales, car l'homme africain est la première richesse du continent."
]
},
{
titre: "Fiche 4 : Sensibilité à l'écologie (Pierre François Moreau)",
totalMots: 670,
cible: 168,
min: 151,
max: 185,
points: [
"Repenser notre rapport au monde : L'écologie exige une éthique individuelle dépassant la vision purement utilitariste de la nature.",
"Le paradoxe écologique : Bien que conscients de l'urgence, les citoyens rejettent souvent les discours moralisateurs ou purement économiques des écologistes.",
"Susciter le désir : Il faut rendre l'écologie désirable et responsabiliser chaque individu plutôt que d'imposer des règles administratives.",
"Ouvrir le discours : L'écologie doit s'appuyer sur les arts, la littérature et les sciences humaines pour toucher tous les publics."
]
},
{
titre: "Fiche 5 : L'Afrique survit (David Beasley)",
totalMots: 652,
cible: 163,
min: 147,
max: 179,
points: [
"Famine et conflits : Si les famines sont plus rares, elles persistent gravement dans les zones de guerre comme au Yémen, au Soudan du Sud, au Nigeria ou en Somalie.",
"Causes multiples : L'insécurité alimentaire résulte de la pauvreté, des maladies (VIH-sida), des violences et du dérèglement climatique.",
"Cercle vicieux : La malnutrition affaiblit la santé et la capacité de travail, aggravant encore la pauvreté.",
"Espoir et progrès : Grâce à la mobilisation des États et du PAM, l'Afrique de l'Ouest et l'Afrique australe ont déjà réduit de moitié la faim."
]
}
];
// =========================================================
// 5. ÉTAT DE L'APPLICATION & NAVIGATION
// =========================================================
let currentMatiere = "Toutes";
let filteredQuestions = [...questionsData];
let currentIndex = 0;
let score = 0;
let answered = false;
let savedErrors = JSON.parse(localStorage.getItem("bacD_errors")) || [];
let currentQuoteIndex = 0;
let currentSujetIndex = 0;
document.querySelectorAll(".nav-btn").forEach(btn => {
btn.addEventListener("click", () => {
document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
btn.classList.add("active");
const target = btn.getAttribute("data-tab");
document.getElementById(tab-${target}).classList.add("active");
if (target === "erreurs") renderErrorsList();
});
});
// =========================================================
// 6. LOGIQUE DU QUIZ & CORRECTIONS DÉTAILLÉES
// =========================================================
function loadQuestion() {
answered = false;
const correctionBox = document.getElementById("correction-box");
const nextBtn = document.getElementById("next-btn");
correctionBox.classList.add("hidden");
correctionBox.classList.remove("success-mode");
nextBtn.classList.add("hidden");
const q = filteredQuestions[currentIndex];
document.getElementById("q-matiere").textContent = q.matiere;
document.getElementById("q-question").textContent = q.question;
document.getElementById("question-counter").textContent = ${currentIndex + 1} / ${filteredQuestions.length};
const optionsContainer = document.getElementById("q-options");
optionsContainer.innerHTML = "";
q.options.forEach((opt, idx) => {
const btn = document.createElement("button");
btn.className = "option-btn";
btn.textContent = opt;
btn.addEventListener("click", () => checkAnswer(idx, btn));
optionsContainer.appendChild(btn);
});
}
function checkAnswer(selectedIndex, btnElement) {
if (answered) return;
answered = true;
const q = filteredQuestions[currentIndex];
const allBtns = document.querySelectorAll(".option-btn");
const correctionBox = document.getElementById("correction-box");
const correctionTitle = document.getElementById("correction-title");
const correctionText = document.getElementById("correction-text");
const correctionTip = document.getElementById("correction-tip");
allBtns.forEach(b => { b.disabled = true; });
if (selectedIndex === q.correct) {
btnElement.classList.add("correct");
score++;
document.getElementById("score-display").textContent = score;
correctionBox.classList.add("success-mode");
correctionTitle.textContent = "✅ Bonne réponse !";
savedErrors = savedErrors.filter(err => err.id !== q.id);
} else {
btnElement.classList.add("wrong");
allBtns[q.correct].classList.add("correct");
correctionTitle.textContent = ❌ Mauvaise réponse ! La bonne réponse était : ${q.options[q.correct]};
if (!savedErrors.some(err => err.id === q.id)) {
savedErrors.push(q);
}
}
localStorage.setItem("bacD_errors", JSON.stringify(savedErrors));
updateErrorBadge();
correctionText.textContent = q.explication;
correctionTip.textContent = 💡 Astuce Bac : ${q.astuce};
correctionBox.classList.remove("hidden");
document.getElementById("next-btn").classList.remove("hidden");
}
document.getElementById("next-btn").addEventListener("click", () => {
currentIndex = (currentIndex + 1) % filteredQuestions.length;
loadQuestion();
});
document.querySelectorAll(".filter-btn").forEach(btn => {
btn.addEventListener("click", () => {
document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
currentMatiere = btn.getAttribute("data-matiere");
filteredQuestions = currentMatiere === "Toutes"
? [...questionsData]
: questionsData.filter(q => q.matiere === currentMatiere);
currentIndex = 0;
loadQuestion();
});
});
// =========================================================
// 7. FICHES SVT (RESUME INTEGRAL GAGNOA)
// =========================================================
function renderFichesSVT() {
const container = document.getElementById("svt-fiches-container");
container.innerHTML = "";
fichesSVT.forEach((fiche) => {
const item = document.createElement("div");
item.className = "fiche-item";
item.innerHTML = <div class="fiche-header"> <div> <div class="fiche-theme">${fiche.theme}</div> <div class="fiche-question">❓ ${fiche.savoir}</div> </div> <button class="secondary-btn toggle-fiche-btn">Voir la réponse</button> </div> <div class="fiche-answer hidden">✅ <strong>À retenir :</strong> ${fiche.retenir}</div>;
const btn = item.querySelector(".toggle-fiche-btn");
const answer = item.querySelector(".fiche-answer");
btn.addEventListener("click", () => {
answer.classList.toggle("hidden");
btn.textContent = answer.classList.contains("hidden") ? "Voir la réponse" : "Masquer";
});
container.appendChild(item);
});
}
// =========================================================
// 8. PANIER D'ERREURS
// =========================================================
function updateErrorBadge() {
document.getElementById("error-count").textContent = savedErrors.length;
}
function renderErrorsList() {
const list = document.getElementById("errors-list");
const clearBtn = document.getElementById("clear-errors-btn");
list.innerHTML = "";
if (savedErrors.length === 0) {
list.innerHTML = "🎉 Bravo ! Tu n'as aucune erreur enregistrée pour le moment.";
clearBtn.classList.add("hidden");
return;
}
clearBtn.classList.remove("hidden");
savedErrors.forEach(err => {
const div = document.createElement("div");
div.className = "error-item";
div.innerHTML = `
${err.matiere}
${err.question}
Bonne réponse : ${err.options[err.correct]}
Explication : ${err.explication}
`;
list.appendChild(div);
});
}
document.getElementById("clear-errors-btn").addEventListener("click", () => {
savedErrors = [];
localStorage.removeItem("bacD_errors");
updateErrorBadge();
renderErrorsList();
});
// =========================================================
// 9. FLASHCARDS CITATIONS PHILO
// =========================================================
function loadFlashcard() {
const item = citationsPhilo[currentQuoteIndex];
document.getElementById("fc-theme").textContent = item.theme;
document.getElementById("fc-counter").textContent = ${currentQuoteIndex + 1} / ${citationsPhilo.length};
document.getElementById("fc-citation").textContent = item.citation;
document.getElementById("fc-auteur").textContent = — ${item.auteur};
document.getElementById("fc-explication").textContent = 💡 Usage : ${item.explication};
document.getElementById("fc-auteur").classList.add("hidden");
document.getElementById("fc-explication").classList.add("hidden");
document.getElementById("fc-rating").classList.add("hidden");
document.getElementById("reveal-btn").classList.remove("hidden");
}
document.getElementById("reveal-btn").addEventListener("click", () => {
document.getElementById("fc-auteur").classList.remove("hidden");
document.getElementById("fc-explication").classList.remove("hidden");
document.getElementById("fc-rating").classList.remove("hidden");
document.getElementById("reveal-btn").classList.add("hidden");
});
document.getElementById("fc-easy").addEventListener("click", () => {
currentQuoteIndex = (currentQuoteIndex + 1) % citationsPhilo.length;
loadFlashcard();
});
document.getElementById("fc-hard").addEventListener("click", () => {
const current = citationsPhilo.splice(currentQuoteIndex, 1)[0];
citationsPhilo.push(current);
if (currentQuoteIndex >= citationsPhilo.length) currentQuoteIndex = 0;
loadFlashcard();
});
// =========================================================
// 10. ATELIER RÉSUMÉ DE TEXTE (FRANÇAIS)
// =========================================================
const sujetSelect = document.getElementById("sujet-select");
const resumeInput = document.getElementById("resume-input");
const wordCountDisplay = document.getElementById("word-count");
const wordStatus = document.getElementById("word-status");
function initSujetsResume() {
sujetsResume.forEach((sujet, index) => {
const option = document.createElement("option");
option.value = index;
option.textContent = sujet.titre;
sujetSelect.appendChild(option);
});
loadSujetResume(0);
}
