// Dedicated SVG Avatar Generator with 12 distinct handcrafted basic avatars + procedural generation

export interface AvatarPreset {
  id: string;
  name: string;
  role: string;
  svg: string;
  color: string;
}

// 12 Handcrafted distinct vector SVG avatars
export const BASIC_12_AVATARS: AvatarPreset[] = [
  {
    id: 'detective_fedora',
    name: 'Inspector Poirot',
    role: 'Lead Detective',
    color: '#3b82f6',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#1e293b"/>
      <circle cx="50" cy="45" r="22" fill="#f8fafc"/>
      <!-- Fedora Hat -->
      <path d="M20 35 C20 35, 30 20, 50 20 C70 20, 80 35, 80 35 Z" fill="#0f172a"/>
      <rect x="15" y="32" width="70" height="6" rx="3" fill="#334155"/>
      <rect x="25" y="30" width="50" height="4" fill="#dc2626"/>
      <!-- Mustache & Glasses -->
      <circle cx="40" cy="42" r="3" fill="#0f172a"/>
      <circle cx="60" cy="42" r="3" fill="#0f172a"/>
      <path d="M38 52 Q50 48 62 52 Q50 56 38 52 Z" fill="#0f172a"/>
      <!-- Coat & Tie -->
      <path d="M25 75 Q50 65 75 75 L82 100 L18 100 Z" fill="#334155"/>
      <path d="M47 68 L53 68 L55 88 L50 92 L45 88 Z" fill="#dc2626"/>
    </svg>`
  },
  {
    id: 'aristocrat_monocle',
    name: 'Lord Harrington',
    role: 'Aristocrat',
    color: '#10b981',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#064e3b"/>
      <circle cx="50" cy="46" r="22" fill="#fde68a"/>
      <!-- Slick Hair -->
      <path d="M28 36 C35 24, 65 24, 72 36 C65 28, 35 28, 28 36 Z" fill="#451a03"/>
      <!-- Monocle -->
      <circle cx="60" cy="43" r="7" stroke="#f59e0b" stroke-width="2.5" fill="none"/>
      <path d="M67 43 Q75 55 70 70" stroke="#f59e0b" stroke-width="1.5" fill="none"/>
      <!-- Mustache -->
      <path d="M36 53 Q50 48 64 53 Q50 58 36 53 Z" fill="#451a03"/>
      <!-- Suit & Bowtie -->
      <path d="M22 76 Q50 66 78 76 L85 100 L15 100 Z" fill="#022c22"/>
      <path d="M43 72 L57 72 L50 77 Z M43 72 L50 77 L43 82 Z M57 72 L50 77 L57 82 Z" fill="#f59e0b"/>
    </svg>`
  },
  {
    id: 'lady_pearls',
    name: 'Lady Eleanor',
    role: 'Heiress',
    color: '#a855f7',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#581c87"/>
      <!-- Hair Updo -->
      <circle cx="50" cy="24" r="16" fill="#78350f"/>
      <circle cx="50" cy="46" r="21" fill="#fef08a"/>
      <path d="M29 38 C35 28, 65 28, 71 38 C60 32, 40 32, 29 38 Z" fill="#78350f"/>
      <!-- Eyes & Red Lipstick -->
      <ellipse cx="40" cy="43" rx="2.5" ry="3.5" fill="#451a03"/>
      <ellipse cx="60" cy="43" rx="2.5" ry="3.5" fill="#451a03"/>
      <path d="M44 54 Q50 58 56 54 Q50 56 44 54 Z" fill="#dc2626"/>
      <!-- Pearl Necklace & Dress -->
      <path d="M35 66 Q50 76 65 66" stroke="#f8fafc" stroke-width="4" stroke-dasharray="1 5" stroke-linecap="round"/>
      <path d="M22 78 Q50 68 78 78 L85 100 L15 100 Z" fill="#a855f7"/>
    </svg>`
  },
  {
    id: 'butler_bowtie',
    name: 'Jeeves',
    role: 'Butler',
    color: '#f59e0b',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#451a03"/>
      <circle cx="50" cy="44" r="20" fill="#fdedc8"/>
      <!-- Hair -->
      <path d="M30 32 C40 22, 60 22, 70 32 Z" fill="#334155"/>
      <!-- Eyebrows & Eyes -->
      <path d="M36 38 L44 38 M56 38 L64 38" stroke="#334155" stroke-width="2"/>
      <circle cx="40" cy="42" r="2.5" fill="#0f172a"/>
      <circle cx="60" cy="42" r="2.5" fill="#0f172a"/>
      <path d="M44 52 Q50 50 56 52" stroke="#334155" stroke-width="2" fill="none"/>
      <!-- Tuxedo & White Collar -->
      <path d="M20 74 L40 64 L50 78 L60 64 L80 74 L85 100 L15 100 Z" fill="#0f172a"/>
      <polygon points="40,64 50,75 60,64 50,68" fill="#ffffff"/>
      <polygon points="44,68 50,71 44,74 M56,68 50,71 56,74" fill="#dc2626"/>
    </svg>`
  },
  {
    id: 'maid_cap',
    name: 'Clara',
    role: 'Housemaid',
    color: '#f43f5e',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#881337"/>
      <!-- Maid Bonnet -->
      <path d="M20 36 C20 18, 80 18, 80 36 L75 38 C75 25, 25 25, 25 38 Z" fill="#ffffff"/>
      <circle cx="50" cy="46" r="21" fill="#fed7aa"/>
      <!-- Hair bangs -->
      <path d="M29 38 C40 32, 60 32, 71 38 Z" fill="#b45309"/>
      <!-- Eyes -->
      <circle cx="40" cy="44" r="3" fill="#78350f"/>
      <circle cx="60" cy="44" r="3" fill="#78350f"/>
      <path d="M43 54 Q50 58 57 54" stroke="#b45309" stroke-width="2" fill="none"/>
      <!-- Dress & Lace Apron -->
      <path d="M22 78 Q50 68 78 78 L85 100 L15 100 Z" fill="#1e1b4b"/>
      <path d="M35 70 Q50 85 65 70 L60 100 L40 100 Z" fill="#ffffff"/>
    </svg>`
  },
  {
    id: 'hacker_hoodie',
    name: 'Cipher',
    role: 'Cyber Specialist',
    color: '#06b6d4',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#083344"/>
      <circle cx="50" cy="46" r="21" fill="#fde047"/>
      <!-- Cyber Visor / Glasses -->
      <rect x="30" y="38" width="40" height="12" rx="4" fill="#06b6d4"/>
      <line x1="30" y1="44" x2="70" y2="44" stroke="#ec4899" stroke-width="2"/>
      <!-- Smirk -->
      <path d="M42 54 Q52 58 56 52" stroke="#083344" stroke-width="2.5" fill="none"/>
      <!-- Hoodie -->
      <path d="M15 75 C15 55, 35 48, 50 48 C65 48, 85 55, 85 75 L88 100 L12 100 Z" fill="#0f172a"/>
      <path d="M32 52 C32 35, 68 35, 68 52 Z" stroke="#06b6d4" stroke-width="3" fill="none"/>
    </svg>`
  },
  {
    id: 'professor_tweed',
    name: 'Prof. Sterling',
    role: 'Scholar',
    color: '#84cc16',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#365314"/>
      <circle cx="50" cy="46" r="21" fill="#fef3c7"/>
      <!-- Grey Hair & Beard -->
      <path d="M28 38 C30 20, 70 20, 72 38 Z" fill="#94a3b8"/>
      <path d="M34 52 Q50 68 66 52 Q50 58 34 52 Z" fill="#94a3b8"/>
      <!-- Round Glasses -->
      <circle cx="40" cy="42" r="7" stroke="#475569" stroke-width="2" fill="none"/>
      <circle cx="60" cy="42" r="7" stroke="#475569" stroke-width="2" fill="none"/>
      <line x1="47" y1="42" x2="53" y2="42" stroke="#475569" stroke-width="2"/>
      <!-- Tweed Jacket -->
      <path d="M20 76 Q50 66 80 76 L85 100 L15 100 Z" fill="#4d7c0f"/>
      <polygon points="46,66 54,66 50,85" fill="#f59e0b"/>
    </svg>`
  },
  {
    id: 'doctor_coat',
    name: 'Dr. Watson',
    role: 'Physician',
    color: '#38bdf8',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#0c4a6e"/>
      <circle cx="50" cy="45" r="21" fill="#ffedd5"/>
      <!-- Neat Hair -->
      <path d="M28 35 C35 25, 65 25, 72 35 Z" fill="#451a03"/>
      <!-- Eyes & Stethoscope -->
      <circle cx="40" cy="43" r="2.5" fill="#0f172a"/>
      <circle cx="60" cy="43" r="2.5" fill="#0f172a"/>
      <path d="M44 53 Q50 56 56 53" stroke="#451a03" stroke-width="2" fill="none"/>
      <!-- Doctor Coat & Stethoscope -->
      <path d="M20 75 Q50 65 80 75 L85 100 L15 100 Z" fill="#f8fafc"/>
      <path d="M32 68 Q50 82 68 68" stroke="#0284c7" stroke-width="3" fill="none"/>
      <circle cx="50" cy="80" r="4" fill="#0284c7"/>
    </svg>`
  },
  {
    id: 'actress_glam',
    name: 'Scarlett',
    role: 'Film Actress',
    color: '#ec4899',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#831843"/>
      <!-- Blonde Hair -->
      <path d="M22 45 C20 20, 80 20, 78 45 C82 65, 18 65, 22 45 Z" fill="#fde047"/>
      <circle cx="50" cy="46" r="20" fill="#fbcfe8"/>
      <!-- Glam Sunglasses -->
      <path d="M28 40 L46 40 L43 48 L32 48 Z M54 40 L72 40 L68 48 L57 48 Z" fill="#0f172a"/>
      <line x1="46" y1="42" x2="54" y2="42" stroke="#0f172a" stroke-width="2"/>
      <!-- Red Lips -->
      <path d="M43 55 Q50 60 57 55 Q50 57 43 55 Z" fill="#e11d48"/>
      <!-- Evening Dress -->
      <path d="M22 76 Q50 66 78 76 L85 100 L15 100 Z" fill="#db2777"/>
    </svg>`
  },
  {
    id: 'captain_uniform',
    name: 'Capt. Vance',
    role: 'Ship Captain',
    color: '#6366f1',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#1e1b4b"/>
      <!-- Captain Cap -->
      <path d="M22 32 C22 20, 78 20, 78 32 L82 36 L18 36 Z" fill="#ffffff"/>
      <rect x="20" y="32" width="60" height="5" fill="#312e81"/>
      <polygon points="50,22 46,28 54,28" fill="#eab308"/>
      <circle cx="50" cy="46" r="21" fill="#fed7aa"/>
      <!-- Mustache -->
      <path d="M36 50 Q50 46 64 50 Q50 55 36 50 Z" fill="#1e293b"/>
      <!-- Uniform Coat & Anchor -->
      <path d="M20 75 Q50 65 80 75 L85 100 L15 100 Z" fill="#1e1b4b"/>
      <circle cx="35" cy="80" r="3" fill="#eab308"/>
      <circle cx="65" cy="80" r="3" fill="#eab308"/>
    </svg>`
  },
  {
    id: 'chef_hat',
    name: 'Chef Pierre',
    role: 'Master Chef',
    color: '#eab308',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#713f12"/>
      <!-- Toque Chef Hat -->
      <path d="M30 28 C25 15, 75 15, 70 28 Z" fill="#ffffff"/>
      <rect x="32" y="26" width="36" height="10" fill="#f8fafc"/>
      <circle cx="50" cy="47" r="20" fill="#fde68a"/>
      <!-- French Mustache -->
      <path d="M35 50 C42 46, 48 52, 50 52 C52 52, 58 46, 65 50 Q50 56 35 50 Z" fill="#451a03"/>
      <!-- Chef Coat -->
      <path d="M20 76 Q50 66 80 76 L85 100 L15 100 Z" fill="#ffffff"/>
      <circle cx="45" cy="78" r="2" fill="#0f172a"/>
      <circle cx="55" cy="78" r="2" fill="#0f172a"/>
      <circle cx="45" cy="88" r="2" fill="#0f172a"/>
      <circle cx="55" cy="88" r="2" fill="#0f172a"/>
    </svg>`
  },
  {
    id: 'baroness_veil',
    name: 'Baroness Vane',
    role: 'Widow',
    color: '#64748b',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="#0f172a"/>
      <!-- Veil Hat -->
      <ellipse cx="50" cy="30" rx="35" ry="8" fill="#1e293b"/>
      <circle cx="50" cy="46" r="21" fill="#f1f5f9"/>
      <!-- Mesh Veil Overlay -->
      <path d="M25 30 L75 30 L70 60 C50 65, 50 65, 30 60 Z" fill="#000000" fill-opacity="0.35"/>
      <ellipse cx="40" cy="44" rx="3" ry="4" fill="#0f172a"/>
      <ellipse cx="60" cy="44" rx="3" ry="4" fill="#0f172a"/>
      <path d="M44 54 Q50 57 56 54" stroke="#0f172a" stroke-width="2" fill="none"/>
      <!-- Black Velvet Gown -->
      <path d="M20 76 Q50 66 80 76 L85 100 L15 100 Z" fill="#020617"/>
    </svg>`
  }
];

// Helper to get an avatar by index or seed
export function getAvatarSvgBySeed(seed: string, index: number = 0): string {
  const preset = BASIC_12_AVATARS[index % BASIC_12_AVATARS.length];
  // Encode SVG to data URL
  const encoded = encodeURIComponent(preset.svg.replace(/\n/g, '').replace(/\s+/g, ' '));
  return `data:image/svg+xml;utf8,${encoded}`;
}

// Convert raw SVG string to Data URL
export function svgToDataUrl(svgString: string): string {
  const encoded = encodeURIComponent(svgString.replace(/\n/g, '').replace(/\s+/g, ' '));
  return `data:image/svg+xml;utf8,${encoded}`;
}
