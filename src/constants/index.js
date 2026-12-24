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
        company_name: "DEM, Lyon",
        icon: dem,
        iconBg: "#f3f3f3",
        date: "avril 2024 – novembre 2026",
        points: [
            "Développement de Matvisio Capta, une application d'analyse de posture en Kotlin, sans capteur ni connexion Internet",
            "Développement de Matvisio Omnes, une application de bien-être au travail en C# sur Unity, disponible sur le Play Store et l'App Store",
            "Participation aux revues de code, en relisant le code de l'équipe et en faisant relire le mien",
        ],
    },
    {
        title: "Développeur web et gestion de projet",
        company_name: "Fondation André-Côté, Québec, Canada",
        icon: andreCote,
        iconBg: "#accbe1",
        date: "mars 2023 – mai 2023",
        points: [
            "Ajout d'une bibliothèque virtuelle au site WordPress https://www.fondationandrecote.ca/ pour présenter les livres et les jeux proposés par la fondation",
            "Configuration de casques de réalité virtuelle, formation des bénévoles et accompagnement de personnes pendant leurs voyages virtuels",
            "Correction de bugs sur le site https://defiveloandrecote.ca/",
        ],
    },
    {
        title: "Développeur web",
        company_name: "Département de la Loire, Saint-Étienne",
        icon: loire,
        iconBg: "#b7e4c7",
        date: "janvier 2022 – février 2022",
        points: [
            "Amélioration d'une application de cartographie, pour créer de nouvelles cartes depuis la base de données PostgreSQL, sans toucher au code",
            "Développement d'une application qui indique le collège de secteur d'une adresse : https://www.loire.fr/colleges",
            "Développement d'un back-office pour ajouter des lieux sur une carte",
        ],
    },
    {
        title: "Administrateur réseaux",
        company_name: "Meritor Industrial Products",
        icon: Meritor,
        iconBg: "#f09895",
        date: "mai 2021 – juin 2021",
        points: [
            "Renouvellement du parc informatique : préparation des nouveaux PC et installation chez les employés",
            "Configuration de chaque poste : lecteurs réseau, Outlook, VPN, téléphonie ShoreTel et imprimantes",
            "Accès à distance à l'ancien PC, pour que chacun récupère ses données",
            "Utilisation d'Active Directory",
        ],
    },
];



export const formations = [
    {
        title: "Mastère Expert en Développement Mobile & IoT",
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
        title: "Diplôme d'études collégiales, option Jeux",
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
        title: "Développement de jeux vidéo",
        icon: jeux,
        iconBg: "#D84D53",
        date: "2022 - Maintenant",
        points: [
            "Armada, un jeu d'arcade 3D où l'on bâtit une armée, sur iOS et Android (En cours).",
            "Le grand quiz du million, un quiz de culture générale en 3D sur mobile.",
            "Death Run (En cours).",
            "Jeu de survie (En cours).",
            "Pokemon Bros (Développé pour ma formation), ce jeu est un jeu de plateforme 2D où le but est de finir 4 niveaux avec checkpoint sans se faire avoir par différents monstres.",
        ],
        presentation: "J'ai eu l'occasion d'apprendre à développer des jeux vidéo sur Unity lors de ma formation au cégep de la Pocatière au Canada, depuis je continue à développer des jeux vidéo sur mon temps libre :"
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
