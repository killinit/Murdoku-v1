export const fr = {
  COMMON: {
    HEADER: {
      APP_TITLE: 'Murdoku IA',
      APP_SUBTITLE: 'Sudoku d\'Enquête Procédural',
      MY_GAMES: 'Mes Parties',
      GENERATOR: 'Générateur',
      THE_GAME: 'Jeu',
      SUMMARY: 'Résumé',
      HOW_TO_PLAY: 'Règles',
      LEADERBOARD: 'Classement',
      PRINT_PDF: 'Imprimer PDF',
      SHARE: 'Partager',
      LOG_IN: 'Se Connecter',
      LOG_OUT: 'Déconnexion',
      SOUND: 'Son',
      STREAK: 'Série'
    },
    NAV: {
      MY_GAMES: 'Mes Parties',
      GENERATOR: 'Générateur',
      THE_GAME: 'Jeu',
      SUMMARY: 'Résumé'
    },
    LOGIN: {
      DETECTIVE_ACCESS: 'Accès Détective',
      LOGIN_REQUIRED_MSG: 'Connexion requise pour jouer à Murdoku',
      LOGIN_SYNC_MSG: 'Connectez-vous pour synchroniser votre progression',
      EMAIL_ADDRESS: 'Adresse E-mail',
      PASSWORD: 'Mot de Passe',
      LOG_IN_NOW: 'Se Connecter',
      LOG_IN_SUBMIT: 'Connexion au Compte',
      PROVISIONED_NOTICE: 'Les comptes sont gérés par l\'Administrateur dans Firebase Auth.',
      ERR_REQUIRED: 'Veuillez saisir votre e-mail et mot de passe.',
      ERR_CREDENTIALS: 'Identifiants incorrects.',
      ERR_FORMAT: 'Format d\'adresse e-mail invalide.',
      ERR_TOO_MANY: 'Trop de tentatives échouées.'
    }
  },
  GAME: {
    BOARD: {
      PLANS: 'Plan',
      CELLS: 'cases',
      LARGE_GRID_MODE: 'Mode Grande Grille',
      ZOOM_IN: 'Zoomer',
      ZOOM_OUT: 'Dézoomer',
      RESET_ZOOM: 'Réinitialiser Zoom',
      LOCK_TOGGLE: 'Verrouiller la Vue'
    },
    SUSPECTS: {
      HEADER: 'Suspects & Indices',
      SELECT_SUSPECT: 'Sélectionnez un suspect pour placer',
      CLICK_SUSPECT: 'Cliquez sur le suspect pour voir les indices',
      VICTIM: 'La Victime',
      MURDERER: 'Le Meurtrier',
      SUSPECT: 'Suspect',
      OBSCURED_CLUE: '🌫️ [Brouillard Noir: Indice Masqué]'
    },
    TOOLBAR: {
      NOTE_MODE: 'Mode Note',
      PLACE_MODE: 'Mode Placer',
      IMPOSSIBLE_X: 'Impossible (X)',
      ERASER: 'Gomme',
      CLEAR_ALL: 'Tout Effacer',
      CONFIRM_CLEAR: 'Voulez-vous vraiment effacer tous les suspects et notes?',
      UNDO: 'Annuler',
      HINT: 'Indice',
      SUBMIT: 'Soumettre la Solution'
    },
    NARRATIVE: {
      CRIME_SCENE_REPORT: 'Rapport de Scène de Crime',
      VICTIM_FOUND: 'Victime trouvée dans {room}',
      SUSPECTS_IN_BUILDING: 'Suspects dans le bâtiment: {count}',
      INTERROGATE: 'Interroger le Suspect',
      INTERROGATE_PLACEHOLDER: 'Demandez un alibi...',
      ASK_AI: 'Interroger',
      FORMULATING_ALIBI: 'formule un alibi...'
    },
    VICTORIOUS: {
      SOLVED_TITLE: 'Affaire Résolue! Meurtrier Arrêté!',
      SOLVED_DESC: 'Votre esprit de déduction a démasqué le tueur!',
      SOLVE_TIME: 'Temps de Résolution',
      DETECTIVE_SCORE: 'Score',
      CURRENT_STREAK: 'Série Actuelle',
      DETECTIVE_RANK: 'Rang de Détective',
      NEXT_CASE: 'Affaire Suivante',
      PRINT_CASE_SHEET: 'Imprimer le Dossier'
    }
  },
  GENERATOR: {
    PAGE: {
      TITLE: 'Sélectionnez l\'Ère d\'Enquête',
      CUSTOM_PROMPT_TITLE: 'Scénario IA Personnalisé',
      CUSTOM_PROMPT_DESC: 'Décrivez n\'importe quel univers pour la génération IA!',
      CUSTOM_PROMPT_PLACEHOLDER: 'ex: Meurtre dans la colonie Martienne en 2188...',
      DIFFICULTY: 'Difficulté',
      GRID_SIZE: 'Taille de la Grille',
      SUSPECT_COUNT: 'Nombre de Suspects',
      AVATAR_STYLE: 'Style des Avatars',
      GENERATE_BUTTON: 'Générer la Nouvelle Affaire',
      GENERATING: 'Génération du Plateau & Récit...'
    },
    ERAS: {
      POIROT_TITLE: 'Hercule Poirot (Art Déco 1920)',
      POIROT_DESC: 'Intellect belge, manoirs, thé empoisonné, trains de luxe.',
      SHERLOCK_TITLE: 'Sherlock Holmes (Noir Victorien)',
      SHERLOCK_DESC: 'Ruelles brumeuses de Londres, Baker Street, pavés humides.',
      MODERN_TITLE: 'Crime Moderne (Cyber Tech)',
      MODERN_DESC: 'Penthouses haute technologie, fermes de serveurs, criminalistique numérique.',
      RETRO90S_TITLE: 'Retro Sleuth Années 90',
      RETRO90S_DESC: 'Salles d\'arcade nostalgiques, club VHS, internet 56k.',
      CUSTOM_TITLE: 'Prompt IA Sur Mesure',
      CUSTOM_DESC: 'Décrivez n\'importe quel scénario de crime!'
    }
  },
  MY_GAMES: {
    PAGE: {
      TITLE: 'Archives des Affaires',
      SYNC_ACTIVE: 'Synchronisation Cloud Firebase active',
      LOCAL_MODE: 'Mode Local • Connectez-vous pour synchroniser vos données',
      LOG_IN_NOW: 'Se Connecter',
      ALL_CASES: 'Toutes les Affaires',
      COMPLETED: 'Terminées',
      IN_PROGRESS: 'En Cours',
      EMPTY_STATE: 'Aucun fichier d\'affaire trouvé.',
      NEW_CASE: 'Générer une Affaire'
    }
  },
  HOW_TO_PLAY: {
    MODAL: {
      TITLE: 'Règles du Jeu Murdoku',
      GOAL_TITLE: 'Objectif',
      GOAL_DESC: 'Le meurtrier était seul avec la victime (dans la même pièce). Utilisez les indices pour deviner l\'emplacement de chacun.',
      RULES_TITLE: 'Règles',
      RULE1: 'Une personne par ligne et par colonne.',
      RULE2: 'Les suspects ne peuvent être placés que sur les cases occupables.',
      CONTROLS_TITLE: 'Contrôles',
      CLICK_SUSPECT: 'Sélectionner le suspect',
      CLICK_CELL: 'Cliquer sur une case pour ajouter une note',
      PRESS_HOLD_CELL: 'Maintenir enfoncé pour placer le suspect',
      KEYWORDS_TITLE: 'Mots-Clés',
      BESIDE: 'à côté de',
      BESIDE_DESC: 'À gauche, à droite, en haut ou en bas dans la même pièce.',
      ALONE: 'seul',
      ALONE_DESC: 'Personne d\'autre dans la pièce.',
      ALONE_WITH: 'seul avec',
      ALONE_WITH_DESC: 'Seules ces personnes étaient dans la pièce.',
      EMPTY_AREA: 'zone vide',
      EMPTY_AREA_DESC: 'Zone totalement vide.',
      CORNER: 'coin',
      CORNER_DESC: 'Intersection de deux murs.',
      DIAGONAL: 'diagonale',
      DIAGONAL_DESC: 'Sur la même diagonale.',
      ROW: 'ligne',
      ROW_DESC: 'Ligne horizontale.',
      COLUMN: 'colonne',
      COLUMN_DESC: 'Ligne verticale.',
      WEST_OF: 'à l\'ouest de',
      WEST_OF_DESC: 'À gauche de la case.',
      EAST_OF: 'à l\'est de',
      EAST_OF_DESC: 'À droite de la case.'
    }
  },
  LEADERBOARD: {
    MODAL: {
      TITLE: 'Classement Mondial des Détectives',
      SUBTITLE: 'Classements Synchronisés avec Firebase',
      RANK: 'Rang',
      DETECTIVE: 'Détective',
      SCORE: 'Score',
      CASES_SOLVED: 'Affaires Résolues',
      STREAK: 'Série',
      NO_DATA: 'Aucun enregistrement.'
    }
  },
  PRINT_PDF: {
    MODAL: {
      TITLE: 'Imprimer le Dossier d\'Affaire',
      INSTRUCTIONS: 'Génère un PDF imprimable.',
      DOWNLOAD_BUTTON: 'Imprimer / Sauvegarder en PDF',
      CLOSE: 'Fermer'
    }
  },
  SOCIAL_SHARE: {
    MODAL: {
      TITLE: 'Partager l\'Affaire',
      COPIED: 'Lien copié dans le presse-papier!',
      SHARE_STATS: 'Statistiques de l\'Affaire'
    }
  },
  SUMMARY: {
    PAGE: {
      TITLE: 'Résumé de l\'Affaire',
      SOLVE_TIME: 'Temps',
      ACCURACY: 'Précision',
      CLUES_USED: 'Indices Consultés',
      BACK_TO_GAME: 'Retour au Plateau'
    }
  },
  FURNITURE: {
    bed: 'lit',
    wardrobe: 'armoire',
    table: 'table',
    chair: 'chaise',
    sofa: 'canapé',
    plant: 'plante en pot',
    shrub: 'arbuste',
    fireplace: 'cheminée'
  }
};
