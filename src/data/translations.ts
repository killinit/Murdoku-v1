import { TRANSLATIONS } from '../i18n';
import { Clue, Language, Narrative } from '../types';

export { TRANSLATIONS, getNestedTranslation } from '../i18n';

// Dictionary for Furniture translations
const FURNITURE_MAP: Record<string, Record<Language, string>> = {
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
};

// Dictionary for Room translations
const ROOM_MAP: Record<string, Record<Language, string>> = {
  'Kitchen': { pl: 'Kuchnia', en: 'Kitchen', es: 'Cocina', fr: 'Cuisine', de: 'Küche', it: 'Cucina', ja: 'キッチン' },
  'Living Room': { pl: 'Salon', en: 'Living Room', es: 'Sala de Estar', fr: 'Salon', de: 'Wohnzimmer', it: 'Soggiorno', ja: 'リビングルーム' },
  'Dining Room': { pl: 'Jadalnia', en: 'Dining Room', es: 'Comedor', fr: 'Salle à manger', de: 'Esszimmer', it: 'Sala da pranzo', ja: 'ダイニングルーム' },
  'Bedroom': { pl: 'Sypialnia', en: 'Bedroom', es: 'Dormitorio', fr: 'Chambre', de: 'Schlafzimmer', it: 'Camera da letto', ja: 'ベッドルーム' },
  'Library': { pl: 'Biblioteka', en: 'Library', es: 'Biblioteca', fr: 'Bibliothèque', de: 'Bibliothek', it: 'Biblioteca', ja: '図書館' },
  'Bathroom': { pl: 'Łazienka', en: 'Bathroom', es: 'Baño', fr: 'Salle de bain', de: 'Badezimmer', it: 'Bagno', ja: 'バスルーム' },
  'Hallway': { pl: 'Korytarz', en: 'Hallway', es: 'Pasillo', fr: 'Couloir', de: 'Flur', it: 'Corridoio', ja: '廊下' },
  'Garden': { pl: 'Ogród', en: 'Garden', es: 'Jardín', fr: 'Jardin', de: 'Garten', it: 'Giardino', ja: '庭園' },

  'Grand Library': { pl: 'Wielka Biblioteka', en: 'Grand Library', es: 'Gran Biblioteca', fr: 'Grande Bibliothèque', de: 'Große Bibliothek', it: 'Grande Biblioteca', ja: '中央図書館' },
  'Drawing Room': { pl: 'Salon', en: 'Drawing Room', es: 'Salón', fr: 'Salon de réception', de: 'Salonzimmer', it: 'Salotto', ja: '応接間' },
  'Conservatory': { pl: 'Oranżeria', en: 'Conservatory', es: 'Invernadero', fr: 'L\'Orangerie', de: 'Wintergarten', it: 'Serra', ja: '温室' },
  'Dining Salon': { pl: 'Jadalnia', en: 'Dining Salon', es: 'Comedor', fr: 'Salle à manger', de: 'Speisesaal', it: 'Sala da pranzo', ja: '食堂' },
  'Bedroom Suite': { pl: 'Sypialnia', en: 'Bedroom Suite', es: 'Dormitorio Principal', fr: 'Suite Parentale', de: 'Schlafzimmer', it: 'Suite Da Letto', ja: '寝室' },
  'Billiard Room': { pl: 'Pokój Bilardowy', en: 'Billiard Room', es: 'Sala de Billar', fr: 'Salle de Billard', de: 'Billardzimmer', it: 'Sala da Biliardo', ja: 'ビリヤード室' },
  'Wine Cellar': { pl: 'Piwnica Win', en: 'Wine Cellar', es: 'Bodega', fr: 'Cave à vin', de: 'Weinkeller', it: 'Cantina', ja: 'ワインセラー' },
  'Front Lawn & Porch': { pl: 'Trawnik i Weranda', en: 'Front Lawn & Porch', es: 'Jardín Frontal y Porche', fr: 'Jardin & Porche', de: 'Vorgarten', it: 'Prato Frontale', ja: '前庭' },
  'Baker St Study': { pl: 'Gabinet Baker St', en: 'Baker St Study', es: 'Estudio de Baker St', fr: 'Bureau de Baker St', de: 'Baker St Arbeitszimmer', it: 'Studio di Baker St', ja: 'ベーカー街の書斎' },
  'Opium Den': { pl: 'Jaskinia Opium', en: 'Opium Den', es: 'Fumadero de Opio', fr: 'Fumerie d\'opium', de: 'Opiumhöhle', it: 'Fumeria d\'oppio', ja: 'アヘン窟' },
  'Foggy Alleyway': { pl: 'Mglista Uliczka', en: 'Foggy Alleyway', es: 'Callejón Con Niebla', fr: 'Ruelle Brumeuse', de: 'Nebelige Gasse', it: 'Vicolo Nebbioso', ja: '霧の路地' },
  'Parliament Cellar': { pl: 'Piwnica Parlamentu', en: 'Parliament Cellar', es: 'Sótano del Parlamento', fr: 'Sous-sol du Parlement', de: 'Parlamentskeller', it: 'Sotterraneo del Parlamento', ja: '議事堂地下' },
  'Dockside Warehouse': { pl: 'Magazyn Portowy', en: 'Dockside Warehouse', es: 'Almacén del Puerto', fr: 'Entrepôt du Port', de: 'Hafenlagerhaus', it: 'Magazzino del Porto', ja: '港の倉庫' },
  'Scotland Yard Lab': { pl: 'Laboratorium Scotland Yard', en: 'Scotland Yard Lab', es: 'Laboratorio de Scotland Yard', fr: 'Labo de Scotland Yard', de: 'Scotland Yard Labor', it: 'Lab Scotland Yard', ja: 'スコットランドヤード実験室' },
  'Front Garden': { pl: 'Ogród', en: 'Front Garden', es: 'Jardín Principal', fr: 'Jardin Avant', de: 'Vorgarten', it: 'Giardino Anteriore', ja: '前庭' },
  'Penthouse Lounge': { pl: 'Lounge Penthouse', en: 'Penthouse Lounge', es: 'Lounge Penthouse', fr: 'Lounge Penthouse', de: 'Penthouse Lounge', it: 'Lounge Penthouse', ja: 'ペントハウスラウンジ' },
  'Server Farm': { pl: 'Serwerownia', en: 'Server Farm', es: 'Granja de Servidores', fr: 'Ferme de Serveurs', de: 'Serverraum', it: 'Server Farm', ja: 'サーバーファーム' },
  'Executive Suite': { pl: 'Apartament Prezesa', en: 'Executive Suite', es: 'Suite Ejecutiva', fr: 'Suite Exécutive', de: 'Executive Suite', it: 'Suite Esecutiva', ja: '役員室' },
  'Rooftop Garden': { pl: 'Ogród na Dachu', en: 'Rooftop Garden', es: 'Jardín en la Azotea', fr: 'Jardin Suspendu', de: 'Dachgarten', it: 'Giardino sul Tetto', ja: '屋上庭園' },
  'Crypto Vault': { pl: 'Skarbiec Krypto', en: 'Crypto Vault', es: 'Bóveda Cripto', fr: 'Coffre-fort Crypto', de: 'Krypto-Tresor', it: 'Caveau Cripto', ja: '暗号暗号金庫' },
  'Helipad Lounge': { pl: 'Lounge Lądowiska', en: 'Helipad Lounge', es: 'Lounge del Helipuerto', fr: 'Lounge Héliport', de: 'Heliport Lounge', it: 'Lounge Eliporto', ja: 'ヘリポートラウンジ' },
  'Neon Arcade': { pl: 'Salon Gier Neon', en: 'Neon Arcade', es: 'Salón Neón', fr: 'Arcade Néon', de: 'Neon Spielhalle', it: 'Sala Giochi Neon', ja: 'ネオンゲームセンター' },
  'VHS Video Store': { pl: 'Wypożyczalnia VHS', en: 'VHS Video Store', es: 'Tienda de Cintas VHS', fr: 'Club Vidéo VHS', de: 'VHS Videothek', it: 'Videoteca VHS', ja: 'VHSビデオ店' },
  'Suburban Bedroom': { pl: 'Sypialnia Podmiejska', en: 'Suburban Bedroom', es: 'Dormitorio Suburbano', fr: 'Chambre de Banlieue', de: 'Vorstadt-Schlafzimmer', it: 'Camera Suburbana', ja: '郊外の寝室' },
  'Bowling Alley': { pl: 'Kręgielnia', en: 'Bowling Alley', es: 'Bolera', fr: 'Piste de Bowling', de: 'Bowlingbahn', it: 'Pista da Bowling', ja: 'ボウリング場' },
  'Garage Workshop': { pl: 'Warsztat Garażowy', en: 'Garage Workshop', es: 'Taller de Garaje', fr: 'Atelier Garage', de: 'Garagenwerkstatt', it: 'Officina Garage', ja: 'ガレージ作業場' },
  'Sector Alpha': { pl: 'Sektor Alpha', en: 'Sector Alpha', es: 'Sector Alfa', fr: 'Secteur Alpha', de: 'Sektor Alpha', it: 'Settore Alfa', ja: 'セクターアルファ' },
  'Sector Beta': { pl: 'Sektor Beta', en: 'Sector Beta', es: 'Sector Beta', fr: 'Secteur Bêta', de: 'Sektor Beta', it: 'Settore Beta', ja: 'セクターベータ' },
  'Sector Gamma': { pl: 'Sektor Gamma', en: 'Sector Gamma', es: 'Sector Gamma', fr: 'Secteur Gamma', de: 'Sektor Gamma', it: 'Settore Gamma', ja: 'セクターガンマ' },
  'Sector Delta': { pl: 'Sektor Delta', en: 'Sector Delta', es: 'Sector Delta', fr: 'Secteur Delta', de: 'Sektor Delta', it: 'Settore Delta', ja: 'セクターデルタ' },
  'Sector Epsilon': { pl: 'Sektor Epsilon', en: 'Sector Epsilon', es: 'Sector Épsilón', fr: 'Secteur Epsilon', de: 'Sektor Epsilon', it: 'Settore Epsilon', ja: 'セクターエプシロン' }
};

export function translateFurniture(name: string, lang: Language): string {
  if (FURNITURE_MAP[name] && FURNITURE_MAP[name][lang]) {
    return FURNITURE_MAP[name][lang];
  }
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const key = `furniture${name.charAt(0).toUpperCase()}${name.slice(1)}`;
  if (dict && dict[key]) return dict[key];
  if (dict && dict.FURNITURE && dict.FURNITURE[name]) return dict.FURNITURE[name];
  return name;
}

export function translateRoom(name: string, lang: Language): string {
  if (ROOM_MAP[name] && ROOM_MAP[name][lang]) {
    return ROOM_MAP[name][lang];
  }
  return name;
}

