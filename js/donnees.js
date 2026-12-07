
window.PORTFOLIO = {

    // Tes coordonnées. Un champ vide ('') n'est tout simplement pas affiché.
    contact: {
        whatsapp: '22962257379',   
        email: 'murielguedenon@gmail.com',      // exemple : 'toi@exemple.com'
        github: 'https://github.com/MurielleGDN',
        linkedin: 'https://www.linkedin.com/in/murielle-guedenon'    // lien complet de ton profil LinkedIn
    },

    // Les phrases qui s'écrivent toutes seules dans le hero
    phrases: ['Dev Web', 'Future Cybersécurité & Cloud', 'Future MBA'],

    // Expérience : projets académiques et personnels
    experiences: [
        {
            type: 'Projet académique',
            titre: 'Gestionnaire de tournois e-sport',
            periode: 'Cursus IUT de Parakou',
            texte: 'Application Python en binôme pour gérer les joueurs, les équipes et les tournois.',
            resultat: 'Équipe de 2 · tableaux éliminatoires générés automatiquement',
            etat: 'TERMINÉ'
        },
        {
            type: 'Projet académique',
            titre: 'MonBlog',
            periode: 'Cursus IUT de Parakou',
            texte: 'Application de blog développée en équipe avec Laravel, PHP et MySQL.',
            resultat: 'Projet d’équipe construit avec Laravel et MySQL',
            etat: 'TERMINÉ'
        },
        {
            type: 'Projet perso',
            titre: 'Ce portfolio',
            periode: '2026',
            texte: 'Portfolio conçu de zéro avec Laravel, HTML, CSS et JavaScript.',
            resultat: '7 projets présentés',
            etat: 'EN COURS'
        }
    ],

    // Skills : 4 barres maximum par boîte, les autres compétences vont dans « aussi »
    skills: [
        {
            titre: 'Développement Web',
            barres: [['HTML', 3], ['CSS', 3], ['Git', 3], ['JavaScript', 2]],
            aussi: ['PHP', 'SQL', 'Laravel', 'Netlify']
        },
        {
            titre: 'Programmation',
            barres: [['Python', 2], ['Java', 2], ['C++', 2], ['Flutter', 2]],
            aussi: ['Dart', 'C']
        },
        {
            titre: 'Réseaux & Systèmes',
            barres: [['Adressage IP', 2], ['Modèle OSI', 2], ['Packet Tracer', 2], ['Systèmes d’exploitation', 2]],
            aussi: ['Sécurité des réseaux', 'Architecture des ordinateurs']
        },
        {
            titre: 'Gestion & Business',
            barres: [['Cahier des charges', 3], ['Gestion de projets', 2], ['Économie d’entreprise', 3], ['Création d’entreprise', 3]],
            aussi: ['Gestion d’entreprise', 'Économie de développement', 'Gestion des conflits']
        }
    ],

    // Projets : une capture d'écran par projet dans public/images/projets/
    // demo / code : laisse '' s'il n'y a pas de lien, le bouton ne s'affiche pas
    projets: [
        {
            titre: 'Ets New Star',
            etat: 'EN LIGNE',
            resume: 'Site vitrine d’une entreprise immobilière et de construction, avec formulaire de contact.',
            stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
            image: 'images/projets/ets-new-star.jpg',
            demo: 'https://immonewstar.netlify.app',
            code: ''
        },
        {
            titre: 'ÉRYS',
            etat: 'EN LIGNE',
            resume: 'Boutique en ligne fictive avec panier dynamique et commande par WhatsApp.',
            stack: ['HTML', 'CSS', 'JavaScript'],
            image: 'images/projets/erys.jpg',
            demo: 'https://muriellegdn.github.io/erys/',
            /*code: 'https://github.com/MurielleGDN/erys'*/
        },
        {
            titre: 'MAÏORA',
            etat: 'EN LIGNE',
            resume: 'Site de restaurant fictif : carte interactive, galerie et réservation de table.',
            stack: ['HTML', 'CSS', 'JavaScript'],
            image: 'images/projets/maiora.jpg',
            demo: 'https://muriellegdn.github.io/maiora/',
           /* code: 'https://github.com/MurielleGDN/maiora'*/
        },
        {
            titre: 'STOCKFLOW',
            etat: 'EN COURS',
            resume: 'Application de gestion de stock, en cours de développement avec Laravel.',
            stack: ['PHP', 'Laravel', 'Blade', 'SQL'],
            image: 'images/projets/stockflow.jpg',
            demo: '',
            code: ''
        },
        {
            titre: 'Gestionnaire de tournois e-sport',
            etat: 'TERMINÉ',
            resume: 'Application Python de gestion de tournois e-sport, réalisée en binôme.',
            stack: ['Python', 'POO', 'SQLite'],
            image: 'images/projets/tournois.jpg',
            demo: '',
            code: ''
        },
        {
            titre: 'MonBlog',
            etat: 'TERMINÉ',
            resume: 'Application de blog développée en équipe avec Laravel et MySQL.',
            stack: ['Laravel', 'PHP', 'MySQL'],
            image: 'images/projets/monblog.jpg',
            demo: '',
            code: ''
        },
        {
            titre: 'MaTontine',
            etat: 'PROTOTYPE',
            resume: 'Prototype de gestion d’épargne collective et de crédit, avec tableau de bord.',
            stack: [],
            image: 'images/projets/matontine.jpg',
            demo: '',
            code: ''
        }
    ]
};
