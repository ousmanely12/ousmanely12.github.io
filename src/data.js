export const portfolioData = {
  personal: {
    name: "Mohamed Ousmane LY",
    title: "Développeur full-stack junior",
    subtitle: "Ouvert aux postes au Gabon",
    location: "Thiès Keur Dago, Sénégal",
    email: "mohamedousmanely@gmail.com",
    phone: "+221 77 566 72 64",
    // Liens à compléter (laisser vide masque le bouton sur le site)
    github: "https://github.com/ousmanely12",
    bio: "Je développe des applications web avec React, Node.js, Express et SQL. Avec mon équipe, j’ai conçu BATIPME-SN pour aider les responsables de chantier à suivre les travaux et les dépenses. Basé à Thiès, je recherche un poste de développeur full-stack junior, notamment au Gabon.",
    // Déposer le CV dans public/ puis indiquer "/cv-mohamed-ousmane-ly.pdf" ici
    cvUrl: "/cv-mohamed-ousmane-ly.pdf",
    photos: [
      "/profile-1.jpg",
      "/profile-2.jpg"
    ]
  },
  stats: [
    { label: "Stage au CNRA", value: "3 mois" },
    { label: "Projets majeurs", value: "4" },
    { label: "Soutenance de L3", value: "16/20" },
    { label: "Club Numérique", value: "Président" }
  ],
  skills: [
    {
      category: "Front-End & Mobile",
      icon: "layout",
      items: [
        { name: "HTML5 / CSS3", level: 90 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "React.js", level: 80 },
        { name: "React Native", level: 70 }
      ]
    },
    {
      category: "Back-End & API",
      icon: "server",
      items: [
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 75 },
        { name: "Notions en NestJS", level: 55 }
      ]
    },
    {
      category: "Bases de données",
      icon: "database",
      items: [
        { name: "SQL (PostgreSQL, MySQL)", level: 75 },
        { name: "Conception BD", level: 78 }
      ]
    },
    {
      category: "Outils & Déploiement",
      icon: "cloud",
      items: [
        { name: "Git & GitHub", level: 85 },
        { name: "Render & Netlify", level: 80 },
        { name: "Suite Office / Docs", level: 90 }
      ]
    }
  ],
  projects: [
    {
      id: "batipme-sn",
      title: "BATIPME-SN — Gestion de Chantiers BTP",
      category: "web",
      status: "Projet de fin de cycle",
      description: "J’ai participé à la conception et au développement de cette application en équipe. Les responsables peuvent planifier les tâches, comparer les dépenses au budget prévu et suivre les matériaux, la main-d’œuvre et les équipements par chantier.",
      technologies: ["React", "NestJS", "PostgreSQL", "API Groq (IA)", "PWA"],
      githubUrl: "https://github.com/mansanael/smi-2026/tree/btp",
      demoUrl: "https://smi-2026.vercel.app",
      featured: true,
      metrics: "Estimation de devis et génération de rapports avec l’IA, saisie vocale et accès par rôle"
    },
    {
      id: "eval-profs",
      title: "SMI PULSE — Évaluation Anonyme des Enseignants",
      category: "web",
      description: "Plateforme permettant aux étudiants d'évaluer anonymement leurs enseignants, avec un espace dédié pour les étudiants, les professeurs (statistiques, export) et l'administration (comptes, semestres, codes d'inscription).",
      technologies: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "JWT"],
      githubUrl: "https://github.com/ousmanely12/Plateforme-d-valuation-P-dagogique-des-enseignants-de-SMI",
      // Démo à revérifier : https://sup-management-intelligentsia-dlw2.onrender.com
      demoNote: "Hébergement gratuit : le premier chargement peut prendre ~1 min.",
      featured: true,
      metrics: "API REST, authentification JWT, 3 espaces (étudiant, professeur, admin)"
    },
    {
      id: "chatbot-smi",
      title: "Chatbot Intelligent pour Étudiants SMI",
      category: "ai",
      status: "Projet terminé",
      description: "Le chatbot utilise des profils au format JSON pour présenter les étudiants de SMI. L’utilisateur choisit parmi quatre tons de réponse. Une fonction Netlify interroge l’API Groq côté serveur.",
      technologies: ["HTML5", "CSS3", "JavaScript", "API Groq (Qwen3)", "Netlify Functions"],
      githubUrl: "https://github.com/ousmanely12/Chatbot-Intelligent",
      demoUrl: "https://chatbot-smi.netlify.app",
      featured: true,
      metrics: "RAG sur données JSON, cache des réponses, clé API protégée côté serveur"
    },
    {
      id: "dashboard-rh",
      title: "Dashboard RH — Gestion des Employés",
      category: "web",
      description: "Application web de gestion des ressources humaines : fiches employés, gestion des congés et organigramme de l'entreprise. Développée en JavaScript vanilla, sans framework.",
      technologies: ["HTML5", "CSS3", "JavaScript", "localStorage"],
      githubUrl: "https://github.com/ousmanely12/dashboard-rh",
      demoUrl: "https://ousmanely12.github.io/dashboard-rh/",
      featured: true,
      metrics: "CRUD complet, recherche en temps réel, pagination, organigramme SVG"
    }
  ],
  education: [
    {
      period: "2025 - 2026",
      title: "L3 Informatique de Gestion",
      institution: "Sup Management Intelligentsia (SMI) — Thiès",
      description: "Soutenance de BATIPME-SN le 16 décembre 2026. Note de soutenance de 16/20. Validation officielle du diplôme en attente."
    },
    {
      period: "2024 - 2025",
      title: "L2 Informatique de Gestion & L2 Anglais",
      institution: "SMI & UCAD",
      description: "Double cursus technique et linguistique pour une meilleure maîtrise de la communication internationale."
    },
    {
      period: "2023 - 2024",
      title: "L1 Informatique de Gestion & L1 Anglais",
      institution: "SMI & UCAD",
      description: "Bases algorithmiques, programmation web et consolidation de l'expression anglaise."
    },
    {
      period: "2022 - 2023",
      title: "Baccalauréat, série L1",
      institution: "Lycée de Bambey",
      description: "Série littéraire."
    }
  ],
  experiences: [
    {
      period: "Septembre à décembre 2025 · 3 mois",
      role: "Stagiaire en informatique",
      organization: "Centre national de recherche agronomique (CNRA) de Bambey",
      description: "Ma mission consistait à concevoir un site web pour un restaurant. J’ai également été initié au câblage réseau."
    },
    {
      period: "2025 - 2026",
      role: "Président du Club Numérique",
      organization: "SMI",
      description: "Animation d'ateliers tech, sensibilisation aux outils numériques et coordination des initiatives étudiantes."
    },
    {
      period: "2025 - 2026",
      role: "Créateur de contenus",
      organization: "XAMTECH Challenge",
      description: "Conception des visuels, montage de vidéos et génération de contenus innovants intégrant l'intelligence artificielle pour la compétition."
    }
  ],
  languages: [
    { name: "Français", level: "80%", desc: "Avancé / Langue de travail" },
    { name: "Anglais", level: "50%", desc: "Intermédiaire / Cursus UCAD" }
  ]
};
