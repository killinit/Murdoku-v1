const fs = require('fs');

let content = fs.readFileSync('src/data/translations.ts', 'utf8');

const newFurniture = `const FURNITURE_MAP: Record<string, Record<Language, string>> = {
  'Single Bed': { pl: 'Łóżko jednoosobowe', en: 'Single Bed', es: 'Cama individual', fr: 'Lit simple', de: 'Einzelbett', it: 'Letto singolo', ja: 'シングルベッド' },
  'Double Bed': { pl: 'Łóżko dwuosobowe', en: 'Double Bed', es: 'Cama doble', fr: 'Lit double', de: 'Doppelbett', it: 'Letto matrimoniale', ja: 'ダブルベッド' },
  'Armchair': { pl: 'Fotel', en: 'Armchair', es: 'Sillón', fr: 'Fauteuil', de: 'Sessel', it: 'Poltrona', ja: 'アームチェア' },
  'Wardrobe': { pl: 'Szafa na ubrania', en: 'Wardrobe', es: 'Armario', fr: 'Armoire', de: 'Kleiderschrank', it: 'Armadio', ja: 'ワードローブ' },
  'Dresser': { pl: 'Komoda', en: 'Dresser', es: 'Cómoda', fr: 'Commode', de: 'Kommode', it: 'Cassettiera', ja: 'ドレッサー' },
  'Nightstand': { pl: 'Szafka nocna', en: 'Nightstand', es: 'Mesita de noche', fr: 'Table de nuit', de: 'Nachttisch', it: 'Comodino', ja: 'ナイトスタンド' },
  'Vanity': { pl: 'Toaletka', en: 'Vanity', es: 'Tocador', fr: 'Coiffeuse', de: 'Schminktisch', it: 'Toeletta', ja: '化粧台' },
  'Floor Lamp': { pl: 'Lampa stojąca', en: 'Floor Lamp', es: 'Lámpara de pie', fr: 'Lampadaire', de: 'Stehlampe', it: 'Lampada da terra', ja: 'フロアランプ' },
  'Couch': { pl: 'Kanapa / Sofa', en: 'Couch', es: 'Sofá', fr: 'Canapé', de: 'Sofa', it: 'Divano', ja: 'ソファ' },
  'Pouf': { pl: 'Pufa', en: 'Pouf', es: 'Puf', fr: 'Pouf', de: 'Sitzsack', it: 'Pouf', ja: 'プーフ' },
  'TV Stand': { pl: 'Szafka RTV', en: 'TV Stand', es: 'Mueble de TV', fr: 'Meuble TV', de: 'TV-Ständer', it: 'Mobile TV', ja: 'テレビ台' },
  'TV': { pl: 'Telewizor', en: 'TV', es: 'Televisión', fr: 'Télévision', de: 'Fernseher', it: 'TV', ja: 'テレビ' },
  'Coffee Table': { pl: 'Stolik kawowy', en: 'Coffee Table', es: 'Mesa de centro', fr: 'Table basse', de: 'Couchtisch', it: 'Tavolino', ja: 'コーヒーテーブル' },
  'Bookshelf': { pl: 'Regał na książki', en: 'Bookshelf', es: 'Estantería', fr: 'Bibliothèque', de: 'Bücherregal', it: 'Libreria', ja: '本棚' },
  'Rug': { pl: 'Dywan', en: 'Rug', es: 'Alfombra', fr: 'Tapis', de: 'Teppich', it: 'Tappeto', ja: 'ラグ' },
  'Potted Plant': { pl: 'Roślina doniczkowa', en: 'Potted Plant', es: 'Planta en maceta', fr: 'Plante en pot', de: 'Topfpflanze', it: 'Pianta in vaso', ja: '鉢植え' },
  'Bar Stool': { pl: 'Stołek barowy', en: 'Bar Stool', es: 'Taburete', fr: 'Tabouret', de: 'Barhocker', it: 'Sgabello da bar', ja: 'バースツール' },
  'Fridge': { pl: 'Lodówka', en: 'Fridge', es: 'Nevera', fr: 'Réfrigérateur', de: 'Kühlschrank', it: 'Frigorifero', ja: '冷蔵庫' },
  'Stove': { pl: 'Kuchenka / Piekarnik', en: 'Stove', es: 'Cocina', fr: 'Cuisinière', de: 'Herd', it: 'Fornello', ja: 'コンロ' },
  'Sink': { pl: 'Zlew', en: 'Sink', es: 'Fregadero', fr: 'Évier', de: 'Spüle', it: 'Lavandino', ja: 'シンク' },
  'Kitchen Cabinets': { pl: 'Szafki kuchenne', en: 'Kitchen Cabinets', es: 'Armarios de cocina', fr: 'Armoires de cuisine', de: 'Küchenschränke', it: 'Mobili da cucina', ja: 'キッチンキャビネット' },
  'Countertop': { pl: 'Blat roboczy', en: 'Countertop', es: 'Encimera', fr: 'Comptoir', de: 'Arbeitsplatte', it: 'Piano di lavoro', ja: 'カウンタートップ' },
  'Dishwasher': { pl: 'Zmywarka', en: 'Dishwasher', es: 'Lavavajillas', fr: 'Lave-vaisselle', de: 'Geschirrspüler', it: 'Lavastoviglie', ja: '食器洗い機' },
  'Dining Chair': { pl: 'Krzesło jadalniane', en: 'Dining Chair', es: 'Silla de comedor', fr: 'Chaise de salle à manger', de: 'Esszimmerstuhl', it: 'Sedia da pranzo', ja: 'ダイニングチェア' },
  'Large Dining Table': { pl: 'Duży stół jadalniany', en: 'Large Dining Table', es: 'Mesa de comedor grande', fr: 'Grande table à manger', de: 'Großer Esstisch', it: 'Grande tavolo da pranzo', ja: '大きなダイニングテーブル' },
  'Sideboard': { pl: 'Kredens', en: 'Sideboard', es: 'Aparador', fr: 'Buffet', de: 'Anrichte', it: 'Credenza', ja: 'サイドボード' },
  'Display Cabinet': { pl: 'Witryna', en: 'Display Cabinet', es: 'Vitrina', fr: 'Vitrine', de: 'Vitrine', it: 'Vetrina', ja: '飾り棚' },
  'Toilet': { pl: 'Toaleta (WC)', en: 'Toilet', es: 'Inodoro', fr: 'Toilettes', de: 'Toilette', it: 'Gabinetto', ja: 'トイレ' },
  'Bathtub': { pl: 'Wanna', en: 'Bathtub', es: 'Bañera', fr: 'Baignoire', de: 'Badewanne', it: 'Vasca da bagno', ja: 'バスタブ' },
  'Shower Cabin': { pl: 'Kabina prysznicowa', en: 'Shower Cabin', es: 'Cabina de ducha', fr: 'Cabine de douche', de: 'Duschkabine', it: 'Box doccia', ja: 'シャワーキャビン' },
  'Washing Machine': { pl: 'Pralka', en: 'Washing Machine', es: 'Lavadora', fr: 'Machine à laver', de: 'Waschmaschine', it: 'Lavatrice', ja: '洗濯機' },
  'Laundry Basket': { pl: 'Kosz na pranie', en: 'Laundry Basket', es: 'Cesta de lavandería', fr: 'Panier à linge', de: 'Wäschekorb', it: 'Cesto della biancheria', ja: '洗濯かご' },
  'Bathroom Cabinet': { pl: 'Szafka łazienkowa', en: 'Bathroom Cabinet', es: 'Armario de baño', fr: 'Armoire de salle de bain', de: 'Badezimmerschrank', it: 'Mobiletto da bagno', ja: 'バスルームキャビネット' },
  'Wall Mirror': { pl: 'Lustro ścienne', en: 'Wall Mirror', es: 'Espejo de pared', fr: 'Miroir mural', de: 'Wandspiegel', it: 'Specchio da parete', ja: '壁掛けミラー' },
  'Shoe Bench': { pl: 'Ławka do zmiany butów', en: 'Shoe Bench', es: 'Banco para zapatos', fr: 'Banc à chaussures', de: 'Schuhbank', it: 'Panca per scarpe', ja: '靴のベンチ' },
  'Shoe Cabinet': { pl: 'Szafka na buty', en: 'Shoe Cabinet', es: 'Zapatero', fr: 'Meuble à chaussures', de: 'Schuhschrank', it: 'Scarpiera', ja: '下駄箱' },
  'Coat Hanger': { pl: 'Wieszak na ubrania', en: 'Coat Hanger', es: 'Perchero', fr: 'Porte-manteau', de: 'Kleiderbügel', it: 'Appendiabiti', ja: 'コートハンガー' },
  'Umbrella Stand': { pl: 'Stojak na parasole', en: 'Umbrella Stand', es: 'Paragüero', fr: 'Porte-parapluies', de: 'Schirmständer', it: 'Portaombrelli', ja: '傘立て' },
  'Doormat': { pl: 'Wycieraczka', en: 'Doormat', es: 'Felpudo', fr: 'Paillasson', de: 'Fußmatte', it: 'Zerbino', ja: 'ドアマット' },
  'Office Chair': { pl: 'Krzesło biurowe', en: 'Office Chair', es: 'Silla de oficina', fr: 'Chaise de bureau', de: 'Bürostuhl', it: 'Sedia da ufficio', ja: 'オフィスチェア' },
  'Reading Armchair': { pl: 'Fotel do czytania', en: 'Reading Armchair', es: 'Sillón de lectura', fr: 'Fauteuil de lecture', de: 'Lesesessel', it: 'Poltrona da lettura', ja: '読書用アームチェア' },
  'Desk': { pl: 'Biurko', en: 'Desk', es: 'Escritorio', fr: 'Bureau', de: 'Schreibtisch', it: 'Scrivania', ja: '机' },
  'Binder Bookshelf': { pl: 'Regał na segregatory', en: 'Binder Bookshelf', es: 'Estantería para archivadores', fr: 'Étagère à classeurs', de: 'Aktenregal', it: 'Scaffale per raccoglitori', ja: 'バインダー本棚' },
  'Desk Lamp': { pl: 'Lampa biurkowa', en: 'Desk Lamp', es: 'Lámpara de escritorio', fr: 'Lampe de bureau', de: 'Schreibtischlampe', it: 'Lampada da scrivania', ja: 'デスクランプ' },
  'Corkboard': { pl: 'Tablica korkowa', en: 'Corkboard', es: 'Pizarra de corcho', fr: 'Tableau en liège', de: 'Pinnwand', it: 'Bacheca di sughero', ja: 'コルクボード' }
};`;

content = content.replace(/const FURNITURE_MAP: Record<string, Record<Language, string>> = \{[\s\S]*?\};\n/m, newFurniture + '\n');
fs.writeFileSync('src/data/translations.ts', content);
console.log('done translations');
