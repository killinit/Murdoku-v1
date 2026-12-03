export const en = {
  COMMON: {
    HEADER: {
      APP_TITLE: 'Murdoku AI',
      APP_SUBTITLE: 'Procedural Mystery Sudoku',
      MY_GAMES: 'My Games',
      GENERATOR: 'Generator',
      THE_GAME: 'The Game',
      SUMMARY: 'Summary',
      HOW_TO_PLAY: 'How to Play',
      LEADERBOARD: 'Leaderboard',
      PRINT_PDF: 'Print PDF',
      SHARE: 'Share',
      LOG_IN: 'Log In',
      LOG_OUT: 'Log Out',
      SOUND: 'Sound',
      STREAK: 'Streak'
    },
    NAV: {
      MY_GAMES: 'My Games',
      GENERATOR: 'Generator',
      THE_GAME: 'The Game',
      SUMMARY: 'Summary'
    },
    LOGIN: {
      DETECTIVE_ACCESS: 'Detective Access',
      LOGIN_REQUIRED_MSG: 'Login required to access and play Murdoku',
      LOGIN_SYNC_MSG: 'Log in to sync progress with Firebase Database',
      EMAIL_ADDRESS: 'Email Address',
      PASSWORD: 'Password',
      LOG_IN_NOW: 'Log In Now',
      LOG_IN_SUBMIT: 'Log In to Account',
      PROVISIONED_NOTICE: 'Accounts are provisioned by Administrator in Firebase Auth.',
      ERR_REQUIRED: 'Please enter both email and password.',
      ERR_CREDENTIALS: 'Invalid email or password. Please contact Administrator.',
      ERR_FORMAT: 'Invalid email format.',
      ERR_TOO_MANY: 'Too many failed login attempts. Please try again later.'
    }
  },
  GAME: {
    BOARD: {
      PLANS: 'Plans',
      CELLS: 'cells',
      LARGE_GRID_MODE: 'Large Grid Mode',
      ZOOM_IN: 'Zoom In',
      ZOOM_OUT: 'Zoom Out',
      RESET_ZOOM: 'Reset Zoom',
      LOCK_TOGGLE: 'Lock Board View'
    },
    SUSPECTS: {
      HEADER: 'Suspects & Clues',
      SELECT_SUSPECT: 'Select Suspect to activate place mode',
      CLICK_SUSPECT: 'Click suspect to view clues & place on board',
      VICTIM: 'The Victim',
      MURDERER: 'The Murderer',
      SUSPECT: 'Suspect',
      OBSCURED_CLUE: '🌫️ [Noir Mist: Clue Obscured]'
    },
    TOOLBAR: {
      NOTE_MODE: 'Note Mode',
      PLACE_MODE: 'Place Mode',
      IMPOSSIBLE_X: 'Impossible (X)',
      ERASER: 'Eraser',
      CLEAR_ALL: 'Clear All Cells',
      CONFIRM_CLEAR: 'Are you sure you want to clear all placed suspects and notes?',
      UNDO: 'Undo',
      HINT: 'Hint',
      SUBMIT: 'Submit Case Solution'
    },
    NARRATIVE: {
      CRIME_SCENE_REPORT: 'Crime Scene Report',
      VICTIM_FOUND: 'Victim found in {room}',
      SUSPECTS_IN_BUILDING: 'Suspects in building: {count}',
      INTERROGATE: 'Interrogate Suspect',
      INTERROGATE_PLACEHOLDER: 'Ask suspect about their alibi or motives...',
      ASK_AI: 'Ask Suspect',
      FORMULATING_ALIBI: 'is formulating an alibi...'
    },
    VICTORIOUS: {
      SOLVED_TITLE: 'Case Solved! Murderer Apprehended!',
      SOLVED_DESC: 'Your sharp detective logic unmasked the killer!',
      SOLVE_TIME: 'Solve Time',
      DETECTIVE_SCORE: 'Detective Score',
      CURRENT_STREAK: 'Current Streak',
      DETECTIVE_RANK: 'Detective Rank',
      NEXT_CASE: 'Next Case Wave',
      PRINT_CASE_SHEET: 'Print Detective Case File'
    }
  },
  GENERATOR: {
    PAGE: {
      TITLE: 'Select Mystery Era',
      CUSTOM_PROMPT_TITLE: 'Custom AI Prompt',
      CUSTOM_PROMPT_DESC: 'Describe any setting, time period, or crime scenario for AI generation!',
      CUSTOM_PROMPT_PLACEHOLDER: 'e.g., Murder on Mars Colony Alpha in the year 2188...',
      DIFFICULTY: 'Difficulty',
      GRID_SIZE: 'Grid Size',
      SUSPECT_COUNT: 'Number of Suspects',
      AVATAR_STYLE: 'Avatar Style & Generation',
      GENERATE_BUTTON: 'Solve Case / Launch AI Case',
      GENERATING: 'Generating Mystery Board & Narrative...'
    },
    AVATARS: {
      PRESET12: 'Classic Noir Avatars',
      CYBER: 'Cyberpunk & Futuristic',
      CUSTOM: 'Custom AI Generated'
    },
    ERAS: {
      POIROT_TITLE: 'Hercule Poirot (1920s Art Deco)',
      POIROT_DESC: 'Belgian intellect, grand manor houses, poisoned tea, luxury train cars.',
      SHERLOCK_TITLE: 'Sherlock Holmes (Victorian Noir)',
      SHERLOCK_DESC: 'Foggy London alleyways, Baker Street study, opium dens, cobblestones.',
      MODERN_TITLE: 'Modern True Crime (Cyber Tech)',
      MODERN_DESC: 'High-tech penthouses, server farms, crypto heist, modern forensics.',
      RETRO90S_TITLE: '90s Retro Sleuth (Suburban Vibe)',
      RETRO90S_DESC: 'Nostalgic arcade, VHS rental store, dial-up internet, grunge mystery.',
      CUSTOM_TITLE: 'Custom AI Prompt',
      CUSTOM_DESC: 'Describe any setting, time period, or crime scenario for AI generation!'
    }
  },
  MY_GAMES: {
    PAGE: {
      TITLE: 'Case Archive & Detective Dossier',
      SUBTITLE: 'Select any past case to replay or view full investigation summary.',
      SYNC_ACTIVE: 'Firebase Cloud Sync Active',
      LOCAL_MODE: 'Local Mode • Log in to sync your detective stats and cases to Firebase Database',
      LOG_IN_NOW: 'Log In Now',
      ALL_CASES: 'All Cases',
      COMPLETED: 'Completed',
      IN_PROGRESS: 'In Progress',
      EMPTY_STATE: 'No saved case files found matching filters.',
      NEW_CASE: 'Generate New Case',
      GENERATE_FIRST: 'Generate First AI Case',
      CASE_FILES_HISTORY: 'Case Files & Game History',
      SELECT_PAST_CASE: 'Select any past case to replay or view full investigation summary.',
      SEARCH_CASES: 'Search cases...',
      FILTER_ALL: 'All',
      FILTER_SOLVED: 'Solved',
      FILTER_UNSOLVED: 'Unsolved',
      ACTIVE_CASE_IN_PROGRESS: 'Active Case in Progress',
      RESUME_CASE_BOARD: 'Resume Case Board',
      GRID_SUSPECTS_BANNER: '{size}x{size} Grid • {suspects} Suspects'
    }
  },
  HOW_TO_PLAY: {
    MODAL: {
      TITLE: 'How to Play Murdoku',
      GOAL_TITLE: 'Goal',
      GOAL_DESC: 'The murderer was alone with the victim (in the same room). Use the clues to figure out who was where.',
      RULES_TITLE: 'Rules',
      RULE1: 'One person per row and per column.',
      RULE2: 'Suspects can only be placed on occupiable cells.',
      CONTROLS_TITLE: 'Controls',
      CLICK_SUSPECT: 'Select Suspect to activate place mode',
      CLICK_CELL: 'Click cell to toggle Note (candidate letter)',
      PRESS_HOLD_CELL: 'Press & Hold or Double Tap cell to PLACE suspect',
      KEYWORDS_TITLE: 'Keyword Legends',
      BESIDE: 'beside',
      BESIDE_DESC: 'To the left, right, up or down, and in the same room.',
      ALONE: 'alone',
      ALONE_DESC: 'No one else was in the room (not even the victim).',
      ALONE_WITH: 'alone with',
      ALONE_WITH_DESC: 'Only these persons were in the room.',
      EMPTY_AREA: 'empty area',
      EMPTY_AREA_DESC: 'An area where nobody was, not even the victim.',
      CORNER: 'corner',
      CORNER_DESC: 'Where two walls of a room meet.',
      DIAGONAL: 'diagonal',
      DIAGONAL_DESC: 'In the same diagonal as a cell.',
      ROW: 'row',
      ROW_DESC: 'A horizontal line of cells.',
      COLUMN: 'column',
      COLUMN_DESC: 'A vertical line of cells.',
      WEST_OF: 'west of',
      WEST_OF_DESC: 'Any cell to the left of target cell.',
      EAST_OF: 'east of',
      EAST_OF_DESC: 'Any cell to the right of target cell.',
      FURNITURE_RULES_TITLE: 'Furniture Rules & Occupancy Classification',
      FURNITURE_GROUP1_TITLE: '🪑 Group 1: Occupiable Furniture (Suspect Allowed)',
      FURNITURE_GROUP1_DESC: 'Chairs, Beds, Sofas, Armchairs, Benches, and Rugs. Suspects CAN sit, lie, or stand on these cells during the crime.',
      FURNITURE_GROUP2_TITLE: 'Group 2: Non-occupiable Furniture (Blocked)',
      FURNITURE_GROUP2_DESC: 'Wardrobes, Dining Tables, Kitchen Counters, Bookshelves, and Fireplaces. Suspects CANNOT step on these cells!'
    }
  },
  LEADERBOARD: {
    MODAL: {
      TITLE: 'Global Detective Leaderboard',
      SUBTITLE: 'Firebase Synchronized Rankings',
      RANK: 'Rank',
      DETECTIVE: 'Detective',
      SCORE: 'Score',
      CASES_SOLVED: 'Cases Solved',
      STREAK: 'Streak',
      NO_DATA: 'No detective records registered yet.'
    }
  },
  PRINT_PDF: {
    MODAL: {
      TITLE: 'Print Detective Case File',
      INSTRUCTIONS: 'Generates a 2-page printable case PDF with clues, map grid, and sealed solution key.',
      DOWNLOAD_BUTTON: 'Print / Save to PDF',
      CLOSE: 'Close'
    }
  },
  SOCIAL_SHARE: {
    MODAL: {
      TITLE: 'Share Detective Case',
      COPIED: 'Copied case link and summary to clipboard!',
      SHARE_STATS: 'Share Stats'
    }
  },
  SUMMARY: {
    PAGE: {
      TITLE: 'Case Summary & Detective Analytics',
      SOLVE_TIME: 'Solve Time',
      ACCURACY: 'Accuracy',
      CLUES_USED: 'Clues Consulted',
      BACK_TO_GAME: 'Return to Game Board'
    }
  },
  FURNITURE: {
    bed: 'bed',
    wardrobe: 'wardrobe',
    table: 'table',
    chair: 'chair',
    sofa: 'sofa',
    plant: 'potted plant',
    shrub: 'shrub',
    fireplace: 'fireplace'
  }
};
