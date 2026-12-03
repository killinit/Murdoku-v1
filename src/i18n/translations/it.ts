export const it = {
  COMMON: {
    HEADER: {
      APP_TITLE: 'Murdoku AI',
      APP_SUBTITLE: 'Sudoku Investigativo Procedurale',
      MY_GAMES: 'I Miei Giochi',
      GENERATOR: 'Generatore',
      THE_GAME: 'Gioco',
      SUMMARY: 'Riepilogo',
      HOW_TO_PLAY: 'Regole',
      LEADERBOARD: 'Classifica',
      PRINT_PDF: 'Stampa PDF',
      SHARE: 'Condividi',
      LOG_IN: 'Accedi',
      LOG_OUT: 'Esci',
      SOUND: 'Suono',
      STREAK: 'Serie'
    },
    NAV: {
      MY_GAMES: 'I Miei Giochi',
      GENERATOR: 'Generatore',
      THE_GAME: 'Gioco',
      SUMMARY: 'Riepilogo'
    },
    LOGIN: {
      DETECTIVE_ACCESS: 'Accesso Detective',
      LOGIN_REQUIRED_MSG: 'Accesso richiesto per giocare a Murdoku',
      LOGIN_SYNC_MSG: 'Accedi per sincronizzare i tuoi progressi in Firebase',
      EMAIL_ADDRESS: 'Indirizzo E-mail',
      PASSWORD: 'Password',
      LOG_IN_NOW: 'Accedi Ora',
      LOG_IN_SUBMIT: 'Accedi all\'Account',
      PROVISIONED_NOTICE: 'Gli account sono gestiti dall\'Amministratore in Firebase Auth.',
      ERR_REQUIRED: 'Inserisci e-mail e password.',
      ERR_CREDENTIALS: 'Credenziali non valide.',
      ERR_FORMAT: 'Formato e-mail non valido.',
      ERR_TOO_MANY: 'Troppi tentativi falliti.'
    }
  },
  GAME: {
    BOARD: {
      PLANS: 'Planimetria',
      CELLS: 'celle',
      LARGE_GRID_MODE: 'Modalità Griglia Grande',
      ZOOM_IN: 'Ingrandisci',
      ZOOM_OUT: 'Riduci',
      RESET_ZOOM: 'Ripristina Zoom',
      LOCK_TOGGLE: 'Blocca Vista'
    },
    SUSPECTS: {
      HEADER: 'Sospetti e Indizi',
      SELECT_SUSPECT: 'Seleziona il sospetto per posizionarlo',
      CLICK_SUSPECT: 'Clicca sul sospetto per vedere gli indizi',
      VICTIM: 'La Vittima',
      MURDERER: 'L\'Assassino',
      SUSPECT: 'Sospetto',
      OBSCURED_CLUE: '🌫️ [Nebbia Noir: Indizio Nascosto]'
    },
    TOOLBAR: {
      NOTE_MODE: 'Modalità Note',
      PLACE_MODE: 'Modalità Posiziona',
      IMPOSSIBLE_X: 'Impossibile (X)',
      ERASER: 'Gomma',
      CLEAR_ALL: 'Cancella Tutto',
      CONFIRM_CLEAR: 'Sei sicuro di voler cancellare tutti i sospetti e le note?',
      UNDO: 'Annulla',
      HINT: 'Suggerimento',
      SUBMIT: 'Invia Soluzione'
    },
    NARRATIVE: {
      CRIME_SCENE_REPORT: 'Rapporto Scena del Crimine',
      VICTIM_FOUND: 'Vittima trovata nella stanza {room}',
      SUSPECTS_IN_BUILDING: 'Sospetti nell\'edificio: {count}',
      INTERROGATE: 'Interroga Sospetto',
      INTERROGATE_PLACEHOLDER: 'Chiedi dell\'alibi...',
      ASK_AI: 'Chiedi',
      FORMULATING_ALIBI: 'sta formulando un alibi...'
    },
    VICTORIOUS: {
      SOLVED_TITLE: 'Caso Risolto! Assassino Catturato!',
      SOLVED_DESC: 'La tua logica da detective ha smascherato il killer!',
      SOLVE_TIME: 'Tempo di Risoluzione',
      DETECTIVE_SCORE: 'Punteggio',
      CURRENT_STREAK: 'Serie Attuale',
      DETECTIVE_RANK: 'Grado Detective',
      NEXT_CASE: 'Prossimo Caso',
      PRINT_CASE_SHEET: 'Stampa Dossier'
    }
  },
  GENERATOR: {
    PAGE: {
      TITLE: 'Seleziona L\'Era del Mistero',
      CUSTOM_PROMPT_TITLE: 'Scenario Personalizzato IA',
      CUSTOM_PROMPT_DESC: 'Descrivi qualsiasi ambientazione per l\'IA!',
      CUSTOM_PROMPT_PLACEHOLDER: 'es. Omicidio nella colonia su Marte nel 2188...',
      DIFFICULTY: 'Difficoltà',
      GRID_SIZE: 'Dimensione Griglia',
      SUSPECT_COUNT: 'Numero di Sospetti',
      AVATAR_STYLE: 'Stile Avatar',
      GENERATE_BUTTON: 'Genera Nuovo Caso',
      GENERATING: 'Generazione Tabellone e Storia...'
    },
    ERAS: {
      POIROT_TITLE: 'Hercule Poirot (Art Déco 1920)',
      POIROT_DESC: 'Intelletto belga, dimore d\'epoca, tè avvelenato, treni di lusso.',
      SHERLOCK_TITLE: 'Sherlock Holmes (Noir Vittoriano)',
      SHERLOCK_DESC: 'Vicoli nebbiosi di Londra, Baker Street, ciottoli.',
      MODERN_TITLE: 'Crime Moderno (Cyber Tech)',
      MODERN_DESC: 'Attici ad alta tecnologia, server farm, informatica forense.',
      RETRO90S_TITLE: 'Retro Sleuth Anni 90',
      RETRO90S_DESC: 'Sale giochi nostalgiche, videoteca VHS, internet dial-up.',
      CUSTOM_TITLE: 'Prompt Personalizzato IA',
      CUSTOM_DESC: 'Descrivi qualsiasi scenario di crimine!'
    }
  },
  MY_GAMES: {
    PAGE: {
      TITLE: 'Archivio Casi',
      SYNC_ACTIVE: 'Sincronizzazione Cloud Firebase attiva',
      LOCAL_MODE: 'Modalità Locale • Accedi per sincronizzare i tuoi dati',
      LOG_IN_NOW: 'Accedi Ora',
      ALL_CASES: 'Tutti i Casi',
      COMPLETED: 'Completati',
      IN_PROGRESS: 'In Corso',
      EMPTY_STATE: 'Nessun file di caso trovato.',
      NEW_CASE: 'Genera Nuovo Caso'
    }
  },
  HOW_TO_PLAY: {
    MODAL: {
      TITLE: 'Come Giocare a Murdoku',
      GOAL_TITLE: 'Obiettivo',
      GOAL_DESC: 'L\'assassino era da solo con la vittima (nella stessa stanza). Usa gli indizi per scoprire le posizioni.',
      RULES_TITLE: 'Regole',
      RULE1: 'Una persona per riga e per colonna.',
      RULE2: 'I sospetti possono essere posizionati solo su celle libere.',
      CONTROLS_TITLE: 'Controlli',
      CLICK_SUSPECT: 'Seleziona sospetto',
      CLICK_CELL: 'Clicca sulla cella per modificare le note',
      PRESS_HOLD_CELL: 'Tieni premuto per posizionare',
      KEYWORDS_TITLE: 'Parole Chiave',
      BESIDE: 'accanto a',
      BESIDE_DESC: 'A sinistra, destra, sopra o sotto nella stessa stanza.',
      ALONE: 'da solo',
      ALONE_DESC: 'Nessun altro nella stanza.',
      ALONE_WITH: 'da solo con',
      ALONE_WITH_DESC: 'Solo queste persone erano nella stanza.',
      EMPTY_AREA: 'area vuota',
      EMPTY_AREA_DESC: 'Nessuno presente nell\'area.',
      CORNER: 'angolo',
      CORNER_DESC: 'Punto d\'incontro di due pareti.',
      DIAGONAL: 'diagonale',
      DIAGONAL_DESC: 'Sulla stessa diagonale.',
      ROW: 'riga',
      ROW_DESC: 'Linea orizzontale.',
      COLUMN: 'colonna',
      COLUMN_DESC: 'Linea verticale.',
      WEST_OF: 'a ovest di',
      WEST_OF_DESC: 'A sinistra della cella.',
      EAST_OF: 'a est di',
      EAST_OF_DESC: 'A destra della cella.'
    }
  },
  LEADERBOARD: {
    MODAL: {
      TITLE: 'Classifica Globale Detective',
      SUBTITLE: 'Sincronizzata con Firebase',
      RANK: 'Posizione',
      DETECTIVE: 'Detective',
      SCORE: 'Punteggio',
      CASES_SOLVED: 'Casi Risolti',
      STREAK: 'Serie',
      NO_DATA: 'Nessun record salvato.'
    }
  },
  PRINT_PDF: {
    MODAL: {
      TITLE: 'Stampa Dossier Caso',
      INSTRUCTIONS: 'Genera un PDF stampabile con indizi e mappa.',
      DOWNLOAD_BUTTON: 'Stampa / Salva in PDF',
      CLOSE: 'Chiudi'
    }
  },
  SOCIAL_SHARE: {
    MODAL: {
      TITLE: 'Condividi Caso',
      COPIED: 'Link copiato negli appunti!',
      SHARE_STATS: 'Statistiche Caso'
    }
  },
  SUMMARY: {
    PAGE: {
      TITLE: 'Riepilogo del Caso',
      SOLVE_TIME: 'Tempo',
      ACCURACY: 'Precisione',
      CLUES_USED: 'Indizi Consultati',
      BACK_TO_GAME: 'Torna al Tabellone'
    }
  },
  FURNITURE: {
    bed: 'letto',
    wardrobe: 'armadio',
    table: 'tavolo',
    chair: 'sedia',
    sofa: 'divano',
    plant: 'pianta in vaso',
    shrub: 'cespuglio',
    fireplace: 'camino'
  }
};
