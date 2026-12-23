import { andreCote, loire, Meritor, ynov, LaPoc, Faure, jeux, mobile, autres, gitImg, pokemon, toDoList, GSBvisite, secret, message, quiz, marketMate, mario, vr, loireMap, ensMap, solfez, dem, voyago, MyF1Stream, SmartCart } from "../assets/images";
import {
    css,
    git,
    github,
    html,
    javascript,
    java,
    csharp,
    django,
    symfony,
    unity,
    androidStudio,
    python,
    php,
    kotlin,
    flutter,
    linkedin,
    nodejs,
    react,
} from "../assets/icons";

export const skills = [
    {
        imageUrl: flutter,
        name: "Flutter",
        type: "Mobile",
        url: "https://flutter.dev/",
    },
    {
        imageUrl: kotlin,
        name: "Kotlin",
        type: "Mobile",
        url: "https://kotlinlang.org/",
    },
    {
        imageUrl: react,
        name: "React-Native",
        type: "Mobilr",
        url: "https://reactnative.dev/",
    },
    {
        imageUrl: androidStudio,
        name: "Android Studio",
        type: "Mobile",
        url: "https://developer.android.com/studio",
    },
    {
        imageUrl: java,
        name: "Java",
        type: "Backend",
        url: "https://www.java.com/fr/",
    },
    {
        imageUrl: unity,
        name: "Unity",
        type: "Game Engine",
        url: "https://unity.com/",
    },
    {
        imageUrl: csharp,
        name: "C#",
        type: "Backend",
        url: "https://docs.microsoft.com/fr-fr/dotnet/csharp/",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
        url: "https://git-scm.com/",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
        url: "https://github.com/TheoFratia"
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
        url: "https://developer.mozilla.org/fr/docs/Web/HTML",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
        url: "https://developer.mozilla.org/fr/docs/Web/CSS",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
        url: "https://developer.mozilla.org/fr/docs/Web/JavaScript",
    },
    {
        imageUrl: php,
        name: "PHP",
        type: "Backend",
        url: "https://www.php.net/",
    },
    {
        imageUrl: symfony,
        name: "Symfony",
        type: "Backend",
        url: "https://symfony.com/",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
        url: "https://nodejs.org/en/",
    },
    {
        imageUrl: python,
        name: "Python",
        type: "Backend",
        url: "https://www.python.org/",
    },
    {
        imageUrl: django,
        name: "Django",
        type: "Backend",
        url: "https://www.djangoproject.com/",
    },
];

export const experiences = [
    {
        title: "Développeur mobile",
        company_name: "DEM",
        icon: dem,
        iconBg: "#f3f3f3",
        date: "avril 2024 – novembre 2026",
        points: [
            "Développement d'une application mobile en C# sur Unity",
            "Développement d'une application mobile en Kotlin",
        ],
    },
    {
        title: "Développeur Web",
        company_name: "Département de la Loire",
        icon: loire,
        iconBg: "#b7e4c7",
        date: "janvier 2022 – février 2026",
        points: [
            "Amélioration d'une application de cartographie en la rendant dynamique (possible de créer de nouvelles cartes uniquement en l'ajoutant dans la BDD)",
            "Développement d'une application de sectorisation scolaire (possible de trouver le collège dont on dépend)",
            "Développement d'un back office pour enregistrer de nouveau point dans une des cartes",
            "Sectorisation scolaire : https://www.loire.fr/colleges",
        ],
    },
    {
        title: "Développeur Web/Gestion de projet",
        company_name: "Fondation André-Côté",
        icon: andreCote,
        iconBg: "#accbe1",
        date: "mars 2023 – mai 2023",
        points: [
            "Ajout d'une bibliothèque virtuelle sur le site https://www.fondationandrecote.ca/ pour afficher les livres, jeux que la fondation propose.",
            "Configuration, explication du fonctionnement des casques de réalité virtuelle aux bénévoles, installation de jeux, accompagnement de personnes dans en voyage en VR.",
            "Correction de bug dans la mesure du possible sur le site https://defiveloandrecote.ca/",
        ],
    },
    {
        title: "Administrateur Réseau",
        company_name: "Meritor Industrial Products",
        icon: Meritor,
        iconBg: "#f09895",
        date: "mai 2021 – juin 2021",
        points: [
            "j'ai principalement imagé des PC et installé ces PC aux employés de l'entreprise.",
            "configuration des lecteurs réseaux, Outlook, le VPN, ShoreTel, l'imprimante et un accès avec un bureau à distance si l'ancien PC est un PC fixe pour que l'utilisateur puisse récupérer ses données (car on récupère l'ancien écran, le PC fixe n'est donc plus branché à aucun écran)",
        ],
    },
];



export const formations = [
    {
        title: "Master Informatique",
        school_name: "Ynov Lyon",
        icon: ynov,
        iconBg: "#479c90",
        date: "2024 – 2026",
        points: [
            "Développement mobile (React-native, Kotlin Multiplatform, Flutter)",
            "Développement IoT",
        ],
    },
    {
        title: "Bachelor Informatique, Spécialité développement",
        school_name: "Ynov Lyon",
        icon: ynov,
        iconBg: "#479c90",
        date: "2023 – 2024",
        points: [
            "Développement d'API",
            "Développement mobile (Flutter)",
        ],
    },
    {
        title: "Diplôme D'Étude Collégiales, Option Jeux",
        school_name: "Cégep de la Pocatière, Canada",
        icon: LaPoc,
        iconBg: "#accbe1",
        date: "2022 – 2023",
        points: [
            "Intelligence artificielle et réalité virtuelle",
            "Programmation de jeux vidéo et d'application mobile",
        ],
    },
    {
        title: "BTS SIO (Services informatique aux organisations), option SLAM (Solutions logicielles et applications métiers)",
        school_name: "Lycée Gabriel Faure, Annecy",
        icon: Faure,
        iconBg: "#FFFFFF",
        date: "2020 – 2022",
        points: [
            "Conception et développement d'application",
            "Cybersécurité des services informatiques",
        ],
    },
];



export const interets = [
    {
        title: "Développement de jeux vidéos",
        icon: jeux,
        iconBg: "#D84D53",
        date: "2022 - Maintenant",
        points: [
            "Le grand quiz du million (https://play.google.com/store/apps/details?id=com.FratusApp.Legrandquizdumillion).",
            "Death Run (En cours).",
            "Jeu de survie (En cours).",
            "Poukemon Bros (Développé pour ma formation), ce jeu est un jeu de plateforme 2D où le but est de finir 4 niveaux avec checkpoint sans se faire avoir par différents monstre.",
        ],
        presentation: "J'ai eu l'occasion d'apprendre à développer des jeux vidéos sur Unity lors de ma formation au cégep de la Pocatière au Canada, depuis je continue à développer des jeux vidéos sur mon temps libre :"
    },
    {
        title: "Développement d'applications mobiles",
        icon: mobile,
        iconBg: "#F8D372",
        date: "2020 - Maintenant",
        points: [
            "To Do List, pour mon cours de projet professionnel (React Native).",
            "To Do List, l'application permet de créer des listes de tous types qui peuvent être sauvegardées dans un fichier texte créé dans le téléphone (Android Studio).",
            "Random choice, l'application permet de choisir aléatoirement un nombre entre deux nombres définis par l'utilisateur, elle permet aussi de choisir une chaîne de caractères dans une liste définie par l'utilisateur (Android Studio).",
            "Tic Tac Toe (MIT APP INVENTOR).",
            "Nombre Secret, le but est de trouver un nombre choisi aléatoirement avec pour indice si le nombre est plus élevé ou moins élevé que la proposition, le nombre de tentatives est écrite dès le nombre trouvé (MIT APP INVENTOR).",
            "Pong (MIT APP INVENTOR).",
        ],
        presentation: "J'ai d'abord commencé par créer des jeux grâce à MIT APP INVENTOR. Par la suite, j'ai appris à coder des applications du type utilitaire avec Android Studio lors de ma formation de Brevet de technicien supérieur Services informatiques aux organisations, puis dans ma formation au Cégep de la Pocatière au Canada j'ai appris à coder des applications grâce au framework React Native :",
    },
    {
        title: "Autres activités",
        icon: autres,
        iconBg: "#b7e4c7",
        points: [
            "Le Jeux Vidéo (FIFA, F1)",
            "Le voyage (Silicon Valley, États-Unis, Australie, Canada, Angleterre, Espagne, Italie)",
            "Le sport (Course à pied, trail, musculation)",
        ],
        presentation: "En dehors du développement, j'ai aussi d'autres passions :"
    },
];




export const socialLinks = [
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/TheoFratia',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/theo-fratia-alternance/',
    }
];

export const projects = [
    {
        iconUrl: MyF1Stream,
        name: 'MyF1Stream',
        category: "Mobile",
        technologies: ["C#", "Unity"],
        description: 'MyF1Stream est une application mobile et web qui permet de suivre les courses de Formule 1 en temps réel et en replay comme un ingénieur de piste avec toutes les données de la Formule 1. MyF1Stream permet aussi de suivre ses courses provenant du jeu vidéo officiel de la Formule 1. ',
        link: 'https://matvisio-omnes.com/fr/',
    },
    {
        iconUrl: SmartCart,
        name: 'SmartCart',
        category: "Mobile",
        technologies: ["Flutter", "Django"],
        description: 'SmartCart est une application mobile et web qui permet de créer des listes de courses en fonction de recettes. SmartCart permet de mettre en avant les petits commerces en leur offrant une solution de vente digitale à bas coûts.',
    },
    {
        iconUrl: dem,
        name: 'Matvisio Omnes',
        category: "Mobile",
        technologies: ["C#", "Unity"],
        description: 'MATVISIO Omnes est la solution digitale qui transforme l’activité physique en véritable levier de bien-être au travail. Elaborée par des experts du mouvement et de la santé, l’application mobile MATVISIO Omnes place chaque salarié au cœur d’un programme sur mesure. Accessible n’importe où, n’importe quand, une durée adaptée et sans aucun équipement.',
        link: 'https://matvisio-omnes.com/fr/',
    },
    {
        iconUrl: dem,
        name: 'Matvisio Capta',
        category: "Mobile",
        technologies: ["Kotlin"],
        description: 'Un smartphone ou une tablette, zéro capteur, sans connection Internet et les résultats en temps réel. L’ application mobile Matvisio Capta analyse la posture des collaborateurs et met en évidence les contraintes articulaires.',
        link: 'https://matvisio-capta.dem-soft.com/fr/'
    },
    {
        iconUrl: voyago,
        name: 'Voyago',
        category: "Web",
        technologies: ["Flutter", "Symphony"],
        description: 'Voyago est une application mobile et web qui permet de planifier sereinement ses voyages en toute simplicité et sans surprise de budget',
    },
    {
        iconUrl: vr,
        name: 'VR climbing',
        category: "Jeux",
        technologies: ["C#", "Unity"],
        description: 'VR climbing est un jeu de réalité virtuelle créé en C# grâce à Unity. Le but du jeu est de grimper en haut d\'une montagne en évitant de se faire rattraper par un ennemie qui peut être vaincu uniquement par la couronne qui se trouve en haut de la montagne (il est possible de porter la couronne sur la tête).',
    },
    {
        iconUrl: mario,
        name: 'Schtroumpf kart',
        category: "Jeux",
        technologies: ["C#", "Unity"],
        description: 'Schtroumpf kart est un jeu de karting 3D créé en C# grâce à Unity. Il y plusieurs mode de jeu le premier est de faire 3tours le plus rapidement possible, le second est de réaliser 1 tours dans un temps imparti tout en prenant des checkpoints. On à la possibilité de choisir son mode de jeu, sont circuit et de personaliser son personage. Vous pouvez utiliser des objets pour aller plus vite ou poser des pièges, vous pourrez aussi faire la course avec une IA pour plus de fun.',
    },
    {
        iconUrl: marketMate,
        name: 'MarketMate',
        category: "Mobile",
        technologies: ["React-Native", "Expo", "JavaScript"],
        description: 'MarketMate est une application réalisé en React-Native. Cette application a été réalisé lors de mon Diplôme d\'Étude Collégiales. Le but de l\'application est de faciliter la création de liste de course, l\'application permet de créer des listes de course, de les alimenter avec des recettes qui provienne de l\'API Spooncular, on peut ajouter des recettes en favoris pour les retrouver facilement plus tard, on peut planifier un rappel qui enverra une notification pour ne pas oublier de faire les courses.',
    },
    {
        iconUrl: quiz,
        name: 'Le grand quiz du million',
        category: "Jeux",
        technologies: ["C#", "Unity"],
        description: 'Le grand quiz du million est un jeu mobile 3D créé en C# grâce à Unity. Le but du jeu est de répondre à des questions de culture générale de plus en plus difficile pour gagner 1 million d\'euros. Le jeu est disponible sur le play store.',
        link: 'https://play.google.com/store/apps/details?id=com.FratusApp.Legrandquizdumillion&pcampaignid=web_share',
    },
    {
        iconUrl: toDoList,
        name: 'ToDoList',
        category: "Mobile",
        technologies: ["Java", "Android Studio"],
        description: 'Ce projet a été réaliser dans le but de m\'améliorer en développement mobile, il a été réaliser hors du milieu scolaire et professionnel. Cette application est une application de To Do List qui sont enregistré dans un fichier interne au téléphone ce qui a pour bénéfice de ne pas avoir besoin d\'accès internet pour visualiser les listes. Les listes peuvent être partagées, de plus il est possible de créer un rappel dans l\'agenda google. Il est possible d\'ajouter des recettes prédéfinies aux listes.',
    },
    {
        iconUrl: pokemon,
        name: 'Pokemon Bros',
        category: "Jeux",
        technologies: ["C#", "Unity"],
        description: 'Ce Jeux est un jeu créé en C# grâce à Unity lors d\'un cours de mon Diplôme d\'études collégiales. Pokemon Bros est un platformer 2D avec différents ennemies et univers à découvrire à travers les différents niveaux du jeu.',
    },
    {
        iconUrl: solfez,
        category: "Web",
        name: 'Solf\'ez',
        technologies: ["HTML", "CSS", "JavaScript", "Go"],
        description: 'Solf\'ez est une application web ayant pour but d\'apprendre à reconnaître les notes de musiques sur un piano et à l\'oreille. Vous pouvez vous situer parmi les autres joueurs grâce à un classement des meilleurs scores et vous avez accès à vos statistiques sur votre page de profil.',
        link: 'https://annegnoemie.github.io/solfez/',
    },
    {
        iconUrl: ensMap,
        category: "Web",
        name: 'Département de la Loire',
        technologies: ["HTML", "CSS", "JavaScript", "PHP"],
        description: 'Lors de mon stage au département de la loir j\'ai eu l\'occasion de crée des cartes qui sont alimenté par une base de donnée, ces sont crée sur le même principe que la carte des collèges de la loire, la différence est que ses carte répertorie des lieux dans la loire et affiche les information, il est facile de crée de nouvelle carte simplement en entrant les données nécessaire dans la base de donnée. Pour changer de carte il suffit simplement de changer la variable map dans l\'url par le nom de la carte souhaité. Ces cartes sont disponible sur le site du département de la loire.',
        link: 'https://cartes.loire.fr/maps-loire/index.php?map=ens',
    },
    {
        iconUrl: loireMap,
        category: "Web",
        name: 'Collèges de la Loire',
        technologies: ["HTML", "CSS", "JavaScript", "PHP"],
        description: 'Lors de mon stage au département de la loir j\'ai eu l\'occasion de crée une carte qui est alimenté par une base de donnée, cette carte permet de visualiser les différents collèges du département de la loire et trouvont sont collège de rattachement par rapport à son lieu de résidence. Cette carte est disponible sur le site du département de la loire.',
        link: 'https://cartes.loire.fr/secteur-scolaire/Views/Map.php',
    },
    {
        iconUrl: gitImg,
        category: "Web",
        name: 'Utilisation de Git',
        technologies: ["HTML", "CSS"],
        description: 'Ce projet a été réaliser durant les cours de première année de BTS SIO. Le projet est un site qui explique comment utiliser git. Ce site à été créé avec git pour apprendre à prendre en main git et pour gérer les différentes versions de code',
    },
    {
        iconUrl: GSBvisite,
        name: 'GSB visites',
        category: "Mobile",
        technologies: ["Java", "XML", "PHP", "Symfony"],
        description: 'Ce projet à été réalisé durant les cours de deuxième année de BTS SIO. Pour permettre une aide aux renseignements des rapports, l\'application fournira les coordonnées des praticiens et des informations détaillées les concernant.',
    },
    {
        iconUrl: secret,
        name: 'Nombre Secret',
        category: "Jeux",
        technologies: ["MIT APP INVENTOR"],
        description: 'Ce projet est un jeu mobile crée grace a MIT APP INVENTOR. Le but du jeu est de trouver un nombre choisi aléatoirement avec pour indice si le nombre est plus élevé ou moins élevé que la proposition, le but est de le trouver en le moins de tentative possible.',
    },
    {
        iconUrl: message,
        name: 'Message',
        category: "Mobile",
        technologies: ["MIT APP INVENTOR"],
        description: 'Ce projet l\'un de mes premier projet mobile, il a été réalisé grace à MIT APP INVENTOR. Le but de l\'application est de pouvoir envoyer des messages pré-enregistrer en un seul clique, il est aussi possible de crée un réveil depuis l\'application ainsi que d\'appeler un de ses contacts et d\'envoyer sa position à un de ses contacts.',
    },
];

export const languages = [
    {
        name: "Anglais",
        level: "B2",
    },
    {
        name: "Espagnol",
        level: "B2",
    },
];