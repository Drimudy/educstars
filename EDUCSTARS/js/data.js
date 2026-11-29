// Base de données EDUCSTARS - 3 Pôles Actifs (Football, Gaming, Danse) & Charte Graphique Officielle

const EDUCSTARS_DATA = {
  // Slogan & Vision Officiels
  branding: {
    slogan: "Révéler aujourd'hui les talents qui construiront le Bénin de demain",
    shortSlogan: "Leur potentiel mérite de briller. Fais briller ton collège !",
    season: "Saison 1 — Cotonou & Abomey-Calavi — 2026",
    vision: "Faire d'EDUC STARS la plateforme de référence en Afrique pour la détection, l'accompagnement et la promotion des talents scolaires.",
    values: [
      { name: "Excellence", desc: "Viser le meilleur niveau à chaque édition" },
      { name: "Discipline", desc: "Respect des règles, du calendrier et du fair-play" },
      { name: "Leadership", desc: "Révéler des capitaines et des porte-voix" },
      { name: "Innovation", desc: "Combiner sport, art et numérique sur une même plateforme" },
      { name: "Inclusion", desc: "Filles et garçons, tous profils scolaires" },
      { name: "Esprit d'équipe", desc: "La performance collective avant l'individuelle" }
    ]
  },

  // Coordonnées & Réseaux Sociaux Officiels
  contactConfig: {
    directScoutPhone: "+2290149034842",
    displayPhone: "+229 01 49 03 48 42",
    secondaryPhone: "+229 01 51 46 58 68",
    email: "contact@educstars-benin.com",
    socials: {
      facebook: "https://facebook.com/EducStars",
      instagram: "https://instagram.com/EducStars",
      linkedin: "https://linkedin.com/company/educstars"
    }
  },

  // Articles de Blog & Actualités Officielles
  blogArticles: [
    {
      id: "art-1",
      title: "Coup d'envoi de la Saison 1 : 20 collèges en lice pour faire briller la jeunesse béninoise",
      slug: "coup-denvoi-saison-1-educstars",
      category: "Événement",
      categoryColor: "#00B4D8",
      date: "28 Août 2026",
      readTime: "4 min",
      author: "Cellule Média EDUCSTARS",
      image: "images/blog_football.jpg",
      excerpt: "C'est parti pour 5 mois d'émulation inter-collèges à Cotonou et Abomey-Calavi ! Près de 900 élèves s'apprêtent à s'affronter dans le fair-play et l'excellence.",
      content: `
        <p>Le compte à rebours est enfin terminé. La Saison 1 d'EDUCSTARS s'ouvre officiellement avec une ambition claire : offrir un cadre structuré et prestigieux aux jeunes talents scolaires du Bénin.</p>
        <p>Réunissant 20 établissements secondaires pilotes à Cotonou et Abomey-Calavi, la compétition mettra aux prises des délégations passionnées en Football, Gaming & eSport et Danse.</p>
        <blockquote>« Notre jeunesse regorge d'énergie et de créativité. EDUCSTARS est le pont dont nos élèves avaient besoin pour révéler leur potentiel aux yeux de tous. »</blockquote>
        <p>Les phases de poules débuteront dès le mois d'octobre pour 8 semaines intenses avant les grandes finales prévues les 19 et 20 décembre 2026.</p>
      `
    },
    {
      id: "art-2",
      title: "eSport Scolaire : Comment le Gaming devient un vecteur de stratégie et de discipline",
      slug: "esport-scolaire-gaming-strategie-discipline",
      category: "eSport & Tech",
      categoryColor: "#FF6D00",
      date: "25 Août 2026",
      readTime: "5 min",
      author: "Pôle Numérique & Pédagogie",
      image: "images/blog_gaming.jpg",
      excerpt: "Loin des clichés, la compétition eSport sur EA Sports FC 24 et jeux de stratégie inculque la gestion du stress, le sang-froid et la vivacité d'esprit.",
      content: `
        <p>Le Pôle Gaming d'EDUCSTARS inaugure une nouvelle ère pour l'esport au Bénin en l'intégrant dans un cadre purement scolaire et éducatif.</p>
        <p>Supervisé par un responsable pédagogique numérique, le tournoi met en avant des aptitudes cognitives de haut niveau : réflexes instantanés (APM élevés), capacité à inverser le cours d'un match (clutch) et respect absolu de l'adversaire.</p>
        <p>Des champions comme David 'ShadowX' du CEG Gbégamey démontrent chaque week-end qu'une pratique encadrée du jeu vidéo est parfaitement compatible avec l'excellence académique.</p>
      `
    },
    {
      id: "art-3",
      title: "Danse Urbaine & Traditionnelle : Quand la scène scolaire célèbre le patrimoine béninois",
      slug: "danse-urbaine-traditionnelle-patrimoine-beninois",
      category: "Culture & Danse",
      categoryColor: "#2E9F5D",
      date: "22 Août 2026",
      readTime: "3 min",
      author: "Jury Artistique",
      image: "images/blog_danse.jpg",
      excerpt: "Des rythmes ancestraux Zinli et Tchinkoumé aux prouesses du Krump et de l'Afro-Urbain : découvrez comment les collégiens subliment notre culture.",
      content: `
        <p>Le Pôle Danse & Performance est sans conteste l'un des espaces d'expression les plus vibrants de la compétition EDUCSTARS.</p>
        <p>En solo ou en crew, les participants fusionnent la virtuosité des danses urbaines contemporaines avec les rythmes patrimoniaux du Bénin. Évalués sur la musicalité, la technique, l'originalité et le message culturel, les danseurs captivent les jurys et soulèvent les foules.</p>
        <p>La Grande Finale festive du dimanche 20 décembre 2026 au Palais des Congrès s'annonce déjà grandiose.</p>
      `
    }
  ],
  statsOverview: {
    registeredTalents: "900+",
    partnerColleges: 20,
    activeScouts: "45+",
    disciplinesCount: 3,
    cities: "Cotonou & Abomey-Calavi",
    duration: "5 Mois (Août – Déc. 2026)"
  },

  // Calendrier Public de la Saison 1
  timeline: [
    {
      period: "Août – Septembre 2026",
      title: "Mobilisation & Partenariats",
      desc: "Lancement officiel, adhésion des 20 collèges pilotes et désignation des ambassadeurs de classe."
    },
    {
      period: "Octobre 2026",
      title: "Inscriptions & Préparations",
      desc: "Finalisation des listes d'équipes et attribution des fiches de suivi individuelles."
    },
    {
      period: "Octobre – Décembre 2026",
      title: "Phases Régionales de Poules",
      desc: "8 semaines intenses de rencontres sportives, battles de danse et tournois eSport."
    },
    {
      period: "19 Décembre 2026",
      title: "🔥 Finales Football & eSport",
      desc: "Demi-finales et grandes finales Football Junior/Senior et tournoi FC 24 eSport."
    },
    {
      period: "20 Décembre 2026",
      title: "🏆 Finale Danse & Cérémonie de Clôture",
      desc: "Grande Battle Royale de danse, remise des trophées officiels et distinctions des talents."
    }
  ],

  // Grille Officielle des Packs Partenaires & Sponsors
  sponsorPacks: [
    {
      id: "bronze",
      name: "Pack BRONZE",
      price: "150 000",
      currency: "FCFA",
      badge: "Soutien Jeunesse",
      color: "#CD7F32",
      features: [
        "Logo sur affiches et bâches officielles",
        "1 publication dédiée sur les réseaux sociaux",
        "Invitation aux grandes finales du 19-20 Décembre",
        "Visibilité auprès des 900+ participants"
      ]
    },
    {
      id: "argent",
      name: "Pack ARGENT",
      price: "400 000",
      currency: "FCFA",
      badge: "Partenaire Majeur",
      color: "#00B4D8",
      features: [
        "Logo sur TOUS les supports officiels & bâches",
        "Stand VIP offert le jour des grandes finales",
        "4 publications dédiées sur nos réseaux sociaux",
        "Rapport d'impact et de visibilité post-événement",
        "Pass VIP pour 4 représentants de l'entreprise"
      ]
    },
    {
      id: "or",
      name: "Pack OR (Exclusif)",
      price: "750 000",
      currency: "FCFA",
      badge: "⭐ Sponsor Officiel Titre",
      color: "#FF9E00",
      isElite: true,
      features: [
        "Naming rights exclusif sur une discipline de compétition",
        "Remise officielle d'un trophée par votre représentant",
        "Stand VIP premium pour tout l'événement",
        "Logo prioritaire sur tous supports (digitaux, affiches, scène)",
        "8 publications & vidéos dédiées sur nos réseaux",
        "Diffusion de spots audio / micro aux mi-temps",
        "Rapport d'impact certifié post-événement"
      ]
    }
  ],

  // Tarifs des Stands
  standsPricing: [
    {
      id: "standard",
      title: "Stand Standard",
      price: "50 000",
      currency: "FCFA",
      period: "Valable pour toute la compétition",
      badge: "Pack Exposant",
      isElite: false,
      features: [
        "Emplacement dédié au village de la compétition",
        "Espace d'exposition standard (table + 2 chaises)",
        "Visibilité directe auprès des élèves, parents et visiteurs",
        "Droit de vente et d'animation commerciale",
        "Mention dans le programme officiel"
      ]
    },
    {
      id: "elite",
      title: "Stand Élite / VIP",
      price: "85 000",
      currency: "FCFA",
      period: "Valable pour toute la compétition",
      badge: "⭐ Emplacement Premium",
      isElite: true,
      features: [
        "Emplacement VIP à fort trafic (Entrée principale / Scène)",
        "Espace élargi avec branchement électrique",
        "Visibilité maximale auprès des élèves, encadreurs et VIP",
        "Diffusion de spots audio / micro pendant les pauses",
        "Logo sur les supports digitaux et réseaux sociaux",
        "Pass d'accès VIP pour 4 représentants"
      ]
    }
  ],

  colleges: [
    { id: "aupiais", name: "Collège Catholique Père Aupiais", city: "Cotonou", points: 840, rank: 1, logo: "🏛️" },
    { id: "sainte_rita", name: "CEG Sainte Rita", city: "Cotonou", points: 810, rank: 2, logo: "⭐" },
    { id: "gbegamey", name: "CEG Gbégamey", city: "Cotonou", points: 760, rank: 3, logo: "🔥" },
    { id: "notre_dame", name: "Collège Notre Dame des Apôtres", city: "Cotonou", points: 725, rank: 4, logo: "✨" },
    { id: "godomey", name: "CEG Godomey", city: "Abomey-Calavi", points: 690, rank: 5, logo: "⚡" },
    { id: "rose", name: "Complexe Scolaire La Rose", city: "Porto-Novo", points: 640, rank: 6, logo: "🌟" },
    { id: "parakou_1", name: "Lycée Mathieu Bouké", city: "Parakou", points: 615, rank: 7, logo: "🏆" }
  ],

  // Strictement les 3 Pôles Actifs
  poles: [
    {
      id: "football",
      name: "Pôle Football",
      tagline: "Le terrain des futures pépites du ballon rond",
      icon: "⚽",
      color: "#00B4D8",
      accent: "#0077B6",
      description: "Compétition en 2 catégories : Junior (6e à 3e) et Senior (Seconde à Terminale). Phase de poules sur 8 semaines, arbitrage certifié et grande finale le 19 décembre 2026.",
      image: "images/Plan de travail 1.png",
      highlightMetrics: ["Buts inscrits", "Passes décisives", "Vitesse max", "Note Scout"]
    },
    {
      id: "gaming",
      name: "Pôle Gaming & eSport",
      tagline: "L'arène des stratèges et champions de la manette",
      icon: "🎮",
      color: "#FF6D00",
      accent: "#023E8A",
      description: "Compétition eSport encadrée et éducative sur FC 24, jeux de combat et stratégie. Les recruteurs évaluent les réflexes, la vision tactique et le sang-froid sous pression.",
      image: "images/Plan de travail 2.png",
      highlightMetrics: ["Taux de victoire", "Vitesse APM", "Score Clutch", "Rang National"]
    },
    {
      id: "danse",
      name: "Pôle Danse & Performance",
      tagline: "L'énergie scénique, le rythme et la créativité culturelle",
      icon: "💃",
      color: "#2E9F5D",
      accent: "#00B4D8",
      description: "Battles artistiques inter-collèges valorisant l'expression culturelle béninoise et contemporaine. Jury d'experts chorégraphes. Grande finale le 20 décembre 2026.",
      image: "images/Plan de travail 3.png",
      highlightMetrics: ["Technique", "Originalité", "Musicalité", "Vote Public"]
    }
  ],

  talents: [
    // =========================================================================
    // FOOTBALL
    // =========================================================================
    {
      id: "foot-1",
      name: "Aurel Dossou",
      nickname: "El Pistolero",
      pole: "football",
      poleName: "Football",
      college: "CEG Sainte Rita",
      city: "Cotonou",
      age: 15,
      rating: 93,
      badge: "Top Buteur 2026",
      badgeColor: "#FF6D00",
      photo: "images/talent_football.jpg",
      bio: "Révélation du championnat inter-collèges avec 14 buts en 8 rencontres. Possède une vitesse explosive, un sens clinique devant les cages et un volume de jeu impressionnant.",
      phone: "+229 0149034842",
      verified: true,

      // 1. IDENTITÉ DU TALENT & MORPHOLOGIE
      identity: {
        firstName: "Aurel",
        lastName: "Dossou",
        gender: "M",
        age: 15,
        classLevel: "3ème",
        school: "CEG Sainte Rita",
        neighborhood: "Sainte Rita",
        city: "Cotonou",
        discipline: "Football",
        position: "Attaquant de pointe / Buteur",
        dominantFoot: "Droitier (fort des 2 pieds)",
        dominantHand: "Droitier",
        heightCm: 174,
        weightKg: 64
      },

      // 2. PROFIL ATHLÉTIQUE (/10) — Coeff 15%
      athleticProfile: {
        vitesse: 9.5,
        explosivite: 9.4,
        endurance: 8.8,
        coordination: 9.0,
        equilibre: 8.9,
        agilite: 9.1,
        puissance: 8.6,
        souplesse: 8.0,
        average: 8.91
      },

      // 3. PROFIL TECHNIQUE (/10) — Coeff 25%
      technicalProfile: {
        controle: 9.3,
        passe: 8.8,
        tir: 9.6,
        dribble: 9.1,
        vision: 8.9,
        defense: 7.4,
        jeuTete: 8.7,
        finition: 9.7,
        average: 8.94
      },

      // 4. PROFIL MENTAL (/10) — Coeff 20%
      mentalProfile: {
        concentration: 9.4,
        discipline: 9.6,
        respect: 9.8,
        leadership: 8.9,
        espritEquipe: 9.1,
        perseverance: 9.6,
        gestionStress: 9.0,
        ecoute: 9.7,
        apprentissageRapide: 9.5,
        adaptabilite: 9.2,
        average: 9.38
      },

      // 5. PROFIL COGNITIF (/10) — Coeff 20%
      cognitiveProfile: {
        vision: 9.2,
        anticipation: 9.6,
        lectureJeu: 9.4,
        intelligenceTactique: 9.3,
        creativite: 9.1,
        reactivite: 9.6,
        priseDecision: 9.4,
        gestionTemps: 9.0,
        resolutionProbleme: 9.2,
        average: 9.31
      },

      // 6. PROFIL COMPORTEMENTAL (/10)
      behavioralProfile: {
        ponctualite: 9.8,
        respectConsignes: 9.7,
        communication: 9.0,
        attitude: 9.6,
        humilite: 9.9,
        confiance: 9.3,
        fairPlay: 9.9,
        influencePositive: 9.5,
        average: 9.59
      },

      // STATISTIQUES DE PERFORMANCE EN COMPÉTITION — Coeff 20%
      performanceStats: {
        matches: 8,
        minutes: 640,
        goals: 14,
        assists: 5,
        shotsOnTarget: 28,
        successfulPasses: "86%",
        recoveredBalls: 32,
        interceptions: 18,
        successfulTackles: 14,
        duelsWon: "74%",
        fouls: 6,
        yellowCards: 1,
        redCards: 0,
        manOfTheMatch: 4,
        performanceScore: 9.50
      },

      // Attributes preview for quick cards
      attributes: {
        "Finition": 97,
        "Vitesse": 95,
        "Anticipation": 96,
        "Discipline": 96,
        "Mental": 94,
        "Physique": 89
      },

      scoutNotes: "Attaquant complet moderne avec une capacité rare à attaquer la profondeur et à finir des deux pieds. Très rigoureux et humble à l'entraînement. Recommandé pour centre de formation U16 / U17."
    },

    {
      id: "foot-2",
      name: "Kévin Houessou",
      nickname: "Le Maestro",
      pole: "football",
      poleName: "Football",
      college: "Collège Père Aupiais",
      city: "Cotonou",
      age: 16,
      rating: 91,
      badge: "Meilleur Passeur",
      badgeColor: "#00B4D8",
      photo: "images/talent_foot_kevin.jpg",
      bio: "Cerveau tactique de l'équipe de Père Aupiais. 92% de passes réussies dans la moitié adverse et une vista exceptionnelle sur coups de pied arrêtés.",
      phone: "+229 0151465868",
      verified: true,

      identity: {
        firstName: "Kévin",
        lastName: "Houessou",
        gender: "M",
        age: 16,
        classLevel: "2nde",
        school: "Collège Père Aupiais",
        neighborhood: "Cadjèhoun",
        city: "Cotonou",
        discipline: "Football",
        position: "Milieu Organisateur / Relayeur (N°8/N°10)",
        dominantFoot: "Gaucher magique",
        dominantHand: "Gaucher",
        heightCm: 172,
        weightKg: 62
      },

      athleticProfile: {
        vitesse: 8.4,
        explosivite: 8.5,
        endurance: 9.4,
        coordination: 9.3,
        equilibre: 9.2,
        agilite: 9.0,
        puissance: 8.1,
        souplesse: 8.3,
        average: 8.78
      },

      technicalProfile: {
        controle: 9.7,
        passe: 9.8,
        tir: 8.7,
        dribble: 9.0,
        vision: 9.8,
        defense: 8.0,
        jeuTete: 7.6,
        finition: 8.4,
        average: 8.88
      },

      mentalProfile: {
        concentration: 9.6,
        discipline: 9.5,
        respect: 9.7,
        leadership: 9.3,
        espritEquipe: 9.8,
        perseverance: 9.2,
        gestionStress: 9.4,
        ecoute: 9.6,
        apprentissageRapide: 9.4,
        adaptabilite: 9.5,
        average: 9.50
      },

      cognitiveProfile: {
        vision: 9.8,
        anticipation: 9.7,
        lectureJeu: 9.8,
        intelligenceTactique: 9.7,
        creativite: 9.6,
        reactivite: 9.3,
        priseDecision: 9.6,
        gestionTemps: 9.5,
        resolutionProbleme: 9.6,
        average: 9.62
      },

      behavioralProfile: {
        ponctualite: 9.9,
        respectConsignes: 9.8,
        communication: 9.4,
        attitude: 9.7,
        humilite: 9.8,
        confiance: 9.2,
        fairPlay: 9.8,
        influencePositive: 9.7,
        average: 9.66
      },

      performanceStats: {
        matches: 9,
        minutes: 710,
        goals: 4,
        assists: 11,
        shotsOnTarget: 14,
        successfulPasses: "92%",
        recoveredBalls: 46,
        interceptions: 24,
        successfulTackles: 18,
        duelsWon: "68%",
        fouls: 4,
        yellowCards: 0,
        redCards: 0,
        manOfTheMatch: 3,
        performanceScore: 9.30
      },

      attributes: {
        "Vision": 98,
        "Passes": 98,
        "Contrôle": 97,
        "Intelligence": 97,
        "Endurance": 94,
        "Collectif": 98
      },

      scoutNotes: "Excellente orientation du corps avant la réception. Capacité rare à dicter le tempo du match et à trouver des passes laser dans les 30 derniers mètres."
    },

    {
      id: "foot-3",
      name: "Samira Tidjani",
      nickname: "Le Mur",
      pole: "football",
      poleName: "Football",
      college: "Collège Notre Dame des Apôtres",
      city: "Cotonou",
      age: 15,
      rating: 90,
      badge: "Gant d'Or",
      badgeColor: "#2E9F5D",
      photo: "images/talent_foot_samira.jpg",
      bio: "Impressionnante dans les duels 1v1 et impériale sur sa ligne avec 6 clean sheets sur 7 matchs disputés lors des phases de poules.",
      phone: "+229 0149034842",
      verified: true,

      identity: {
        firstName: "Samira",
        lastName: "Tidjani",
        gender: "F",
        age: 15,
        classLevel: "3ème",
        school: "Collège Notre Dame des Apôtres",
        neighborhood: "Guinkomey",
        city: "Cotonou",
        discipline: "Football",
        position: "Gardienne de But",
        dominantFoot: "Droitière",
        dominantHand: "Droitière",
        heightCm: 177,
        weightKg: 65
      },

      athleticProfile: {
        vitesse: 8.3,
        explosivite: 9.4,
        endurance: 8.6,
        coordination: 9.5,
        equilibre: 9.4,
        agilite: 9.5,
        puissance: 8.8,
        souplesse: 9.0,
        average: 9.06
      },

      technicalProfile: {
        controle: 8.8,
        passe: 8.6,
        tir: 8.2,
        dribble: 7.5,
        vision: 9.1,
        defense: 9.6,
        jeuTete: 8.0,
        finition: 7.0,
        average: 8.35
      },

      mentalProfile: {
        concentration: 9.8,
        discipline: 9.6,
        respect: 9.9,
        leadership: 9.5,
        espritEquipe: 9.4,
        perseverance: 9.5,
        gestionStress: 9.4,
        ecoute: 9.7,
        apprentissageRapide: 9.3,
        adaptabilite: 9.2,
        average: 9.53
      },

      cognitiveProfile: {
        vision: 9.4,
        anticipation: 9.7,
        lectureJeu: 9.6,
        intelligenceTactique: 9.4,
        creativite: 8.5,
        reactivite: 9.8,
        priseDecision: 9.5,
        gestionTemps: 9.2,
        resolutionProbleme: 9.4,
        average: 9.43
      },

      behavioralProfile: {
        ponctualite: 9.9,
        respectConsignes: 9.9,
        communication: 9.6,
        attitude: 9.8,
        humilite: 9.7,
        confiance: 9.5,
        fairPlay: 9.9,
        influencePositive: 9.8,
        average: 9.76
      },

      performanceStats: {
        matches: 7,
        minutes: 560,
        goals: 0,
        assists: 1,
        cleanSheets: 6,
        saves: 34,
        shotsOnTarget: 0,
        successfulPasses: "82%",
        recoveredBalls: 18,
        interceptions: 12,
        successfulTackles: 8,
        duelsWon: "88%",
        fouls: 1,
        yellowCards: 0,
        redCards: 0,
        manOfTheMatch: 2,
        performanceScore: 9.40
      },

      attributes: {
        "Réflexes": 98,
        "Anticipation": 97,
        "Leadership": 95,
        "Agilité": 95,
        "Explosivité": 94,
        "Mental": 95
      },

      scoutNotes: "Commandement de sa défense hors du commun pour son âge. Très rassurante sur les balles aériennes et réflexes spectaculaires sur sa ligne."
    },

    // =========================================================================
    // GAMING & ESPORT
    // =========================================================================
    {
      id: "game-1",
      name: "David 'ShadowX' Agbo",
      nickname: "ShadowX",
      pole: "gaming",
      poleName: "Gaming & eSport",
      college: "CEG Gbégamey",
      city: "Cotonou",
      age: 16,
      rating: 95,
      badge: "Champion Bénin eCup",
      badgeColor: "#FF6D00",
      photo: "images/talent_gaming.jpg",
      bio: "Invaincu sur 18 matchs officiels EDUCSTARS FC 24. Connu pour son style offensif ultra-rapide, son APM de niveau pro et ses transitions foudroyantes.",
      phone: "+229 0149034842",
      verified: true,

      identity: {
        firstName: "David",
        lastName: "Agbo",
        gender: "M",
        age: 16,
        classLevel: "1ère D",
        school: "CEG Gbégamey",
        neighborhood: "Gbégamey",
        city: "Cotonou",
        discipline: "Gaming & eSport",
        position: "eFootball & EA FC Pro Player",
        dominantFoot: "Droitier",
        dominantHand: "Droitier (Manette Pro)",
        heightCm: 176,
        weightKg: 63
      },

      athleticProfile: {
        vitesse: 8.8,
        explosivite: 9.8,
        endurance: 9.4,
        coordination: 9.9,
        equilibre: 9.2,
        agilite: 9.8,
        puissance: 8.0,
        souplesse: 8.5,
        average: 9.18
      },

      technicalProfile: {
        precision: 9.8,
        reflexes: 9.9,
        gestionPression: 9.5,
        lectureJeu: 9.7,
        priseDecision: 9.6,
        gestionRessources: 9.4,
        communication: 9.2,
        average: 9.59
      },

      mentalProfile: {
        concentration: 9.9,
        discipline: 9.6,
        respect: 9.8,
        leadership: 9.2,
        espritEquipe: 9.4,
        perseverance: 9.7,
        gestionStress: 9.5,
        ecoute: 9.6,
        apprentissageRapide: 9.8,
        adaptabilite: 9.6,
        average: 9.61
      },

      cognitiveProfile: {
        vision: 9.8,
        anticipation: 9.9,
        lectureJeu: 9.8,
        intelligenceTactique: 9.7,
        creativite: 9.5,
        reactivite: 9.9,
        priseDecision: 9.7,
        gestionTemps: 9.6,
        resolutionProbleme: 9.7,
        average: 9.73
      },

      behavioralProfile: {
        ponctualite: 9.9,
        respectConsignes: 9.8,
        communication: 9.3,
        attitude: 9.7,
        humilite: 9.6,
        confiance: 9.7,
        fairPlay: 9.9,
        influencePositive: 9.6,
        average: 9.69
      },

      performanceStats: {
        matches: 18,
        victories: 17,
        defeats: 1,
        winRate: "94.4%",
        averageScore: "4.8/5",
        mvp: 6,
        averageMatchTime: "12m 45s",
        rank: "#1 National",
        trophies: 2,
        performanceScore: 9.70
      },

      attributes: {
        "Réflexes": 99,
        "Anticipation": 99,
        "Concentration": 99,
        "Intelligence": 97,
        "Clutch": 96,
        "Coordination": 99
      },

      scoutNotes: "Capacité d'analyse instantanée des failles adverses. Sang-froid exceptionnel dans les dernières minutes. Prêt pour les structures eSport professionnelles africaines."
    },

    {
      id: "game-2",
      name: "Flora 'CyberValkyrie' Kassa",
      nickname: "CyberValkyrie",
      pole: "gaming",
      poleName: "Gaming & eSport",
      college: "Complexe Scolaire La Rose",
      city: "Porto-Novo",
      age: 15,
      rating: 92,
      badge: "Reine du Combo",
      badgeColor: "#00B4D8",
      photo: "images/talent_gaming_flora.jpg",
      bio: "Spécialiste redoutée des jeux de combat et de stratégie. Exécution irréprochable des combos complexes sous forte pression et lecture psychologique adverse.",
      phone: "+229 0151465868",
      verified: true,

      identity: {
        firstName: "Flora",
        lastName: "Kassa",
        gender: "F",
        age: 15,
        classLevel: "3ème",
        school: "Complexe Scolaire La Rose",
        neighborhood: "Attakè",
        city: "Porto-Novo",
        discipline: "Gaming & eSport",
        position: "Fighting Games (Tekken 8 / Street Fighter)",
        dominantFoot: "Droitière",
        dominantHand: "Droitière (Arcade Stick)",
        heightCm: 168,
        weightKg: 56
      },

      athleticProfile: {
        vitesse: 8.6,
        explosivite: 9.6,
        endurance: 9.0,
        coordination: 9.8,
        equilibre: 9.0,
        agilite: 9.6,
        puissance: 8.0,
        souplesse: 8.4,
        average: 8.93
      },

      technicalProfile: {
        precision: 9.7,
        reflexes: 9.7,
        gestionPression: 9.2,
        lectureJeu: 9.4,
        priseDecision: 9.3,
        gestionRessources: 9.1,
        communication: 9.0,
        average: 9.34
      },

      mentalProfile: {
        concentration: 9.7,
        discipline: 9.5,
        respect: 9.8,
        leadership: 8.9,
        espritEquipe: 9.0,
        perseverance: 9.6,
        gestionStress: 9.2,
        ecoute: 9.6,
        apprentissageRapide: 9.5,
        adaptabilite: 9.4,
        average: 9.42
      },

      cognitiveProfile: {
        vision: 9.5,
        anticipation: 9.7,
        lectureJeu: 9.6,
        intelligenceTactique: 9.4,
        creativite: 9.2,
        reactivite: 9.7,
        priseDecision: 9.4,
        gestionTemps: 9.3,
        resolutionProbleme: 9.4,
        average: 9.47
      },

      behavioralProfile: {
        ponctualite: 9.8,
        respectConsignes: 9.7,
        communication: 9.2,
        attitude: 9.6,
        humilite: 9.7,
        confiance: 9.4,
        fairPlay: 9.9,
        influencePositive: 9.5,
        average: 9.60
      },

      performanceStats: {
        matches: 15,
        victories: 13,
        defeats: 2,
        winRate: "86.7%",
        averageScore: "4.5/5",
        mvp: 4,
        perfects: 9,
        trophies: 1,
        performanceScore: 9.20
      },

      attributes: {
        "Timing": 97,
        "Mindgame": 96,
        "Exécution": 97,
        "Réflexes": 97,
        "Patience": 93,
        "Mental": 94
      },

      scoutNotes: "Excellente mémoire musculaire et anticipation des schémas de jeu adverses. Très gros mental de compétitrice sous pression."
    },

    // =========================================================================
    // DANSE & PERFORMANCE
    // =========================================================================
    {
      id: "dance-1",
      name: "Grâce 'Queen Spark' Adékambi",
      nickname: "Queen Spark",
      pole: "danse",
      poleName: "Danse & Performance",
      college: "CEG Sainte Rita",
      city: "Cotonou",
      age: 15,
      rating: 96,
      badge: "MVP Battle Inter-Collèges",
      badgeColor: "#FF6D00",
      photo: "images/talent_danse.jpg",
      bio: "Étoile montante de la scène chorégraphique scolaire. Son énergie scénique explosive, sa synchronisation parfaite et son expressivité ont conquis à l'unanimité le jury et le public.",
      phone: "+229 0149034842",
      verified: true,

      identity: {
        firstName: "Grâce",
        lastName: "Adékambi",
        gender: "F",
        age: 15,
        classLevel: "3ème",
        school: "CEG Sainte Rita",
        neighborhood: "Sainte Rita",
        city: "Cotonou",
        discipline: "Danse & Performance",
        position: "Afro-Urbain & Krump / Danse Contemporaine",
        dominantFoot: "Droitière",
        dominantHand: "Droitière",
        heightCm: 169,
        weightKg: 55
      },

      athleticProfile: {
        vitesse: 9.4,
        explosivite: 9.8,
        endurance: 9.5,
        coordination: 9.9,
        equilibre: 9.7,
        agilite: 9.8,
        puissance: 9.2,
        souplesse: 9.6,
        average: 9.61
      },

      technicalProfile: {
        technique: 9.7,
        musicalite: 9.8,
        rythme: 9.8,
        creativite: 9.9,
        synchronisation: 9.6,
        presence: 9.9,
        expression: 9.8,
        average: 9.79
      },

      mentalProfile: {
        concentration: 9.7,
        discipline: 9.8,
        respect: 9.9,
        leadership: 9.5,
        espritEquipe: 9.6,
        perseverance: 9.8,
        gestionStress: 9.6,
        ecoute: 9.8,
        apprentissageRapide: 9.9,
        adaptabilite: 9.7,
        average: 9.73
      },

      cognitiveProfile: {
        vision: 9.6,
        anticipation: 9.7,
        lectureJeu: 9.6,
        intelligenceTactique: 9.5,
        creativite: 9.9,
        reactivite: 9.8,
        priseDecision: 9.6,
        gestionTemps: 9.7,
        resolutionProbleme: 9.6,
        average: 9.67
      },

      behavioralProfile: {
        ponctualite: 9.9,
        respectConsignes: 9.8,
        communication: 9.6,
        attitude: 9.9,
        humilite: 9.8,
        confiance: 9.8,
        fairPlay: 9.9,
        influencePositive: 9.9,
        average: 9.83
      },

      performanceStats: {
        matches: 12,
        technicalGrade: "19.5/20",
        creativity: "19.8/20",
        synchronization: "19.2/20",
        presence: "19.9/20",
        musicality: "19.8/20",
        originality: "19.7/20",
        finalGrade: "19.6/20",
        mvp: 5,
        performanceScore: 9.80
      },

      attributes: {
        "Présence": 99,
        "Créativité": 99,
        "Musicalité": 98,
        "Explosivité": 98,
        "Coordination": 99,
        "Charisme": 99
      },

      scoutNotes: "Magnétisme exceptionnel sur scène. Capable de captiver une foule entière en quelques secondes. Potentiel rare pour des compagnies chorégraphiques internationales et clips professionnels."
    },

    {
      id: "dance-2",
      name: "Romaric 'FlexBoy' Mensah",
      nickname: "FlexBoy",
      pole: "danse",
      poleName: "Danse & Performance",
      college: "Collège Père Aupiais",
      city: "Cotonou",
      age: 16,
      rating: 92,
      badge: "Roi de l'Impro",
      badgeColor: "#00B4D8",
      photo: "images/talent_danse_romaric.jpg",
      bio: "Virtuose des figures au sol et du popping. Combinaisons d'acrobaties et d'isolation corporelle d'une précision chirurgicale.",
      phone: "+229 0151465868",
      verified: true,

      identity: {
        firstName: "Romaric",
        lastName: "Mensah",
        gender: "M",
        age: 16,
        classLevel: "2nde",
        school: "Collège Père Aupiais",
        neighborhood: "Cadjèhoun",
        city: "Cotonou",
        discipline: "Danse & Performance",
        position: "Breakdance & Popping / Electro",
        dominantFoot: "Droitier",
        dominantHand: "Droitier",
        heightCm: 171,
        weightKg: 61
      },

      athleticProfile: {
        vitesse: 9.1,
        explosivite: 9.5,
        endurance: 9.0,
        coordination: 9.6,
        equilibre: 9.7,
        agilite: 9.6,
        puissance: 9.0,
        souplesse: 9.3,
        average: 9.35
      },

      technicalProfile: {
        technique: 9.6,
        musicalite: 9.2,
        rythme: 9.4,
        creativite: 9.5,
        synchronisation: 9.1,
        presence: 9.4,
        expression: 9.2,
        average: 9.34
      },

      mentalProfile: {
        concentration: 9.4,
        discipline: 9.6,
        respect: 9.8,
        leadership: 8.8,
        espritEquipe: 9.2,
        perseverance: 9.7,
        gestionStress: 9.1,
        ecoute: 9.6,
        apprentissageRapide: 9.5,
        adaptabilite: 9.4,
        average: 9.41
      },

      cognitiveProfile: {
        vision: 9.2,
        anticipation: 9.4,
        lectureJeu: 9.3,
        intelligenceTactique: 9.2,
        creativite: 9.6,
        reactivite: 9.5,
        priseDecision: 9.2,
        gestionTemps: 9.3,
        resolutionProbleme: 9.4,
        average: 9.34
      },

      behavioralProfile: {
        ponctualite: 9.8,
        respectConsignes: 9.7,
        communication: 9.1,
        attitude: 9.5,
        humilite: 9.8,
        confiance: 9.3,
        fairPlay: 9.9,
        influencePositive: 9.4,
        average: 9.56
      },

      performanceStats: {
        matches: 10,
        technicalGrade: "18.8/20",
        creativity: "19.0/20",
        synchronization: "18.5/20",
        presence: "18.9/20",
        musicality: "18.7/20",
        originality: "19.2/20",
        finalGrade: "18.85/20",
        mvp: 3,
        performanceScore: 9.30
      },

      attributes: {
        "Acrobaties": 96,
        "Isolation": 95,
        "Équilibre": 97,
        "Créativité": 95,
        "Endurance": 90,
        "Discipline": 96
      },

      scoutNotes: "Base technique solide et sens inné du spectacle. Grande discipline d'entraînement et virtuosité au sol."
    }
  ],

  fixtures: [
    {
      id: "f1",
      pole: "football",
      poleName: "Football - Grande Finale Inter-Collèges",
      teamA: "CEG Sainte Rita",
      teamB: "Collège Père Aupiais",
      date: "19 Décembre 2026 • 16:00",
      venue: "Stade René Pleven, Cotonou",
      status: "upcoming"
    },
    {
      id: "f2",
      pole: "gaming",
      poleName: "eSport - FC 24 Grande Finale",
      teamA: "David 'ShadowX' (Gbégamey)",
      teamB: "Boris 'Vortex' (Bouké)",
      date: "19 Décembre 2026 • 18:30",
      venue: "Arène eSport EDUCSTARS",
      status: "live",
      score: "2 - 1 (68')"
    },
    {
      id: "f3",
      pole: "danse",
      poleName: "Danse - Battle Royale Finale & Clôture",
      teamA: "Crew Spark (Sainte Rita)",
      teamB: "All-Stars Aupiais",
      date: "20 Décembre 2026 • 18:00",
      venue: "Palais des Congrès, Cotonou",
      status: "upcoming"
    }
  ],

  scoutTestimonials: [
    {
      author: "Marc Houndékon",
      role: "Scout Sportif & Détecteur Académie U17",
      comment: "Grâce à la plateforme EDUCSTARS et à l'Indice INTS, nous avons repéré 3 pépites en football directement dans leurs collèges avec des statistiques fiables et vérifiables. C'est un tremplin inestimable pour le sport béninois.",
      avatar: "⚽"
    },
    {
      author: "Yannick Dossou",
      role: "Manager Club eSport Afrique de l'Ouest",
      comment: "Le pôle Gaming a mis en lumière un niveau de réactivité, de sang-froid et de discipline tactique impressionnant chez ces jeunes collégiens. L'évaluation cognitive INTS est une révolution !",
      avatar: "🎮"
    },
    {
      author: "Aimée Agossou",
      role: "Chorégraphe & Directrice Artistique",
      comment: "L'énergie, l'expressivité et l'inventivité des danseurs sur EDUCSTARS sont bouleversantes. La grille INTS permet enfin de donner une mesure professionnelle aux talents artistiques scolaires.",
      avatar: "💃"
    }
  ],

  // =========================================================================
  // ÉQUIPE OFFICIELLE & COMITÉ D'ORGANISATION EDUCSTARS 2026
  // =========================================================================
  team: [
    {
      id: "dir-gen",
      name: "Gérard K. Houessou",
      role: "Fondateur & Directeur Général",
      department: "Direction Générale & Stratégie",
      pole: "all",
      badge: "Vision & Gouvernance",
      bio: "Passionné d'éducation, de sport et d'émulation de la jeunesse béninoise. Pilote la vision globale d'EDUCSTARS et les relations institutionnelles avec les collèges, ministères et partenaires.",
      avatar: "images/SAVE_20260818_011007.jpg",
      initials: "GH",
      email: "direction@educstars-benin.com",
      phone: "+229 01 49 03 48 42",
      quote: "Chaque élève porte en lui une étincelle unique. Notre devoir est de lui donner la scène pour qu'elle devienne une lumière.",
      isLeader: true
    },
    {
      id: "dir-pedago",
      name: "Dr. Florence Dossou-Yovo",
      role: "Directrice Pédagogique & Vie Scolaire",
      department: "Pédagogie & Éthique",
      pole: "education",
      badge: "Cadre Académique",
      bio: "Docteur en sciences de l'éducation, garante de l'équilibre parfait entre performance parascolaire (sport/art/gaming) et réussite académique dans les 20 collèges pilotes.",
      avatar: "images/SAVE_20260818_011016.jpg",
      initials: "FD",
      email: "pedagogie@educstars-benin.com",
      phone: "+229 01 51 46 58 68",
      quote: "L'émulation sportive et artistique n'est pas l'opposée des études : elle est le plus puissant stimulant de la discipline scolaire.",
      isLeader: true
    },
    {
      id: "resp-foot",
      name: "Coach Médard Gandonou",
      role: "Directeur Technique Pôle Football",
      department: "Pôle Football & Arbitrage",
      pole: "football",
      badge: "Licence A • Détection Sportive",
      bio: "Ancien éducateur fédéral et formateur de jeunes footballeurs. Supervise le calendrier de football, l'intégrité de l'arbitrage scolaire et le suivi des fiches athlétiques.",
      avatar: "images/SAVE_20260818_011025.jpg",
      initials: "MG",
      email: "football@educstars-benin.com",
      quote: "Sur le terrain scolaire, nous ne formons pas seulement des attaquants ou des défenseurs : nous forgeons des leaders engagés et fair-play.",
      isLeader: false
    },
    {
      id: "resp-esport",
      name: "Yannick Codjia",
      role: "Superviseur Pôle Gaming & Numérique",
      department: "Pôle Gaming & eSport",
      pole: "gaming",
      badge: "Culture Digitale Responsable",
      bio: "Pionnier de l'eSport structuré au Bénin. Coordonne le tournoi FC 24, l'encadrement ergonomique des élèves et l'évaluation des aptitudes cognitives et réflexes rapides.",
      avatar: "images/SAVE_20260818_011007.jpg",
      initials: "YC",
      email: "gaming@educstars-benin.com",
      quote: "Le jeu vidéo encadré développe la vivacité intellectuelle, la stratégie et la maîtrise de soi. C'est l'arène cérébrale du XXIe siècle.",
      isLeader: false
    },
    {
      id: "resp-danse",
      name: "Hermine Tossou-Hounkanlin",
      role: "Directrice Artistique Pôle Danse & Scène",
      department: "Pôle Danse & Culture",
      pole: "danse",
      badge: "Chorégraphe & Jury Culturel",
      bio: "Chorégraphe de renom et chercheuse en arts vivants. Préside le jury artistique des battles scolaires qui valorisent la fusion des danses urbaines et du patrimoine béninois.",
      avatar: "images/SAVE_20260818_011033.jpg",
      initials: "HT",
      email: "danse@educstars-benin.com",
      quote: "La danse scolaire célèbre notre identité béninoise tout en propulsant l'énergie vibrante et créative de notre nouvelle jeunesse.",
      isLeader: false
    },
    {
      id: "coord-scouts",
      name: "Arnaud Zannou",
      role: "Responsable Scouts & Détection INTS",
      department: "Cellule Détection & Partenariats Recruteurs",
      pole: "scouting",
      badge: "Indice INTS Certifié",
      bio: "Coordonne l'équipe de 45+ scouts et observateurs sur le terrain. Garantit la fiabilité et l'objectivité des fiches de compétences multidimensionnelles remises aux recruteurs.",
      avatar: "images/SAVE_20260818_011016.jpg",
      initials: "AZ",
      email: "scouts@educstars-benin.com",
      quote: "Notre grille d'évaluation INTS offre pour la première fois une mesure transparente et scientifique du potentiel de chaque enfant.",
      isLeader: false
    }
  ]
};

// =========================================================================
// CALCULATEUR OFFICIEL DE L'INDICE NATIONAL DES TALENTS SCOLAIRES (INTS / 100)
// =========================================================================
function calculateINTS(talent) {
  if (!talent || !talent.athleticProfile) return { score: talent.rating || 90, breakdown: {} };
  
  const physicalWeighted = (talent.athleticProfile.average || 8.5) * 1.5;   // 15 pts
  const technicalWeighted = (talent.technicalProfile.average || 8.5) * 2.5; // 25 pts
  const mentalWeighted = (talent.mentalProfile.average || 8.5) * 2.0;       // 20 pts
  const cognitiveWeighted = (talent.cognitiveProfile.average || 8.5) * 2.0; // 20 pts
  const perfWeighted = ((talent.performanceStats && talent.performanceStats.performanceScore) || 8.5) * 2.0; // 20 pts

  const total = physicalWeighted + technicalWeighted + mentalWeighted + cognitiveWeighted + perfWeighted;
  const rounded = Math.round(total * 10) / 10;

  return {
    score: rounded,
    breakdown: {
      physical: Math.round(physicalWeighted * 10) / 10,
      technical: Math.round(technicalWeighted * 10) / 10,
      mental: Math.round(mentalWeighted * 10) / 10,
      cognitive: Math.round(cognitiveWeighted * 10) / 10,
      behavioral: Math.round((talent.behavioralProfile ? talent.behavioralProfile.average : 9.5) * 10) / 10,
      performance: Math.round(perfWeighted * 10) / 10
    }
  };
}

// Initialisation globale des scores INTS pour tous les profils
if (typeof EDUCSTARS_DATA !== 'undefined' && EDUCSTARS_DATA.talents) {
  EDUCSTARS_DATA.talents.forEach(t => {
    const calc = calculateINTS(t);
    t.intsScore = calc.score;
    t.intsBreakdown = calc.breakdown;
  });
}

