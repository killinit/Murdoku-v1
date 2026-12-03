export const es = {
  COMMON: {
    HEADER: {
      APP_TITLE: 'Murdoku IA',
      APP_SUBTITLE: 'Sudoku de Misterio Procedural',
      MY_GAMES: 'Mis Juegos',
      GENERATOR: 'Generador',
      THE_GAME: 'Juego',
      SUMMARY: 'Resumen',
      HOW_TO_PLAY: 'Cómo Jugar',
      LEADERBOARD: 'Clasificación',
      PRINT_PDF: 'Imprimir PDF',
      SHARE: 'Compartir',
      LOG_IN: 'Iniciar Sesión',
      LOG_OUT: 'Cerrar Sesión',
      SOUND: 'Sonido',
      STREAK: 'Racha'
    },
    NAV: {
      MY_GAMES: 'Mis Juegos',
      GENERATOR: 'Generador',
      THE_GAME: 'Juego',
      SUMMARY: 'Resumen'
    },
    LOGIN: {
      DETECTIVE_ACCESS: 'Acceso Detective',
      LOGIN_REQUIRED_MSG: 'Inicio de sesión obligatorio para jugar',
      LOGIN_SYNC_MSG: 'Inicia sesión para sincronizar progreso en Firebase',
      EMAIL_ADDRESS: 'Correo Electrónico',
      PASSWORD: 'Contraseña',
      LOG_IN_NOW: 'Iniciar Sesión',
      LOG_IN_SUBMIT: 'Acceder a la Cuenta',
      PROVISIONED_NOTICE: 'Las cuentas son gestionadas por el Administrador en Firebase Auth.',
      ERR_REQUIRED: 'Introduce tu correo y contraseña.',
      ERR_CREDENTIALS: 'Credenciales incorrectas.',
      ERR_FORMAT: 'Formato de correo no válido.',
      ERR_TOO_MANY: 'Demasiados intentos fallidos.'
    }
  },
  GAME: {
    BOARD: {
      PLANS: 'Plano',
      CELLS: 'casillas',
      LARGE_GRID_MODE: 'Modo Cuadrícula Grande',
      ZOOM_IN: 'Acercar',
      ZOOM_OUT: 'Alejar',
      RESET_ZOOM: 'Restablecer Zoom',
      LOCK_TOGGLE: 'Bloquear Vista'
    },
    SUSPECTS: {
      HEADER: 'Sospechosos y Pistas',
      SELECT_SUSPECT: 'Selecciona sospechoso para activar modo colocación',
      CLICK_SUSPECT: 'Haz clic en el sospechoso para ver pistas',
      VICTIM: 'La Víctima',
      MURDERER: 'El Asesino',
      SUSPECT: 'Sospechoso',
      OBSCURED_CLUE: '🌫️ [Niebla Noir: Pista Oculta]'
    },
    TOOLBAR: {
      NOTE_MODE: 'Modo Notas',
      PLACE_MODE: 'Modo Colocar',
      IMPOSSIBLE_X: 'Imposible (X)',
      ERASER: 'Borrador',
      CLEAR_ALL: 'Borrar Todo',
      CONFIRM_CLEAR: '¿Estás seguro de que deseas borrar todas las piezas y notas?',
      UNDO: 'Deshacer',
      HINT: 'Pista',
      SUBMIT: 'Enviar Solución'
    },
    NARRATIVE: {
      CRIME_SCENE_REPORT: 'Informe de la Escena del Crimen',
      VICTIM_FOUND: 'Víctima encontrada en {room}',
      SUSPECTS_IN_BUILDING: 'Sospechosos en el edificio: {count}',
      INTERROGATE: 'Interrogar Sospechoso',
      INTERROGATE_PLACEHOLDER: 'Pregunta sobre su coartada...',
      ASK_AI: 'Preguntar',
      FORMULATING_ALIBI: 'está formulando una coartada...'
    },
    VICTORIOUS: {
      SOLVED_TITLE: '¡Caso Resuelto! ¡Asesino Detenido!',
      SOLVED_DESC: '¡Tu brillante lógica de detective desenmascaró al culpable!',
      SOLVE_TIME: 'Tiempo de Resolución',
      DETECTIVE_SCORE: 'Puntuación',
      CURRENT_STREAK: 'Racha Actual',
      DETECTIVE_RANK: 'Rango de Detective',
      NEXT_CASE: 'Siguiente Caso',
      PRINT_CASE_SHEET: 'Imprimir Expediente'
    }
  },
  GENERATOR: {
    PAGE: {
      TITLE: 'Selecciona Época de Misterio',
      CUSTOM_PROMPT_TITLE: 'Escenario Personalizado IA',
      CUSTOM_PROMPT_DESC: '¡Describe cualquier entorno para generación por IA!',
      CUSTOM_PROMPT_PLACEHOLDER: 'p. ej., Asesinato en la colonia de Marte en el año 2188...',
      DIFFICULTY: 'Dificultad',
      GRID_SIZE: 'Tamaño del Tablero',
      SUSPECT_COUNT: 'Número de Sospechosos',
      AVATAR_STYLE: 'Estilo de Avatares',
      GENERATE_BUTTON: 'Generar Nuevo Caso IA',
      GENERATING: 'Generando Tablero y Narrativa...'
    },
    ERAS: {
      POIROT_TITLE: 'Hercule Poirot (Art Déco 1920)',
      POIROT_DESC: 'Intelecto belga, mansiones, té envenenado, trenes de lujo.',
      SHERLOCK_TITLE: 'Sherlock Holmes (Noir Victoriano)',
      SHERLOCK_DESC: 'Callejones con niebla en Londres, Baker Street, adoquines.',
      MODERN_TITLE: 'True Crime Moderno (Cyber Tech)',
      MODERN_DESC: 'Penthouses de alta tecnología, granjas de servidores, forense digital.',
      RETRO90S_TITLE: 'Retro Sleuth 90s (Suburbios)',
      RETRO90S_DESC: 'Recreativos nostálgicos, videoclub VHS, internet dial-up.',
      CUSTOM_TITLE: 'Prompt Personalizado IA',
      CUSTOM_DESC: '¡Describe cualquier época o escenario!'
    }
  },
  MY_GAMES: {
    PAGE: {
      TITLE: 'Archivo de Casos',
      SYNC_ACTIVE: 'Sincronización Cloud Firebase activa',
      LOCAL_MODE: 'Modo Local • Inicia sesión para sincronizar datos',
      LOG_IN_NOW: 'Iniciar Sesión',
      ALL_CASES: 'Todos los Casos',
      COMPLETED: 'Completados',
      IN_PROGRESS: 'En Proceso',
      EMPTY_STATE: 'No se encontraron casos guardados.',
      NEW_CASE: 'Generar Nuevo Caso'
    }
  },
  HOW_TO_PLAY: {
    MODAL: {
      TITLE: 'Cómo Jugar Murdoku',
      GOAL_TITLE: 'Objetivo',
      GOAL_DESC: 'El asesino estaba a solas con la víctima (en la misma habitación). Usa las pistas para deducir quién estaba dónde.',
      RULES_TITLE: 'Reglas',
      RULE1: 'Una persona por fila y por columna.',
      RULE2: 'Los sospechosos solo pueden colocarse en casillas libres.',
      CONTROLS_TITLE: 'Controles',
      CLICK_SUSPECT: 'Selecciona sospechoso para colocar',
      CLICK_CELL: 'Haz clic en una casilla para alternar nota',
      PRESS_HOLD_CELL: 'Manten presionado para colocar sospechoso',
      KEYWORDS_TITLE: 'Palabras Clave',
      BESIDE: 'junto a',
      BESIDE_DESC: 'A la izquierda, derecha, arriba o abajo en la misma habitación.',
      ALONE: 'solo',
      ALONE_DESC: 'Nadie más estaba en la habitación.',
      ALONE_WITH: 'a solas con',
      ALONE_WITH_DESC: 'Solo estas personas estaban en la habitación.',
      EMPTY_AREA: 'área vacía',
      EMPTY_AREA_DESC: 'Un área donde no había nadie.',
      CORNER: 'esquina',
      CORNER_DESC: 'Donde se unen dos paredes.',
      DIAGONAL: 'diagonal',
      DIAGONAL_DESC: 'En la misma diagonal.',
      ROW: 'fila',
      ROW_DESC: 'Línea horizontal.',
      COLUMN: 'columna',
      COLUMN_DESC: 'Línea vertical.',
      WEST_OF: 'al oeste de',
      WEST_OF_DESC: 'A la izquierda de la casilla.',
      EAST_OF: 'al este de',
      EAST_OF_DESC: 'A la derecha de la casilla.'
    }
  },
  LEADERBOARD: {
    MODAL: {
      TITLE: 'Clasificación Global de Detectives',
      SUBTITLE: 'Rankings Sincronizados con Firebase',
      RANK: 'Rango',
      DETECTIVE: 'Detective',
      SCORE: 'Puntuación',
      CASES_SOLVED: 'Casos Resueltos',
      STREAK: 'Racha',
      NO_DATA: 'Aún no hay registros.'
    }
  },
  PRINT_PDF: {
    MODAL: {
      TITLE: 'Imprimir Expediente del Caso',
      INSTRUCTIONS: 'Genera un PDF imprimible con pistas y mapa.',
      DOWNLOAD_BUTTON: 'Imprimir / Guardar en PDF',
      CLOSE: 'Cerrar'
    }
  },
  SOCIAL_SHARE: {
    MODAL: {
      TITLE: 'Compartir Caso',
      COPIED: '¡Enlace del caso copiado al portapapeles!',
      SHARE_STATS: 'Estadísticas del Caso'
    }
  },
  SUMMARY: {
    PAGE: {
      TITLE: 'Resumen del Caso',
      SOLVE_TIME: 'Tiempo',
      ACCURACY: 'Precisión',
      CLUES_USED: 'Pistas Consultadas',
      BACK_TO_GAME: 'Volver al Tablero'
    }
  },
  FURNITURE: {
    bed: 'cama',
    wardrobe: 'armario',
    table: 'mesa',
    chair: 'silla',
    sofa: 'sofá',
    plant: 'planta en maceta',
    shrub: 'arbusto',
    fireplace: 'chimenea'
  }
};
