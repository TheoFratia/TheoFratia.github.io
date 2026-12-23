// Données seules, sans import d'image : ce fichier est aussi lu par
// vite.config.js et par les tests.
//
// `images` : la n-ième entrée décrit src/assets/projects/<slug>/<n>.webp, la
// première sert de couverture. `transparent` signale une image à fond
// transparent, affichée en entier sur un dégradé ; les autres remplissent le cadre.
//
// `featured` : projet phare, mis en avant et doté de son image de partage
// public/og/<slug>.jpg. `early` : l'un de mes premiers projets.
export const CATEGORIES = ["Mobile", "Jeux", "Web"];

// Ajoutés automatiquement à chaque projet, sauf à ceux réalisés avec
// App Inventor, qui se programme sans code ni dépôt
const COMMON_TECHNOLOGIES = ["Git", "GitHub"];
const APP_INVENTOR = "MIT APP INVENTOR";

export const projects = [
  {
    slug: "armada",
    featured: true,
    name: "Armada",
    category: "Jeux",
    context: "Projet personnel, Fratus Studio",
    technologies: ["C#", "Unity", "Unity Gaming Services", "Netcode for GameObjects", "AdMob"],
    summary: "Partez seul, finissez avec une armée.",
    description:
      "Armada est un jeu d'arcade 3D pour iOS et Android où l'on bâtit une armée. On court avec son commandant, on transforme ses pièces en usines, puis on lance une armée toujours plus grande sur les bases ennemies.",
    more: [
      "Une bataille dure de 2 à 5 minutes et se joue avec un seul pouce : un joystick pour bouger, et le commandant vise et tire tout seul. Les ennemis vaincus lâchent des pièces, qui servent à construire des hangars et des QG pour former des troupes.",
      "Je développe ce jeu seul, de la conception au serveur. Il fonctionne sans connexion et propose aussi des parties en ligne, avec des amis ou contre d'autres joueurs.",
    ],
    facts: {
      "Mon rôle": "Développeur solo",
      "Statut": "Bientôt sur iOS et Android",
      "Moteur": "Unity 6",
      "Langues": "6, dont le français et l'anglais",
    },
    video: { youtube: "YfYXQLg3-CI", title: "Bande-annonce d'Armada" },
    features: [
      "Campagne aux niveaux générés à l'infini, avec un boss tous les 10 niveaux",
      "Opération du jour : un même défi quotidien pour tous les joueurs",
      "Survie contre des vagues sans fin, seul ou à deux en ligne",
      "2 contre 2 en ligne, avec des adversaires choisis selon leur niveau",
      "12 types de troupes, des fusiliers aux chars et aux hélicoptères",
      "3 décors, avec leurs événements météo : tropical, désert et arctique",
      "Amis, groupes, 5 classements, tenues et emotes",
    ],
    sections: [
      {
        title: "Architecture technique",
        items: [
          "Parties en ligne avec Netcode et Relay : un joueur sert d'hôte, sans serveur de jeu à louer, et des bots comblent les places vides",
          "Comptes, sauvegarde en ligne et classements avec Unity Gaming Services",
          "Serveur en C# qui vérifie chaque achat, chaque récompense et chaque score, pour limiter la triche",
          "Actions conservées sur le téléphone hors connexion, puis envoyées dès que possible",
          "Catalogues de la boutique modifiables à distance, sans mettre à jour l'application",
        ],
      },
      {
        title: "Le défi : des dizaines d'unités à l'écran",
        items: [
          "Balles, effets et nombres de dégâts recyclés au lieu d'être recréés",
          "Recherche de cible allégée pour les troupes et les ennemis",
          "Scènes chargées pendant les transitions, et rendu stable à 30 images par seconde",
        ],
      },
      {
        title: "Des niveaux générés à l'infini",
        items: [
          "Chaque niveau est généré à partir de son numéro : il n'y a pas de dernier niveau, et le niveau 12 est le même pour tous",
          "Le prix des bâtiments est calculé pour que chaque niveau reste gagnable",
        ],
      },
    ],
    learned: [
      "Conception d'un jeu complet : gameplay, économie, interface et son",
      "Développement d'un mode multijoueur en temps réel",
      "Optimisation d'un jeu 3D pour les téléphones",
      "Intégration de publicités et d'achats intégrés",
    ],
    images: [
      { caption: "Armada, bâtis ton armée" },
      { caption: "D'un commandant seul à l'assaut d'une forteresse", transparent: true },
      { caption: "Accueil, carte des niveaux et ordres de mission", transparent: true },
      { caption: "Opération du jour, survie et 2 contre 2 en ligne", transparent: true },
      { caption: "Boutique, tenues du commandant et roue des emotes", transparent: true },
    ],
  },
  {
    slug: "myf1stream",
    featured: true,
    name: "MyF1Stream",
    category: "Mobile",
    context: "Projet Ydays, Ynov Lyon",
    technologies: ["React-Native", "React", "Node.js", "NestJS", "Rust", "Redpanda", "Redis", "TimescaleDB", "PostgreSQL"],
    summary: "Suivre les courses de Formule 1 comme un ingénieur de piste.",
    description:
      "MyF1Stream est une application mobile et un site web qui permettent de suivre les courses de Formule 1 en temps réel et en replay, comme un ingénieur de piste, avec toutes les données de la Formule 1.",
    more: [
      "L'idée part d'un constat : la télévision montre surtout les pilotes de tête. Difficile, alors, de suivre la stratégie de son pilote préféré. MyF1Stream permet de ne manquer aucun dépassement, de comparer les temps au tour et d'écouter les échanges radio.",
      "Le projet est mené dans le cadre des Ydays, où les étudiants d'Ynov s'organisent en équipe comme en entreprise. J'en suis le chef de projet et je développe l'application mobile en React Native.",
    ],
    facts: {
      "Mon rôle": "Chef de projet et développeur mobile",
      "Équipe": "7 personnes : mobile, web, back-end, design et DevOps",
      "Plateformes": "iOS, Android et web",
      "Suivi": "Trello",
    },
    features: [
      "Position des voitures sur la carte du circuit, en direct ou en replay",
      "Classement de la course avec les écarts entre pilotes",
      "Pneus utilisés et temps par secteur, pour chaque pilote et chaque tour",
      "Écoute des radios entre les pilotes et leur ingénieur",
      "Classements généraux des pilotes et des constructeurs",
      "Suivi de ses propres courses jouées sur le jeu vidéo officiel de la Formule 1",
    ],
    sections: [
      {
        title: "Architecture technique",
        items: [
          "Trois sources de données : une API publique pour le direct, notre base pour le replay et le jeu vidéo, qui envoie ses données en UDP",
          "Redpanda reçoit les flux, puis les répartit entre Redis pour le direct et TimescaleDB pour l'historique",
          "Back-end NestJS en architecture hexagonale, pour isoler les API externes et tester avec des données fictives hors des Grands Prix",
          "Traitement des données en Rust, et PostgreSQL pour les comptes utilisateurs",
          "React Native pour le mobile et React pour le web, afin de partager des composants",
        ],
      },
      {
        title: "Difficulté rencontrée",
        items: [
          "Le Wi-Fi de l'école changeait l'adresse de notre serveur à chaque connexion. Nous avons obtenu un espace sur le serveur d'un autre projet Ydays, relié à une ligne dédiée.",
        ],
      },
    ],
    learned: [
      "Gestion d'un projet et répartition des tâches dans une équipe pluridisciplinaire",
      "Affichage de données en temps réel dans une application mobile",
      "Choix d'une architecture adaptée à plusieurs flux de données",
    ],
    images: [
      { caption: "Maquette du site web : classement, circuit, podium et radios" },
      { caption: "Maquette de l'application mobile", transparent: true },
      { caption: "Logo de MyF1Stream" },
      { caption: "Répartition des tâches de l'équipe sur Trello" },
    ],
  },
  {
    slug: "smartcart",
    featured: true,
    name: "SmartCart",
    category: "Mobile",
    context: "Projet de fin d'études, Ynov Lyon",
    technologies: ["Flutter", "Android Studio", "Python", "Django", "PostgreSQL", "Mistral AI", "GitHub Actions", "Fastlane", "Grafana", "Prometheus"],
    summary: "Des recettes créées par IA, transformées en panier à retirer en magasin.",
    description:
      "SmartCart est une application mobile et web qui transforme des recettes en panier de courses, à retirer directement en magasin. Elle met aussi en avant les petits commerces, en leur offrant une solution de vente digitale à bas coût.",
    more: [
      "Les commerces de proximité proposent souvent des produits plus frais, mais n'ont pas toujours les moyens de développer un service de drive. SmartCart leur apporte de la visibilité, tandis que l'application reste gratuite pour les clients : elle est financée par l'abonnement des enseignes.",
      "Un questionnaire adapte les recettes à chacun : régime alimentaire, équipement de cuisine, niveau et nombre de portions. J'ai mené le projet du cadrage au déploiement, jusqu'à sa supervision en production.",
    ],
    facts: {
      "Mon rôle": "Chef de projet et seul développeur",
      "Plateformes": "iOS, Android et web",
      "Méthode": "Scrum, sprints de deux semaines",
      "Qualité": "80 % de couverture de tests minimum",
    },
    features: [
      "Génération de recettes par IA, selon ses envies et ses préférences",
      "Création, modification et enregistrement de ses propres recettes",
      "Ajout des ingrédients d'une recette au panier en une seule action",
      "Choix du magasin, recherche de produits et navigation par rayon",
      "Commande à retirer en magasin et suivi de sa préparation",
      "Classement de ses enseignes préférées et historique des commandes",
    ],
    sections: [
      {
        title: "Le défi : de la recette au panier",
        items: [
          "L'IA écrit « 4 cuillères à soupe de lait », alors que le magasin vend des bouteilles de 1 litre : les quantités ajoutées au panier étaient fausses",
          "Envoyer tout le catalogue à l'IA aurait été trop lent et trop coûteux, et une simple recherche de texte ignorait les unités",
          "J'ai retenu un algorithme intégré à l'application : il convertit les unités, associe chaque ingrédient à un produit du magasin et signale ceux qu'il n'a pas trouvés",
        ],
      },
      {
        title: "Architecture technique",
        items: [
          "Application mobile et site web développés avec Flutter, à partir d'un même code",
          "API REST Django documentée, avec une base PostgreSQL",
          "Agent Mistral AI configuré pour renvoyer des recettes dans un format JSON précis",
          "Gestion des catalogues et des commandes par les commerçants depuis l'administration Django",
        ],
      },
      {
        title: "Déploiement et supervision",
        items: [
          "Pipelines GitHub Actions : analyse du code, tests, puis déploiement de l'API et du site sur un serveur privé virtuel",
          "Compilation Android et envoi de la version iOS vers App Store Connect avec Fastlane",
          "Version et journal des modifications publiés automatiquement",
          "Surveillance avec Uptime Kuma, Prometheus et Grafana, avec une alerte par e-mail en cas de problème",
          "Dépendances vérifiées chaque semaine par Dependabot",
        ],
      },
      {
        title: "Sécurité et accessibilité",
        items: [
          "Mesures prévues pour chacun des dix risques du Top 10 OWASP",
          "Authentification par jeton JWT, conservé dans le stockage sécurisé du téléphone",
          "Textes adaptatifs et compatibilité avec les lecteurs d'écran, en suivant le RGAA",
        ],
      },
    ],
    learned: [
      "Conduite d'un projet complet : cadrage, budget, planning et analyse des risques",
      "Intégration d'une IA générative dans une application mobile",
      "Mise en production et maintenance d'une API, d'un site et d'une application",
    ],
    images: [
      { caption: "Accueil, écran de lancement et panier", transparent: true },
      { caption: "Questionnaire : régime, équipement et niveau de cuisine", transparent: true },
      { caption: "Recettes générées par IA, puis détail d'une recette", transparent: true },
      { caption: "Rayons du magasin, panier et commande validée", transparent: true },
      { caption: "D'une recette au panier, avec les ingrédients non trouvés", transparent: true },
      { caption: "Schéma de l'architecture", transparent: true },
      { caption: "Version de l'API publiée automatiquement sur GitHub" },
      { caption: "Supervision du serveur avec Grafana" },
      { caption: "Disponibilité de l'API et du site avec Uptime Kuma" },
    ],
  },
  {
    slug: "matvisio-omnes",
    featured: true,
    name: "Matvisio Omnes",
    category: "Mobile",
    context: "En entreprise, chez DEM",
    technologies: ["C#", "Unity"],
    summary: "L'activité physique au service du bien-être au travail.",
    description:
      "MATVISIO Omnes est la solution digitale qui transforme l'activité physique en véritable levier de bien-être au travail. Élaborée par des experts du mouvement et de la santé, l'application mobile place chaque salarié au cœur d'un programme sur mesure.",
    more: [
      "Après un bilan initial, chacun reçoit un programme personnalisé : il tient compte des contraintes articulaires de son métier, de sa condition physique, de ses objectifs et de son emploi du temps. Ce programme évolue ensuite avec lui.",
      "L'application est pensée comme un jeu. Une mascotte accompagne les séances, et la régularité est récompensée par des points d'expérience, des badges et des objets de personnalisation.",
    ],
    facts: {
      "Mon rôle": "Développeur mobile",
      "Entreprise": "DEM",
      "Disponible sur": "Play Store et App Store",
    },
    features: [
      "Programme sur mesure pour chaque salarié, établi après un bilan",
      "Séances guidées en vidéo, avec minuteur et sans équipement",
      "Tableaux de bord et calendrier pour suivre ses progrès, même hors connexion",
      "Points d'expérience, niveaux, badges et mascotte à personnaliser",
      "Défis entre services et objectifs partagés",
      "Rappels par notification à l'heure choisie",
    ],
    links: [
      { label: "Voir sur le Play Store", url: "https://play.google.com/store/apps/details?id=com.DEM.OMNES_APP" },
      { label: "Voir sur l'App Store", url: "https://apps.apple.com/fr/app/matvisio-omnes/id6746923559" },
    ],
    images: [
      { caption: "Programme du jour, mascotte à personnaliser et minuteur", transparent: true },
      { caption: "Exercice en vidéo et suivi des séances", transparent: true },
      { caption: "Série en cours et points d'expérience gagnés", transparent: true },
      { caption: "Logo de Matvisio", transparent: true },
    ],
  },
  {
    slug: "matvisio-capta",
    featured: true,
    name: "Matvisio Capta",
    category: "Mobile",
    context: "En entreprise, chez DEM",
    technologies: ["Kotlin"],
    summary: "L'analyse de posture avec un simple smartphone, sans capteur.",
    description:
      "L'application mobile Matvisio Capta analyse la posture des collaborateurs et met en évidence les contraintes articulaires, avec un simple smartphone ou une tablette.",
    more: [
      "Aucun capteur n'est à porter et aucune connexion n'est nécessaire : l'analyse se fait directement sur l'appareil, avec des résultats en temps réel. Elle peut donc être réalisée sur le poste de travail, sans installation particulière.",
    ],
    facts: { "Mon rôle": "Développeur mobile", "Entreprise": "DEM" },
    features: [
      "Analyse de la posture sans aucun capteur",
      "Résultats en temps réel",
      "Fonctionne sans connexion Internet",
      "Mise en évidence des contraintes articulaires",
      "Utilisable sur smartphone et sur tablette",
    ],
    images: [{ caption: "Logo de Matvisio", transparent: true }],
  },
  {
    slug: "voyago",
    featured: true,
    name: "Voyago",
    category: "Web",
    technologies: ["Flutter", "PHP", "Symfony", "Doctrine", "JWT"],
    summary: "Planifier ses voyages sans surprise de budget.",
    description:
      "Voyago est une application mobile et web qui permet de planifier sereinement ses voyages, en toute simplicité et sans surprise de budget. L'application Flutter s'appuie sur une API REST développée avec Symfony.",
    more: [
      "On choisit une ville ou un pays, avec un budget facultatif pour les activités. Voyago affiche alors les activités et les hôtels correspondants, ainsi que les informations à connaître avant de partir. En manque d'inspiration, un bouton tire une destination au hasard.",
    ],
    facts: { "Année": "2024", "Plateformes": "Mobile et web" },
    features: [
      "Recherche d'une destination avec suggestions pendant la saisie",
      "Activités filtrées selon le budget indiqué",
      "Destination surprise, tirée au hasard",
      "Activités et hôtels avec leur prix, leur note et un lien de réservation",
      "Voyages enregistrés dans son profil, avec leur prix total",
      "Compte personnel avec choix d'un avatar",
    ],
    sections: [
      {
        title: "Côté API",
        items: [
          "API REST Symfony, avec une base de données gérée par Doctrine",
          "Connexion par jeton JWT, avec renouvellement automatique du jeton",
          "Mise en cache des réponses, actualisée à chaque modification",
          "Données de test générées automatiquement",
        ],
      },
    ],
    learned: [
      "Conception d'une API REST documentée avec Symfony",
      "Authentification par jeton JWT",
      "Connexion d'une application Flutter à une API",
    ],
    links: [
      { label: "Code de l'application", url: "https://github.com/TheoFratia/suivi_projet_2024_Voyago" },
    ],
    images: [
      { caption: "Recherche d'une destination et d'un budget" },
      { caption: "Accueil et connexion sur téléphone", transparent: true },
    ],
  },
  {
    slug: "vr-climbing",
    name: "VR climbing",
    category: "Jeux",
    technologies: ["C#", "Unity"],
    summary: "Grimper en réalité virtuelle avant d'être rattrapé.",
    description:
      "VR climbing est un jeu de réalité virtuelle créé en C# grâce à Unity. Le but est de grimper en haut d'une montagne en évitant de se faire rattraper par un ennemi, qui ne peut être vaincu que par la couronne posée au sommet.",
    more: [
      "La partie se joue donc en deux temps : l'ascension, pendant laquelle il faut garder son avance, puis le sommet, où la couronne renverse la situation. Le joueur peut la saisir et la poser lui-même sur sa tête.",
    ],
    facts: { "Support": "Casque de réalité virtuelle", "Moteur": "Unity" },
    features: [
      "Escalade en réalité virtuelle",
      "Un ennemi qui poursuit le joueur",
      "Une couronne à atteindre au sommet, que l'on peut porter sur la tête",
      "Un décor en 3D à explorer : montagne, arche rocheuse et végétation",
    ],
    images: [
      { caption: "Le joueur face à la montagne à gravir" },
      { caption: "La montagne vue depuis la plaine" },
      { caption: "La couronne posée au sommet" },
      { caption: "Un personnage au milieu de la végétation" },
    ],
  },
  {
    slug: "schtroumpf-kart",
    name: "Schtroumpf kart",
    category: "Jeux",
    technologies: ["C#", "Unity"],
    summary: "Un jeu de karting 3D avec objets, pièges et IA.",
    description:
      "Schtroumpf kart est un jeu de karting 3D créé en C# grâce à Unity. On choisit son mode de jeu et son circuit, on personnalise son personnage, puis on s'élance seul ou contre une IA.",
    more: [
      "Chaque mode demande une conduite différente : la course récompense la régularité sur trois tours, tandis que le contre-la-montre oblige à enchaîner les checkpoints avant la fin du temps imparti. Les objets permettent d'accélérer ou de piéger son adversaire.",
    ],
    facts: { "Modes de jeu": "Course et contre-la-montre", "Moteur": "Unity" },
    features: [
      "Mode course : 3 tours le plus rapidement possible",
      "Mode contre-la-montre : 1 tour en temps limité avec des checkpoints",
      "Choix du circuit et personnalisation du personnage",
      "Objets pour accélérer ou poser des pièges",
      "Course contre une IA",
    ],
    images: [{ caption: "Menu principal du jeu" }],
  },
  {
    slug: "marketmate",
    name: "MarketMate",
    category: "Mobile",
    context: "Diplôme d'études collégiales, Canada",
    technologies: ["React-Native", "Expo", "JavaScript"],
    summary: "Des listes de courses alimentées par des recettes.",
    description:
      "MarketMate est une application réalisée en React Native lors de mon diplôme d'études collégiales. Son but est de faciliter la création de listes de courses, en les alimentant avec des recettes qui proviennent de l'API Spoonacular.",
    more: [
      "On crée une liste, on y ajoute des produits à la main ou une recette entière, puis on programme un rappel pour ne pas oublier ses courses. Les listes et les favoris restent enregistrés sur le téléphone.",
    ],
    facts: { "Année": "2023", "Cadre": "Cégep de La Pocatière" },
    features: [
      "Création de plusieurs listes, enregistrées sur le téléphone",
      "Recettes avec temps de préparation, ingrédients et étapes",
      "Ajout d'une recette à une liste de courses",
      "Recettes favorites, pour les retrouver facilement",
      "Rappel par notification, à la date choisie dans un calendrier",
    ],
    learned: [
      "Navigation entre plusieurs écrans avec React Navigation",
      "Appels à une API externe",
      "Stockage local et notifications programmées avec Expo",
    ],
    images: [
      { caption: "Une liste de courses avec ses articles et une recette", transparent: true },
      { caption: "Logo de MarketMate" },
    ],
  },
  {
    slug: "grand-quiz-du-million",
    name: "Le grand quiz du million",
    category: "Jeux",
    context: "Projet personnel",
    technologies: ["C#", "Unity"],
    summary: "Un quiz de culture générale en 3D, sur mobile.",
    description:
      "Le grand quiz du million est un jeu mobile 3D créé en C# grâce à Unity. Le but est de répondre à des questions de culture générale de plus en plus difficiles pour gagner 1 million d'euros.",
    more: [
      "Le jeu reprend l'ambiance d'un plateau télévisé : décor en 3D, écran géant et quatre réponses au choix. En cas de doute, une aide affiche la part de chaque réponse en pourcentage.",
    ],
    facts: { "Plateforme": "Mobile", "Moteur": "Unity" },
    features: [
      "Questions de culture générale à quatre réponses",
      "Difficulté croissante jusqu'au million",
      "Aide affichant la part de chaque réponse en pourcentage",
      "Plateau de jeu en 3D",
    ],
    images: [{ caption: "Une question avec l'aide en pourcentage" }],
  },
  {
    slug: "todolist",
    early: true,
    name: "ToDoList",
    category: "Mobile",
    context: "Projet personnel",
    technologies: ["Java", "Android Studio"],
    summary: "Des listes accessibles sans connexion Internet.",
    description:
      "J'ai réalisé cette application pour m'améliorer en développement mobile, en dehors du milieu scolaire et professionnel. Les listes sont enregistrées dans un fichier interne au téléphone : pas besoin d'Internet pour les consulter.",
    more: [
      "Une liste peut servir à tout, mais l'application est particulièrement pratique pour les courses : on choisit une recette prédéfinie, comme une pizza ou un croque-monsieur, et ses ingrédients s'ajoutent à la liste.",
    ],
    facts: { "Plateforme": "Android", "Cadre": "Projet personnel" },
    features: [
      "Listes enregistrées sur le téléphone, disponibles hors connexion",
      "Partage d'une liste",
      "Création d'un rappel dans l'agenda Google",
      "Ajout de recettes prédéfinies à une liste",
    ],
    learned: [
      "Lecture et écriture de fichiers dans le stockage du téléphone",
      "Échanges avec d'autres applications : partage et agenda",
    ],
    images: [
      { caption: "Accueil, contenu d'une liste et choix d'une recette", transparent: true },
      { caption: "Choix de la date d'un rappel", transparent: true },
    ],
  },
  {
    slug: "pokemon-bros",
    name: "Pokemon Bros",
    category: "Jeux",
    context: "Diplôme d'études collégiales, Canada",
    technologies: ["C#", "Unity"],
    summary: "Un platformer 2D à travers quatre niveaux.",
    description:
      "Pokemon Bros est un jeu créé en C# grâce à Unity lors d'un cours de mon diplôme d'études collégiales. C'est un platformer 2D avec différents ennemis et univers à découvrir au fil des niveaux.",
    more: [
      "On y dirige un petit sorcier à travers des plateformes, des coulées de lave et des pics. Des drapeaux servent de checkpoints : en cas d'erreur, on repart du dernier atteint.",
    ],
    facts: { "Cadre": "Cégep de La Pocatière", "Moteur": "Unity" },
    features: [
      "4 niveaux avec checkpoints",
      "Des univers variés : prairie, neige, nuit",
      "Différents monstres à éviter",
      "Pièges et obstacles : lave, pics et blocs à pointes",
    ],
    learned: [
      "Utilisation de la physique 2D d'Unity",
      "Enregistrement de données avec PlayerPrefs",
      "Animation 2D",
    ],
    images: [
      { caption: "Écran d'accueil du jeu" },
      { caption: "Premier niveau, au-dessus de la lave" },
      { caption: "Un checkpoint dans la prairie" },
      { caption: "Le niveau enneigé et ses monstres" },
      { caption: "Le niveau de nuit et ses pièges" },
      { caption: "Écran de fin" },
    ],
  },
  {
    slug: "solfez",
    name: "Solf'ez",
    category: "Web",
    context: "Hackathon Ynov",
    technologies: ["HTML", "CSS", "JavaScript", "Go"],
    summary: "Apprendre à reconnaître les notes, au piano et à l'oreille.",
    description:
      "Solf'ez est une application web qui apprend à reconnaître les notes de musique sur un piano et à l'oreille.",
    more: [
      "Trois niveaux se succèdent : reconnaître une note parmi trois choix, la replacer sur la bonne touche, puis retrouver les trois notes d'un accord. Plus le niveau est élevé, plus les points sont nombreux et moins les erreurs sont permises.",
      "Après une première version, l'équipe a ajouté le niveau difficile, un chronomètre, la page de profil et l'affichage sur mobile. J'ai participé aux maquettes sur Figma, au développement front-end et à l'adaptation aux petits écrans.",
    ],
    facts: {
      "Mon rôle": "Maquettes et développement front-end",
      "Équipe": "6 étudiants",
    },
    features: [
      "Trois niveaux de difficulté, avec un nombre d'erreurs limité",
      "Chronomètre pour répondre à chaque question",
      "Classement des meilleurs scores entre joueurs",
      "Statistiques personnelles sur la page de profil",
      "Affichage adapté aux ordinateurs et aux téléphones",
    ],
    learned: [
      "Conception de maquettes sur Figma",
      "Travail en équipe dans un temps limité",
      "Adaptation d'un site aux petits écrans",
    ],
    links: [{ label: "Voir le site", url: "https://annegnoemie.github.io/solfez/" }],
    images: [
      { caption: "Page d'accueil" },
      { caption: "Une question : retrouver la note jouée" },
      { caption: "Classement des joueurs" },
      { caption: "Version mobile et son menu", transparent: true },
    ],
  },
  {
    slug: "cartes-de-la-loire",
    name: "Département de la Loire",
    category: "Web",
    context: "Stage au Département de la Loire",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "PostgreSQL", "Leaflet", "GitLab"],
    summary: "Des cartes interactives alimentées par une base de données.",
    description:
      "Lors de mon stage au Département de la Loire, j'ai rendu dynamique une application de cartographie. Elle répertorie des lieux du département et affiche leurs informations. Ces cartes sont disponibles sur le site du Département.",
    more: [
      "Une même application sert désormais toutes les cartes, par exemple celle des espaces naturels sensibles : pour en créer une nouvelle, il suffit d'ajouter ses données dans la base, sans toucher au code.",
      "J'ai aussi créé un flux JSON pour le prestataire du site loire.fr. Chaque lieu y est décrit de la même façon, avec son nom, son adresse, ses contacts, ses photos et sa position, quelle que soit la carte d'origine.",
    ],
    facts: {
      "Mon rôle": "Développeur web stagiaire",
      "Équipe": "2 stagiaires",
      "Cadre": "Stage de deuxième année de BTS SIO",
    },
    features: [
      "Nouvelle carte créée en ajoutant simplement ses données dans la base",
      "Changement de carte par un paramètre dans l'adresse",
      "Recherche d'une adresse ou d'un lieu",
      "Flux JSON, pour retrouver les lieux dans le moteur de recherche de loire.fr",
    ],
    learned: [
      "Création d'un flux JSON avec un format commun à toutes les cartes",
      "Travail à deux sur le même projet avec GitLab",
      "Rédaction d'une procédure pour créer une nouvelle carte",
    ],
    links: [
      { label: "Voir la carte", url: "https://cartes.loire.fr/maps-loire/index.php?map=ens" },
    ],
    images: [
      { caption: "Carte des espaces naturels sensibles" },
      { caption: "La même carte pendant le développement" },
      { caption: "Flux JSON de la carte, activé depuis son adresse" },
    ],
  },
  {
    slug: "colleges-de-la-loire",
    name: "Collèges de la Loire",
    category: "Web",
    context: "Stage au Département de la Loire",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "Leaflet", "GitLab"],
    summary: "Trouver son collège de secteur à partir de son adresse.",
    description:
      "Lors de mon stage au Département de la Loire, j'ai créé une carte alimentée par une base de données. Elle permet de visualiser les collèges du département et de trouver son collège de rattachement selon son lieu de résidence.",
    more: [
      "Les familles saisissent leur commune et leur adresse, et la carte indique le collège public dont elles dépendent, ainsi que les collèges privés à proximité. Nous étions deux stagiaires sur le projet, et j'ai mis en place GitLab pour partager notre code.",
    ],
    facts: {
      "Mon rôle": "Développeur web stagiaire",
      "Équipe": "2 stagiaires",
      "Cadre": "Stage de deuxième année de BTS SIO",
    },
    features: [
      "Recherche du collège de secteur par commune et adresse",
      "Affichage des collèges publics de secteur",
      "Affichage des collèges privés à proximité",
    ],
    learned: [
      "Travail à deux sur le même projet avec GitLab",
      "Gestion des branches et résolution de conflits",
      "Rédaction d'une procédure pour mettre en place GitLab",
    ],
    links: [
      { label: "Voir la carte", url: "https://cartes.loire.fr/secteur-scolaire/Views/Map.php" },
    ],
    images: [
      { caption: "Carte des collèges publics et privés" },
      { caption: "Projets du stage sur GitLab" },
    ],
  },
  {
    slug: "api-iot",
    name: "Déploiement d'une API IoT",
    category: "Web",
    context: "Travaux pratiques, 2025",
    technologies: ["Node.js", "JavaScript", "Express", "Terraform", "Ansible", "GitHub Actions", "Google Cloud", "Prometheus", "Grafana"],
    summary: "Une API Node.js déployée automatiquement dans le cloud.",
    description:
      "Ce projet met en place un pipeline CI/CD qui déploie une API Node.js sur Google Cloud Platform. À chaque push, l'infrastructure est créée, l'API installée, puis supervisée.",
    more: [
      "Rien n'est configuré à la main : Terraform crée la machine virtuelle et transmet son adresse à Ansible, qui installe Node.js, récupère le code et démarre l'API. L'API expose ensuite ses propres métriques, collectées par Prometheus et affichées dans Grafana.",
    ],
    facts: { "Hébergement": "Google Cloud Platform", "Année": "2025" },
    features: [
      "Création de la machine virtuelle avec Terraform",
      "Installation et démarrage de l'API avec Ansible et PM2",
      "Pipeline GitHub Actions lancé à chaque push, avec création d'un tag de version",
      "Métriques Prometheus affichées dans Grafana",
    ],
    learned: [
      "Décrire une infrastructure sous forme de code",
      "Automatiser un déploiement de bout en bout",
      "Superviser une API grâce à ses métriques",
    ],
    images: [
      { caption: "Suivi du processeur dans Grafana" },
      { caption: "Pipeline réussi, tag de version et machine virtuelle créée" },
    ],
  },
  {
    slug: "utilisation-de-git",
    name: "Utilisation de Git",
    category: "Web",
    context: "BTS SIO, première année",
    technologies: ["HTML", "CSS", "Bootstrap", "GitLab"],
    summary: "Un site qui explique Git, créé avec Git.",
    description:
      "Réalisé durant ma première année de BTS SIO, ce site explique comment utiliser Git et GitLab. Il a lui-même été créé avec Git, pour apprendre à le prendre en main et à gérer les différentes versions du code.",
    more: [
      "Une page présente l'interface de GitLab avec des repères numérotés. Une autre détaille les commandes essentielles, de l'ajout d'un fichier à la fusion de branches, chacune accompagnée d'un exemple dans le terminal.",
    ],
    facts: { "Cadre": "Projet de formation" },
    features: [
      "Présentation de l'interface de GitLab, étape par étape",
      "Explication des commandes : add, commit, status, checkout, pull, clone et merge",
      "Une capture du terminal pour chaque commande",
    ],
    learned: ["Création d'un site en HTML et CSS", "Gestion des versions avec GitLab"],
    images: [
      { caption: "Page d'accueil du site" },
      { caption: "Présentation de l'interface de GitLab" },
      { caption: "Explication des commandes Git" },
    ],
  },
  {
    slug: "gsb-visites",
    name: "GSB visites",
    category: "Mobile",
    context: "BTS SIO, deuxième année",
    technologies: ["Java", "Android Studio", "XML", "PHP", "Symfony", "Retrofit"],
    summary: "Les comptes rendus de visite des praticiens, sur mobile.",
    description:
      "Réalisée durant ma deuxième année de BTS SIO, cette application centralise les comptes rendus de visite de l'entreprise GSB, en suivant un cahier des charges. Pour aider à remplir les rapports, elle fournit les coordonnées des praticiens et des informations détaillées.",
    more: [
      "Le projet comprend deux parties : l'application Android, utilisée par les visiteurs médicaux, et l'API Symfony, qui gère la base de données et l'authentification. Un visiteur se connecte, choisit un praticien, puis retrouve ses coordonnées et l'historique de ses visites.",
    ],
    facts: { "Plateforme": "Android", "Méthode": "Scrum, avec un suivi sur Trello" },
    features: [
      "Inscription et connexion des visiteurs",
      "Liste des praticiens et de leurs coordonnées",
      "Historique des visites pour chaque praticien",
    ],
    learned: [
      "Développement avec la méthode agile Scrum",
      "Création d'une API et de sa base de données avec Symfony",
      "Connexion de l'application à l'API avec Retrofit",
    ],
    links: [
      { label: "Code de l'application", url: "https://github.com/TheoFratia/GSBmobile" },
    ],
    images: [
      { caption: "Écran de connexion", transparent: true },
      { caption: "Liste des praticiens et historique des visites", transparent: true },
      { caption: "Suivi des tâches sur Trello" },
    ],
  },
  {
    slug: "nombre-secret",
    early: true,
    name: "Nombre Secret",
    category: "Jeux",
    technologies: [APP_INVENTOR],
    summary: "Trouver un nombre avec le moins d'essais possible.",
    description:
      "Nombre Secret est un jeu mobile créé grâce à MIT App Inventor. Le but est de trouver un nombre choisi aléatoirement, en le moins de tentatives possible.",
    more: [
      "Un génie garde le nombre secret et guide le joueur à chaque proposition. C'est l'un des jeux avec lesquels j'ai découvert le développement mobile, avant de passer à Android Studio.",
    ],
    facts: { "Plateforme": "Mobile", "Outil": "MIT App Inventor" },
    features: [
      "Nombre tiré au hasard à chaque partie",
      "Un indice à chaque essai : plus élevé ou moins élevé",
      "Nombre de tentatives affiché à la fin",
    ],
    images: [{ caption: "Écran d'accueil du jeu", transparent: true }],
  },
  {
    slug: "message",
    early: true,
    name: "Message",
    category: "Mobile",
    technologies: [APP_INVENTOR],
    summary: "Envoyer un message préenregistré en un clic.",
    description:
      "Message est l'un de mes premiers projets mobiles, réalisé grâce à MIT App Inventor. L'application permet d'envoyer des messages préenregistrés en un seul clic.",
    more: [
      "Elle regroupe sur un seul écran les actions du quotidien : prévenir un proche, l'appeler, lui envoyer sa position ou programmer un réveil.",
    ],
    facts: { "Plateforme": "Mobile", "Outil": "MIT App Inventor" },
    features: [
      "Envoi de messages préenregistrés",
      "Appel d'un contact",
      "Partage de sa position avec un contact",
      "Création d'un réveil",
    ],
    images: [{ caption: "Menu principal de l'application", transparent: true }],
  },
].map((project) => ({
  ...project,
  technologies: project.technologies.includes(APP_INVENTOR)
    ? project.technologies
    : [...project.technologies, ...COMMON_TECHNOLOGIES],
}));

export const findProject = (slug) => projects.find((p) => p.slug === slug);

export const projectsUsing = (technology) =>
  projects.filter((p) => p.technologies.includes(technology));
