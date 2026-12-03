export const ja = {
  COMMON: {
    HEADER: {
      APP_TITLE: 'マルドク AI',
      APP_SUBTITLE: '推理ロジック数独',
      MY_GAMES: 'マイゲーム',
      GENERATOR: '生成',
      THE_GAME: 'ゲーム',
      SUMMARY: '概要',
      HOW_TO_PLAY: '遊び方',
      LEADERBOARD: 'ランキング',
      PRINT_PDF: '印刷',
      SHARE: '共有',
      LOG_IN: 'ログイン',
      LOG_OUT: 'ログアウト',
      SOUND: '効果音',
      STREAK: '連続達成'
    },
    NAV: {
      MY_GAMES: 'マイゲーム',
      GENERATOR: '生成',
      THE_GAME: 'ゲーム',
      SUMMARY: '概要'
    },
    LOGIN: {
      DETECTIVE_ACCESS: '探偵アクセス',
      LOGIN_REQUIRED_MSG: 'Murdokuをプレイするにはログインが必要です',
      LOGIN_SYNC_MSG: 'Firebaseで進行状況を同期するためにログイン',
      EMAIL_ADDRESS: 'メールアドレス',
      PASSWORD: 'パスワード',
      LOG_IN_NOW: '今すぐログイン',
      LOG_IN_SUBMIT: 'ログイン',
      PROVISIONED_NOTICE: 'アカウントはFirebase Authの管理者によって発行されます。',
      ERR_REQUIRED: 'メールアドレスとパスワードを入力してください。',
      ERR_CREDENTIALS: '認証情報が無効です。',
      ERR_FORMAT: 'メールアドレスの形式が正しくありません。',
      ERR_TOO_MANY: '試行回数が多すぎます。後で再試行してください。'
    }
  },
  GAME: {
    BOARD: {
      PLANS: '間取り図',
      CELLS: 'マス',
      LARGE_GRID_MODE: '大グリッドモード',
      ZOOM_IN: '拡大',
      ZOOM_OUT: '縮小',
      RESET_ZOOM: 'リセット',
      LOCK_TOGGLE: '画面ロック'
    },
    SUSPECTS: {
      HEADER: '容疑者と手がかり',
      SELECT_SUSPECT: '容疑者を選択して配置',
      CLICK_SUSPECT: '容疑者をクリックして手がかりを確認',
      VICTIM: '被害者',
      MURDERER: '犯人',
      SUSPECT: '容疑者',
      OBSCURED_CLUE: '🌫️ [ノワールの霧: 手がかり隠蔽]'
    },
    TOOLBAR: {
      NOTE_MODE: 'メモモード',
      PLACE_MODE: '配置モード',
      IMPOSSIBLE_X: '不可能なマス (X)',
      ERASER: '消しゴム',
      CLEAR_ALL: 'すべて消去',
      CONFIRM_CLEAR: '配置した容疑者とメモをすべて消去しますか？',
      UNDO: '元に戻す',
      HINT: 'ヒント',
      SUBMIT: '解答を送信'
    },
    NARRATIVE: {
      CRIME_SCENE_REPORT: '事件現場報告書',
      VICTIM_FOUND: '被害者の発見場所: {room}',
      SUSPECTS_IN_BUILDING: '館内の容疑者数: {count}名',
      INTERROGATE: '容疑者を尋問',
      INTERROGATE_PLACEHOLDER: 'アリバイを尋ねる...',
      ASK_AI: '質問する',
      FORMULATING_ALIBI: 'アリバイを構成中...'
    },
    VICTORIOUS: {
      SOLVED_TITLE: '事件解決！真犯人逮捕！',
      SOLVED_DESC: 'あなたの鋭い推理力が犯人を暴きました！',
      SOLVE_TIME: '解決時間',
      DETECTIVE_SCORE: 'スコア',
      CURRENT_STREAK: '現在の連続記録',
      DETECTIVE_RANK: '探偵ランク',
      NEXT_CASE: '次の事件',
      PRINT_CASE_SHEET: '事件記録を印刷'
    }
  },
  GENERATOR: {
    PAGE: {
      TITLE: 'ミステリーの時代を選択',
      CUSTOM_PROMPT_TITLE: 'カスタムAIプロンプト',
      CUSTOM_PROMPT_DESC: '任意の舞台設定や時代を描写してください！',
      CUSTOM_PROMPT_PLACEHOLDER: '例: 2188年 火星植民地アルファでの殺人事件...',
      DIFFICULTY: '難易度',
      GRID_SIZE: 'グリッドサイズ',
      SUSPECT_COUNT: '容疑者の人数',
      AVATAR_STYLE: 'アバターのスタイル',
      GENERATE_BUTTON: '新ケースを生成',
      GENERATING: 'ボードと物語を生成中...'
    },
    ERAS: {
      POIROT_TITLE: 'エルキュール・ポアロ（1920年代アールデコ）',
      POIROT_DESC: 'ベルギーの知性、大邸宅、毒入り紅茶、豪華列車。',
      SHERLOCK_TITLE: 'シャーロック・ホームズ（ヴィクトリア朝ノワール）',
      SHERLOCK_DESC: '霧のロンドン、ベイカー街の書斎、石畳の道。',
      MODERN_TITLE: '現代のトゥルークライム（サイバーテック）',
      MODERN_DESC: 'ハイテクペントハウス、サーバーファーム、デジタル鑑識。',
      RETRO90S_TITLE: '90年代レトロ探偵',
      RETRO90S_DESC: '懐かしのゲームセンター、VHSレンタル店、ダイアルアップ。',
      CUSTOM_TITLE: 'カスタムAIプロンプト',
      CUSTOM_DESC: '任意のシナリオを描写してください！'
    }
  },
  MY_GAMES: {
    PAGE: {
      TITLE: '事件アーカイブ',
      SYNC_ACTIVE: 'Firebaseクラウド同期アクティブ',
      LOCAL_MODE: 'ローカルモード • ログインして進行状況を同期',
      LOG_IN_NOW: '今すぐログイン',
      ALL_CASES: 'すべての事件',
      COMPLETED: '解決済み',
      IN_PROGRESS: '進行中',
      EMPTY_STATE: '該当する保存ケースが見つかりません。',
      NEW_CASE: '新ケースを生成'
    }
  },
  HOW_TO_PLAY: {
    MODAL: {
      TITLE: 'マルドクの遊び方',
      GOAL_TITLE: '目標',
      GOAL_DESC: '犯人は被害者と同じ部屋で2人きりでした。手がかりから各人の位置を推理してください。',
      RULES_TITLE: 'ルール',
      RULE1: '各行・各列に1人ずつ配置。',
      RULE2: '配置可能なマスにのみ容疑者を配置できます。',
      CONTROLS_TITLE: '操作方法',
      CLICK_SUSPECT: '容疑者を選択',
      CLICK_CELL: 'マスをクリックしてメモ切り替え',
      PRESS_HOLD_CELL: '長押しで配置',
      KEYWORDS_TITLE: 'キーワード説明',
      BESIDE: '隣',
      BESIDE_DESC: '同じ部屋内で上下左右に隣接。',
      ALONE: '1人だけ',
      ALONE_DESC: '部屋に他の人はいない。',
      ALONE_WITH: '2人きり',
      ALONE_WITH_DESC: '部屋には該当者のみ。',
      EMPTY_AREA: '無人のエリア',
      EMPTY_AREA_DESC: '誰もいないエリア。',
      CORNER: '角',
      CORNER_DESC: '2つの壁が交わる場所。',
      DIAGONAL: '斜め',
      DIAGONAL_DESC: '同じ斜めライン上。',
      ROW: '行',
      ROW_DESC: '横方向のライン。',
      COLUMN: '列',
      COLUMN_DESC: '縦方向のライン。',
      WEST_OF: '西側（左）',
      WEST_OF_DESC: '対象マスの左側。',
      EAST_OF: '東側（右）',
      EAST_OF_DESC: '対象マスの右側。'
    }
  },
  LEADERBOARD: {
    MODAL: {
      TITLE: '世界探偵ランキング',
      SUBTITLE: 'Firebase同期ランキング',
      RANK: '順位',
      DETECTIVE: '探偵',
      SCORE: 'スコア',
      CASES_SOLVED: '解決数',
      STREAK: '連続達成',
      NO_DATA: '記録がありません。'
    }
  },
  PRINT_PDF: {
    MODAL: {
      TITLE: '事件記録を印刷',
      INSTRUCTIONS: '印刷可能なPDFを生成します。',
      DOWNLOAD_BUTTON: 'PDFとして印刷/保存',
      CLOSE: '閉じる'
    }
  },
  SOCIAL_SHARE: {
    MODAL: {
      TITLE: '事件を共有',
      COPIED: 'クリップボードにコピーしました！',
      SHARE_STATS: '事件の統計'
    }
  },
  SUMMARY: {
    PAGE: {
      TITLE: '事件の概要',
      SOLVE_TIME: '所要時間',
      ACCURACY: '正確さ',
      CLUES_USED: '参照した手がかり',
      BACK_TO_GAME: 'ボードに戻る'
    }
  },
  FURNITURE: {
    bed: 'ベッド',
    wardrobe: 'クローゼット',
    table: 'テーブル',
    chair: '椅子',
    sofa: 'ソファ',
    plant: '観葉植物',
    shrub: '低木',
    fireplace: '暖炉'
  }
};
