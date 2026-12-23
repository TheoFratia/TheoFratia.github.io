import { andreCote, loire, Meritor, ynov, LaPoc, Faure, jeux, mobile, autres, dem } from "../assets/images";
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
    },
    {
        imageUrl: kotlin,
        name: "Kotlin",
        type: "Mobile",
    },
    {
        imageUrl: react,
        name: "React-Native",
        type: "Mobile",
    },
    {
        imageUrl: androidStudio,
        name: "Android Studio",
        type: "Mobile",
    },
    {
        imageUrl: java,
        name: "Java",
        type: "Backend",
    },
    {
        imageUrl: unity,
        name: "Unity",
        type: "Jeux",
    },
    {
        imageUrl: csharp,
        name: "C#",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Outils",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Outils",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: php,
        name: "PHP",
        type: "Backend",
    },
    {
        imageUrl: symfony,
        name: "Symfony",
        type: "Backend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: python,
        name: "Python",
        type: "Backend",
    },
    {
        imageUrl: django,
        name: "Django",
        type: "Backend",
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
            "Armada, un jeu d'arcade 3D où l'on bâtit une armée, sur iOS et Android (En cours).",
            "Le grand quiz du million, un quiz de culture générale en 3D sur mobile.",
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
