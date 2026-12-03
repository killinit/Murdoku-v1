export const pl = {
  COMMON: {
    HEADER: {
      APP_TITLE: 'Murdoku AI',
      APP_SUBTITLE: 'Proceduralne Sudoku Detektywistyczne',
      MY_GAMES: 'Moje Gry',
      GENERATOR: 'Generator',
      THE_GAME: 'Gra',
      SUMMARY: 'Podsumowanie',
      HOW_TO_PLAY: 'Jak Grać',
      LEADERBOARD: 'Rangi',
      PRINT_PDF: 'Drukuj PDF',
      SHARE: 'Udostępnij',
      LOG_IN: 'Zaloguj Się',
      LOG_OUT: 'Wyloguj',
      SOUND: 'Dźwięk',
      STREAK: 'Seria'
    },
    NAV: {
      MY_GAMES: 'Moje Gry',
      GENERATOR: 'Generator',
      THE_GAME: 'Gra',
      SUMMARY: 'Podsumowanie'
    },
    LOGIN: {
      DETECTIVE_ACCESS: 'Dostęp Detektywa',
      LOGIN_REQUIRED_MSG: 'Wymagane zalogowanie, aby rozpocząć grę w Murdoku',
      LOGIN_SYNC_MSG: 'Zaloguj się, aby synchronizować postępy z bazą Firebase',
      EMAIL_ADDRESS: 'Adres E-mail',
      PASSWORD: 'Hasło',
      LOG_IN_NOW: 'Zaloguj Się',
      LOG_IN_SUBMIT: 'Zaloguj do Konta',
      PROVISIONED_NOTICE: 'Konta są zakładane przez Administratora w Firebase Auth.',
      ERR_REQUIRED: 'Wprowadź adres e-mail oraz hasło.',
      ERR_CREDENTIALS: 'Niepoprawny e-mail lub hasło. Skontaktuj się z Administratorem.',
      ERR_FORMAT: 'Niepoprawny format adresu e-mail.',
      ERR_TOO_MANY: 'Zbyt wiele nieudanych prób. Spróbuj ponownie później.'
    }
  },
  GAME: {
    BOARD: {
      PLANS: 'Plan',
      CELLS: 'pól',
      LARGE_GRID_MODE: 'Tryb Dużej Siatki',
      ZOOM_IN: 'Powiększ',
      ZOOM_OUT: 'Pomniejsz',
      RESET_ZOOM: 'Reset Widoku',
      LOCK_TOGGLE: 'Zablokuj Widok Planszy'
    },
    SUSPECTS: {
      HEADER: 'Podejrzani i Wskazówki',
      SELECT_SUSPECT: 'Wybierz podejrzanego, aby aktywować tryb stawiania',
      CLICK_SUSPECT: 'Kliknij podejrzanego, aby zobaczyć wskazówki i postawić',
      VICTIM: 'Ofiara',
      MURDERER: 'Morderca',
      SUSPECT: 'Podejrzany',
      OBSCURED_CLUE: '🌫️ [Mgła Noir: Wskazówka Ukryta]'
    },
    TOOLBAR: {
      NOTE_MODE: 'Tryb Notatek',
      PLACE_MODE: 'Tryb Stawiania',
      IMPOSSIBLE_X: 'Niemożliwe (X)',
      ERASER: 'Gumka',
      CLEAR_ALL: 'Wyczyść Wszystko',
      CONFIRM_CLEAR: 'Czy na pewno chcesz wyczyścić wszystkich postawionych podejrzanych i notatki?',
      UNDO: 'Cofnij',
      HINT: 'Wskazówka',
      SUBMIT: 'Sprawdź Rozwiązanie'
    },
    NARRATIVE: {
      CRIME_SCENE_REPORT: 'Raport z Miejsca Zbrodni',
      VICTIM_FOUND: 'Ofiara znaleziona w pokoju {room}',
      SUSPECTS_IN_BUILDING: 'Podejrzani w budynku: {count}',
      INTERROGATE: 'Przesłuchaj Podejrzanego',
      INTERROGATE_PLACEHOLDER: 'Zapytaj podejrzanego o jego alibi lub motywy...',
      ASK_AI: 'Zapytaj Podejrzanego',
      FORMULATING_ALIBI: 'formułuje alibi...'
    },
    VICTORIOUS: {
      SOLVED_TITLE: 'Sprawa Rozwiązana! Morderca Ujęty!',
      SOLVED_DESC: 'Twoja detektywistyczna logika zdemaskowała zabójcę!',
      SOLVE_TIME: 'Czas Rozwiązania',
      DETECTIVE_SCORE: 'Wynik Detektywa',
      CURRENT_STREAK: 'Aktualna Seria',
      DETECTIVE_RANK: 'Ranga Detektywa',
      NEXT_CASE: 'Kolejna Sprawa',
      PRINT_CASE_SHEET: 'Drukuj Plik Sprawy'
    }
  },
  GENERATOR: {
    PAGE: {
      TITLE: 'Wybierz Erę Kryminału',
      CUSTOM_PROMPT_TITLE: 'Własny Prompt AI',
      CUSTOM_PROMPT_DESC: 'Opisz dowolne miejsce, epokę lub scenariusz zbrodni dla AI!',
      CUSTOM_PROMPT_PLACEHOLDER: 'np. Morderstwo w kolonii na Marsie w roku 2188...',
      DIFFICULTY: 'Poziom Trudności',
      GRID_SIZE: 'Rozmiar Siatki',
      SUSPECT_COUNT: 'Liczba Podejrzanych',
      AVATAR_STYLE: 'Styl Avatarów & Generowanie',
      GENERATE_BUTTON: 'Generuj Nową Sprawę AI',
      GENERATING: 'Generowanie Planszy & Historii...'
    },
    AVATARS: {
      PRESET12: 'Klasyczne Avatary (Noir Classic)',
      CYBER: 'Cyberpunk & Futurizm',
      CUSTOM: 'Generuj z Opisu AI'
    },
    ERAS: {
      POIROT_TITLE: 'Hercule Poirot (Art Déco 1920)',
      POIROT_DESC: 'Belgijski intelekt, wielkie rezydencje, zatruta herbata, luksusowe pociągi.',
      SHERLOCK_TITLE: 'Sherlock Holmes (Wiktoriański Noir)',
      SHERLOCK_DESC: 'Mgliste uliczki Londynu, gabinet na Baker Street, palarnie opium, brukowane aleje.',
      MODERN_TITLE: 'Nowoczesny Kryminał (Cyber Tech)',
      MODERN_DESC: 'Penthousy, serwerownie, kradzieże kryptowalut, cyfrowa kryminalistyka.',
      RETRO90S_TITLE: 'Retro Sleuth Lat 90. (Klimat Suburbia)',
      RETRO90S_DESC: 'Nostalgiczny salon gier, wypożyczalnia VHS, internet dial-up, klimaty grunge.',
      CUSTOM_TITLE: 'Własny Scenariusz AI',
      CUSTOM_DESC: 'Opisz dowolne miejsce, epokę lub scenariusz zbrodni!'
    }
  },
  MY_GAMES: {
    PAGE: {
      TITLE: 'Archiwum Spraw & Teczka Detektywa',
      SUBTITLE: 'Wybierz dowolną przeszłą sprawę, aby rozegrać ponownie lub przejrzeć pełne podsumowanie śledztwa.',
      SYNC_ACTIVE: 'Chmura Firebase Aktywna',
      LOCAL_MODE: 'Tryb Lokalny • Zaloguj się, aby synchronizować statystyki z bazą Firebase',
      LOG_IN_NOW: 'Zaloguj Się',
      ALL_CASES: 'Wszystkie Sprawy',
      COMPLETED: 'Ukończone',
      IN_PROGRESS: 'W Trakcie',
      EMPTY_STATE: 'Brak zapisanych plików spraw spełniających kryteria.',
      NEW_CASE: 'Generuj Nową Sprawę',
      GENERATE_FIRST: 'Generuj Pierwszą Sprawę AI',
      CASE_FILES_HISTORY: 'Pliki Spraw i Historia Gier',
      SELECT_PAST_CASE: 'Wybierz dowolną przeszłą sprawę, aby rozegrać ponownie lub przejrzeć pełne podsumowanie śledztwa.',
      SEARCH_CASES: 'Szukaj spraw...',
      FILTER_ALL: 'Wszystkie',
      FILTER_SOLVED: 'Rozwiązane',
      FILTER_UNSOLVED: 'Nierozwiązane',
      ACTIVE_CASE_IN_PROGRESS: 'Aktywna Sprawa w Trakcie',
      RESUME_CASE_BOARD: 'Wznów Planszę Sprawy',
      GRID_SUSPECTS_BANNER: 'Siatka {size}x{size} • {suspects} Podejrzanych'
    }
  },
  HOW_TO_PLAY: {
    MODAL: {
      TITLE: 'Jak Grać w Murdoku',
      GOAL_TITLE: 'Cel Gry',
      GOAL_DESC: 'Morderca był sam na sam z ofiarą (w tym samym pomieszczeniu). Użyj wskazówek, aby ustalić, kto gdzie przebywał.',
      RULES_TITLE: 'Zasady',
      RULE1: 'Jedna osoba na wiersz i na kolumnę.',
      RULE2: 'Podejrzanych można stawiać tylko na wolnych polach.',
      CONTROLS_TITLE: 'Sterowanie',
      CLICK_SUSPECT: 'Kliknij podejrzanego, aby aktywować stawianie',
      CLICK_CELL: 'Kliknij pole, aby przełączyć notatkę (literę kandydata)',
      PRESS_HOLD_CELL: 'Przytrzymaj lub kliknij dwukrotnie, aby POSTAWIĆ podejrzanego',
      KEYWORDS_TITLE: 'Legenda Słów Kluczowych',
      BESIDE: 'obok',
      BESIDE_DESC: 'Z lewej, prawej, na górze lub na dole, w tym samym pokoju.',
      ALONE: 'sam/sama',
      ALONE_DESC: 'Nikt inny nie był w tym pokoju (nawet ofiara).',
      ALONE_WITH: 'sam na sam z',
      ALONE_WITH_DESC: 'Tylko te osoby były w tym pomieszczeniu.',
      EMPTY_AREA: 'pusty obszar',
      EMPTY_AREA_DESC: 'Obszar, w którym nikogo nie było, nawet ofiary.',
      CORNER: 'narożnik',
      CORNER_DESC: 'Miejsce, w którym łączą się dwie ściany pokoju.',
      DIAGONAL: 'przekątna',
      DIAGONAL_DESC: 'Na tej samej przekątnej co pole targetowe.',
      ROW: 'wiersz',
      ROW_DESC: 'Pozioma linia pól.',
      COLUMN: 'kolumna',
      COLUMN_DESC: 'Pionowa linia pól.',
      WEST_OF: 'na zachód od',
      WEST_OF_DESC: 'Dowolne pole na lewo od wskazanego pola.',
      EAST_OF: 'na wschód od',
      EAST_OF_DESC: 'Dowolne pole na prawo od wskazanego pola.',
      FURNITURE_RULES_TITLE: 'Zasady Mebli i Klasyfikacja Zajętości',
      FURNITURE_GROUP1_TITLE: '🪑 Grupa 1: Meble Zajmowalne (Podejrzany Dozwolony)',
      FURNITURE_GROUP1_DESC: 'Krzesła, Łóżka, Sofy, Fotele, Ławki i Dywany. Podejrzani MOGĄ siedzieć, leżeć lub stać na tych polach podczas zbrodni.',
      FURNITURE_GROUP2_TITLE: 'Grupa 2: Meble Niezajmowalne (Zablokowane)',
      FURNITURE_GROUP2_DESC: 'Szafy, Stoły Jadalniane, Blaty Kuchenne, Regały na Książki i Kominki. Podejrzani NIE MOGĄ wchodzić na te pola!'
    }
  },
  LEADERBOARD: {
    MODAL: {
      TITLE: 'Globalny Ranking Detektywów',
      SUBTITLE: 'Rangowanie Zsynchronizowane z Firebase',
      RANK: 'Pozycja',
      DETECTIVE: 'Detektyw',
      SCORE: 'Wynik',
      CASES_SOLVED: 'Rozwiązane Sprawy',
      STREAK: 'Seria',
      NO_DATA: 'Brak zarejestrowanych rekordów detektywistycznych.'
    }
  },
  PRINT_PDF: {
    MODAL: {
      TITLE: 'Drukuj Plik Sprawy Detektywistycznej',
      INSTRUCTIONS: 'Generuje 2-stronicowy plik PDF do druku z mapą, wskazówkami i zapieczętowanym kluczem.',
      DOWNLOAD_BUTTON: 'Drukuj / Zapisz do PDF',
      CLOSE: 'Zamknij'
    }
  },
  SOCIAL_SHARE: {
    MODAL: {
      TITLE: 'Udostępnij Sprawę',
      COPIED: 'Skopiowano link do sprawy i podsumowanie do schowka!',
      SHARE_STATS: 'Statystyki Sprawy'
    }
  },
  SUMMARY: {
    PAGE: {
      TITLE: 'Podsumowanie Sprawy i Analityka Detektywa',
      SOLVE_TIME: 'Czas Czas Rozwiązania',
      ACCURACY: 'Dokładność',
      CLUES_USED: 'Przejrzane Wskazówki',
      BACK_TO_GAME: 'Powrót do Planszy'
    }
  },
  FURNITURE: {
    bed: 'łóżko',
    wardrobe: 'szafa',
    table: 'stół',
    chair: 'krzesło',
    sofa: 'kanapa',
    plant: 'roślina doniczkowa',
    shrub: 'krzew',
    fireplace: 'kominek'
  }
};
