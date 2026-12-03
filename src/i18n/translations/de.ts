export const de = {
  COMMON: {
    HEADER: {
      APP_TITLE: 'Murdoku AI',
      APP_SUBTITLE: 'Prozedurales Detektiv-Sudoku',
      MY_GAMES: 'Meine Spiele',
      GENERATOR: 'Generator',
      THE_GAME: 'Spiel',
      SUMMARY: 'Zusammenfassung',
      HOW_TO_PLAY: 'Spielregeln',
      LEADERBOARD: 'Rangliste',
      PRINT_PDF: 'PDF Drucken',
      SHARE: 'Teilen',
      LOG_IN: 'Anmelden',
      LOG_OUT: 'Abmelden',
      SOUND: 'Ton',
      STREAK: 'Serie'
    },
    NAV: {
      MY_GAMES: 'Meine Spiele',
      GENERATOR: 'Generator',
      THE_GAME: 'Spiel',
      SUMMARY: 'Zusammenfassung'
    },
    LOGIN: {
      DETECTIVE_ACCESS: 'Detektiv-Zugang',
      LOGIN_REQUIRED_MSG: 'Anmeldung erforderlich, um Murdoku zu spielen',
      LOGIN_SYNC_MSG: 'Anmelden zum Synchronisieren des Fortschritts',
      EMAIL_ADDRESS: 'E-Mail-Adresse',
      PASSWORD: 'Passwort',
      LOG_IN_NOW: 'Jetzt Anmelden',
      LOG_IN_SUBMIT: 'Bei Konto Anmelden',
      PROVISIONED_NOTICE: 'Konten werden vom Administrator in Firebase Auth erstellt.',
      ERR_REQUIRED: 'Bitte E-Mail und Passwort eingeben.',
      ERR_CREDENTIALS: 'Ungültige Anmeldedaten.',
      ERR_FORMAT: 'Ungültiges E-Mail-Format.',
      ERR_TOO_MANY: 'Zu viele fehlgeschlagene Versuche.'
    }
  },
  GAME: {
    BOARD: {
      PLANS: 'Grundriss',
      CELLS: 'Felder',
      LARGE_GRID_MODE: 'Großes Raster',
      ZOOM_IN: 'Vergrößern',
      ZOOM_OUT: 'Verkleinern',
      RESET_ZOOM: 'Zoom Zurücksetzen',
      LOCK_TOGGLE: 'Ansicht Sperren'
    },
    SUSPECTS: {
      HEADER: 'Verdächtige & Hinweise',
      SELECT_SUSPECT: 'Verdächtigen auswählen zum Platzieren',
      CLICK_SUSPECT: 'Verdächtigen anklicken für Hinweise',
      VICTIM: 'Das Opfer',
      MURDERER: 'Der Mörder',
      SUSPECT: 'Verdächtiger',
      OBSCURED_CLUE: '🌫️ [Noir-Nebel: Hinweis verdeckt]'
    },
    TOOLBAR: {
      NOTE_MODE: 'Notiz-Modus',
      PLACE_MODE: 'Platzierungs-Modus',
      IMPOSSIBLE_X: 'Unmöglich (X)',
      ERASER: 'Radiergummi',
      CLEAR_ALL: 'Alles Löschen',
      CONFIRM_CLEAR: 'Möchten Sie wirklich alle Verdächtigen und Notizen löschen?',
      UNDO: 'Rückgängig',
      HINT: 'Hinweis',
      SUBMIT: 'Fall Lösungsprüfung'
    },
    NARRATIVE: {
      CRIME_SCENE_REPORT: 'Tatortbericht',
      VICTIM_FOUND: 'Opfer gefunden in {room}',
      SUSPECTS_IN_BUILDING: 'Verdächtige im Gebäude: {count}',
      INTERROGATE: 'Verdächtigen Verhören',
      INTERROGATE_PLACEHOLDER: 'Nach dem Alibi fragen...',
      ASK_AI: 'Fragen',
      FORMULATING_ALIBI: 'formuliert ein Alibi...'
    },
    VICTORIOUS: {
      SOLVED_TITLE: 'Fall Gelöst! Mörder Gefasst!',
      SOLVED_DESC: 'Ihre scharfe Logik hat den Täter entlarvt!',
      SOLVE_TIME: 'Lösungszeit',
      DETECTIVE_SCORE: 'Punktezahl',
      CURRENT_STREAK: 'Aktuelle Serie',
      DETECTIVE_RANK: 'Detektiv-Rang',
      NEXT_CASE: 'Nächster Fall',
      PRINT_CASE_SHEET: 'Fallakte Drucken'
    }
  },
  GENERATOR: {
    PAGE: {
      TITLE: 'Wählen Sie die Krimi-Ära',
      CUSTOM_PROMPT_TITLE: 'Eigener KI-Szenario',
      CUSTOM_PROMPT_DESC: 'Beschreiben Sie ein beliebiges Szenario!',
      CUSTOM_PROMPT_PLACEHOLDER: 'z.B. Mord auf Mars-Kolonie Alpha im Jahr 2188...',
      DIFFICULTY: 'Schwierigkeitsgrad',
      GRID_SIZE: 'Spielfeldgröße',
      SUSPECT_COUNT: 'Anzahl Verdächtiger',
      AVATAR_STYLE: 'Avatar-Stil',
      GENERATE_BUTTON: 'Neuen Fall Generieren',
      GENERATING: 'Generiere Spielfeld & Story...'
    },
    ERAS: {
      POIROT_TITLE: 'Hercule Poirot (1920er Art Déco)',
      POIROT_DESC: 'Belgischer Intellekt, Herrenhäuser, vergifteter Tee, Luxuszüge.',
      SHERLOCK_TITLE: 'Sherlock Holmes (Victorian Noir)',
      SHERLOCK_DESC: 'Nebelige Londoner Gassen, Baker Street, Kopfsteinpflaster.',
      MODERN_TITLE: 'Modern Crime (Cyber Tech)',
      MODERN_DESC: 'High-Tech-Penthouses, Serverfarmen, digitale Forensik.',
      RETRO90S_TITLE: '90s Retro Sleuth',
      RETRO90S_DESC: 'Nostalgische Arcade, Videothek, Dial-up Internet.',
      CUSTOM_TITLE: 'Eigener KI-Prompt',
      CUSTOM_DESC: 'Beschreiben Sie ein beliebiges Szenario!'
    }
  },
  MY_GAMES: {
    PAGE: {
      TITLE: 'Fallarchiv',
      SYNC_ACTIVE: 'Firebase Cloud-Sync aktiv',
      LOCAL_MODE: 'Lokaler Modus • Anmelden zum Synchronisieren',
      LOG_IN_NOW: 'Jetzt Anmelden',
      ALL_CASES: 'Alle Fälle',
      COMPLETED: 'Abgeschlossen',
      IN_PROGRESS: 'In Bearbeitung',
      EMPTY_STATE: 'Keine gespeicherten Fälle gefunden.',
      NEW_CASE: 'Neuen Fall Generieren'
    }
  },
  HOW_TO_PLAY: {
    MODAL: {
      TITLE: 'Murdoku Spielregeln',
      GOAL_TITLE: 'Ziel',
      GOAL_DESC: 'Der Mörder war alleine mit dem Opfer im selben Raum. Nutzen Sie Hinweise zur Ermittlung.',
      RULES_TITLE: 'Regeln',
      RULE1: 'Eine Person pro Zeile und Spalte.',
      RULE2: 'Verdächtige nur auf freien Feldern platzieren.',
      CONTROLS_TITLE: 'Steuerung',
      CLICK_SUSPECT: 'Verdächtigen auswählen',
      CLICK_CELL: 'Notiz umstellen',
      PRESS_HOLD_CELL: 'Gedrückt halten zum Platzieren',
      KEYWORDS_TITLE: 'Schlüsselwörter',
      BESIDE: 'neben',
      BESIDE_DESC: 'Direkt benachbart im selben Raum.',
      ALONE: 'allein',
      ALONE_DESC: 'Niemand sonst im Raum.',
      ALONE_WITH: 'allein mit',
      ALONE_WITH_DESC: 'Nur diese Personen im Raum.',
      EMPTY_AREA: 'leerer Bereich',
      EMPTY_AREA_DESC: 'Keine Personen im Bereich.',
      CORNER: 'Ecke',
      CORNER_DESC: 'Treffpunkt zweier Wände.',
      DIAGONAL: 'diagonal',
      DIAGONAL_DESC: 'Auf derselben Diagonale.',
      ROW: 'Zeile',
      ROW_DESC: 'Horizontale Reihe.',
      COLUMN: 'Spalte',
      COLUMN_DESC: 'Vertikale Reihe.',
      WEST_OF: 'westlich von',
      WEST_OF_DESC: 'Links vom Zielfeld.',
      EAST_OF: 'östlich von',
      EAST_OF_DESC: 'Rechts vom Zielfeld.'
    }
  },
  LEADERBOARD: {
    MODAL: {
      TITLE: 'Globale Detektiv-Rangliste',
      SUBTITLE: 'Firebase Synchronisiert',
      RANK: 'Rang',
      DETECTIVE: 'Detektiv',
      SCORE: 'Punkte',
      CASES_SOLVED: 'Gelöste Fälle',
      STREAK: 'Serie',
      NO_DATA: 'Noch keine Einträge.'
    }
  },
  PRINT_PDF: {
    MODAL: {
      TITLE: 'Fallakte Drucken',
      INSTRUCTIONS: 'Generiert ein druckbares PDF.',
      DOWNLOAD_BUTTON: 'Als PDF Drucken / Speichern',
      CLOSE: 'Schließen'
    }
  },
  SOCIAL_SHARE: {
    MODAL: {
      TITLE: 'Fall Teilen',
      COPIED: 'Link in Zwischenablage kopiert!',
      SHARE_STATS: 'Fallstatistiken'
    }
  },
  SUMMARY: {
    PAGE: {
      TITLE: 'Fallzusammenfassung',
      SOLVE_TIME: 'Zeit',
      ACCURACY: 'Genauigkeit',
      CLUES_USED: 'Gesehene Hinweise',
      BACK_TO_GAME: 'Zurück zum Spiel'
    }
  },
  FURNITURE: {
    bed: 'Bett',
    wardrobe: 'Kleiderschrank',
    table: 'Tisch',
    chair: 'Stuhl',
    sofa: 'Sofa',
    plant: 'Topfpflanze',
    shrub: 'Strauch',
    fireplace: 'Kamin'
  }
};
