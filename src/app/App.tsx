import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ConceptId = "apple" | "muji" | "swiss" | "zen" | "scandi" | "luxury";
type Position = "standing" | "ruku" | "sajdah" | "sitting";
type LayoutMode = "standard" | "zen" | "swiss" | "cards";

interface SectionPart {
  arabic: string;
  translation: string;
  isSunnah?: boolean;
  label?: string;
}

interface SalahSection {
  step: string;
  title: string;
  subtitle: string;
  position: Position;
  parts: SectionPart[];
  note?: string;
  ref?: string;
  fullWidth?: boolean;
  groupLabel?: string;
}

interface ThemeConfig {
  name: string;
  swatch: string;
  tagline: string;
  bg: string;
  bgPattern?: string;
  fg: string;
  surface: string;
  arabicColor: string;
  accent: string;
  gold: string;
  muted: string;
  border: string;
  isDark: boolean;
  layoutMode: LayoutMode;
  cols: 1 | 2 | 3;
  maxWidth: string;
  headingFont: string;
  arabicFont: string;
  bodyFont: string;
  arabicSize: string;
  cardBg: string;
  cardBorder: string;
  cardRadius: string;
  cardShadow: string;
  cardPad: string;
  sectionGap: string;
  colGap: string;
  dividerColor: string;
  groupStyle: "pill" | "rule-line" | "serif-center" | "swiss-rule";
  style: string;
  layout: string;
  typography: string;
  palette: string;
  flow: string;
  material: string;
  psychology: string;
  learning: string;
  setting: string;
}

// ─── Salah Content ─────────────────────────────────────────────────────────────

const SALAH: SalahSection[] = [
  {
    step: "01",
    title: "Takbir al-Ihram",
    subtitle: "Opening Magnification",
    position: "standing",
    groupLabel: "Opening · Rak'ah 1",
    parts: [
      { arabic: "اللَّهُ أَكْبَرُ", translation: "Allah is the Greatest." },
    ],
    note: "Raise both hands to earlobes. You have now entered the prayer.",
    ref: "Bukhari 702",
  },
  {
    step: "02",
    title: "Thana",
    subtitle: "Opening Supplication",
    position: "standing",
    parts: [
      {
        arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",
        translation: "Glory be to You, O Allah, and praise. Blessed is Your name and exalted is Your Majesty. There is no deity worthy of worship except You.",
      },
    ],
    note: "Recited silently after Takbir, before Al-Fatihah.",
    ref: "Abu Dawud 775",
  },
  {
    step: "03",
    title: "Bismillah",
    subtitle: "In the Name of Allah",
    position: "standing",
    groupLabel: "Recitation",
    parts: [
      {
        arabic: "بِسْمِ اللهِ الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "In the name of Allah, the Most Gracious, the Most Merciful.",
      },
    ],
    note: "Recited quietly before every surah.",
  },
  {
    step: "04",
    title: "Surah Al-Fatihah",
    subtitle: "The Opening · Al-Quran 1:1–7",
    position: "standing",
    fullWidth: true,
    parts: [
      { arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "All praise is for Allah, Lord of all worlds —" },
      { arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "The Most Gracious, Most Merciful —" },
      { arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Master of the Day of Judgment." },
      { arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "You alone we worship, and You alone we ask for help." },
      { arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Guide us along the Straight Path —" },
      {
        arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        translation: "The path of those You have blessed — not of those You are displeased with, nor of those who are astray.",
      },
    ],
    note: "Then recite any portion of the Quran (in Rak'ah 1 and 2).",
  },
  {
    step: "05",
    title: "Ruku",
    subtitle: "The Bowing",
    position: "ruku",
    groupLabel: "Ruku & Rising",
    parts: [
      { arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ", translation: "Glory be to my Lord, the Most Great.", label: "Recite × 3 minimum" },
      {
        arabic: "سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ",
        translation: "Perfect, Holy — Lord of the Angels and the Spirit.",
        isSunnah: true,
        label: "Authentic Sunnah addition",
      },
    ],
    ref: "Muslim 772",
  },
  {
    step: "06",
    title: "Qawmah",
    subtitle: "Standing After Ruku",
    position: "standing",
    parts: [
      { arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ", translation: "Allah hears whoever praises Him.", label: "While rising" },
      { arabic: "رَبَّنَا وَلَكَ الْحَمْدُ", translation: "Our Lord, and to You is all praise.", label: "Upon standing" },
      {
        arabic: "حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
        translation: "Praise that is abundant, pure, and blessed.",
        isSunnah: true,
        label: "Authentic Sunnah addition",
      },
    ],
    ref: "Bukhari 690",
  },
  {
    step: "07",
    title: "Sajdah",
    subtitle: "The Prostration",
    position: "sajdah",
    groupLabel: "Prostration",
    parts: [
      { arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى", translation: "Glory be to my Lord, the Most High.", label: "Recite × 3 minimum" },
      {
        arabic: "سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ",
        translation: "Perfect, Holy — Lord of the Angels and the Spirit.",
        isSunnah: true,
        label: "Authentic Sunnah addition",
      },
    ],
    note: "Seven parts touch the ground: forehead + nose, both palms, both knees, both feet.",
    ref: "Muslim 771",
  },
  {
    step: "08",
    title: "Jalsah",
    subtitle: "Sitting Between Prostrations",
    position: "sitting",
    parts: [
      {
        arabic: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي",
        translation: "O Allah, forgive me, have mercy on me, guide me, grant me well-being, and provide for me.",
      },
    ],
    ref: "Abu Dawud 850",
  },
  {
    step: "09",
    title: "Sajdah Thaniyah",
    subtitle: "Second Prostration",
    position: "sajdah",
    parts: [
      {
        arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
        translation: "Glory be to my Lord, the Most High.",
        label: "Same dhikr as first Sajdah",
      },
    ],
    note: "Rise and repeat steps 03–09 for Rak'ah 2. Then sit for the final Tashahhud.",
  },
  {
    step: "10",
    title: "At-Tashahhud",
    subtitle: "The Testimony",
    position: "sitting",
    fullWidth: true,
    groupLabel: "Final Sitting · Rak'ah 2",
    parts: [
      {
        arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
        translation: "All greetings, prayers, and good deeds are for Allah. Peace be upon you, O Prophet, and the mercy and blessings of Allah. Peace be upon us and upon all righteous servants of Allah. I bear witness that there is no deity worthy of worship except Allah, and I bear witness that Muhammad is His servant and messenger.",
      },
    ],
    note: "Raise the index finger when saying the Shahadah.",
    ref: "Bukhari 831",
  },
  {
    step: "11",
    title: "Durood Ibrahim",
    subtitle: "Blessings Upon the Prophet ﷺ",
    position: "sitting",
    fullWidth: true,
    parts: [
      {
        arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
        translation: "O Allah, send Your blessings upon Muhammad and upon the family of Muhammad, as You sent Your blessings upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.",
      },
    ],
    ref: "Bukhari 3370",
  },
  {
    step: "12",
    title: "Du'a Before Salam",
    subtitle: "Final Supplication",
    position: "sitting",
    groupLabel: "Supplication & Closing",
    parts: [
      {
        arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ وَمِنْ عَذَابِ الْقَبْرِ وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
        translation: "O Allah, I seek refuge in You from the punishment of Hellfire, the punishment of the grave, the trials of life and death, and the evil trial of the False Messiah.",
      },
      {
        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        translation: "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
        label: "Recommended addition · Quran 2:201",
      },
    ],
    ref: "Bukhari 1377",
  },
  {
    step: "13",
    title: "Salam",
    subtitle: "The Greeting of Peace",
    position: "sitting",
    parts: [
      {
        arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
        translation: "Peace be upon you and the mercy of Allah.",
        label: "Turn right, then left",
      },
    ],
    note: "The prayer is complete. You may follow with personal du'a.",
    ref: "Abu Dawud 996",
  },
];

// ─── Themes ────────────────────────────────────────────────────────────────────

const THEMES: Record<ConceptId, ThemeConfig> = {
  apple: {
    name: "Apple Minimal",
    swatch: "#0F5C4D",
    tagline: "Clarity through radical simplicity.",
    bg: "#F8F6F1",
    fg: "#1D1D1F",
    surface: "#EFEFED",
    arabicColor: "#1D1D1F",
    accent: "#0F5C4D",
    gold: "#0F5C4D",
    muted: "#6E6E73",
    border: "rgba(0,0,0,0.065)",
    isDark: false,
    layoutMode: "standard",
    cols: 2,
    maxWidth: "820px",
    headingFont: "Inter, sans-serif",
    arabicFont: "Amiri, serif",
    bodyFont: "Inter, sans-serif",
    arabicSize: "26px",
    cardBg: "transparent",
    cardBorder: "none",
    cardRadius: "0",
    cardShadow: "none",
    cardPad: "32px 0",
    sectionGap: "0",
    colGap: "56px",
    dividerColor: "rgba(0,0,0,0.065)",
    groupStyle: "pill",
    style: "Ultra-minimal. Inspired by Apple's Human Interface Guidelines — every element earns its place.",
    layout: "Centered 2-column grid, 820px max-width, hairline rules between sections.",
    typography: "Inter at 300/400/600 weights · Amiri for Arabic · Precise size ladder.",
    palette: "Warm near-white (#F8F6F1), near-black (#1D1D1F), deep emerald (#0F5C4D).",
    flow: "Linear top-to-bottom, two columns side-by-side. A natural, uninterrupted reading path.",
    material: "Slim silver aluminum frame, anti-glare museum glass, white linen mat board.",
    psychology: "Removing decoration removes cognitive noise. The words themselves become the visual interest.",
    learning: "Clean hierarchy trains the eye in under 3 seconds: step → Arabic → translation. No detours.",
    setting: "White-walled minimalist bedroom, modern prayer room, home office reading wall.",
  },
  muji: {
    name: "Muji Minimal",
    swatch: "#4A5E3A",
    tagline: "Found in simplicity. No more, no less.",
    bg: "#F2EBD9",
    bgPattern: "radial-gradient(circle at 1px 1px, rgba(90,65,40,0.018) 1px, transparent 0)",
    fg: "#28201A",
    surface: "#E8DFC8",
    arabicColor: "#28201A",
    accent: "#4A5E3A",
    gold: "#9C7E4A",
    muted: "#8C7A62",
    border: "rgba(80,58,35,0.1)",
    isDark: false,
    layoutMode: "standard",
    cols: 2,
    maxWidth: "860px",
    headingFont: "Inter, sans-serif",
    arabicFont: "Amiri, serif",
    bodyFont: "Inter, sans-serif",
    arabicSize: "26px",
    cardBg: "rgba(232,223,200,0.45)",
    cardBorder: "1px solid rgba(80,58,35,0.08)",
    cardRadius: "2px",
    cardShadow: "none",
    cardPad: "24px 20px",
    sectionGap: "10px",
    colGap: "10px",
    dividerColor: "rgba(80,58,35,0.09)",
    groupStyle: "rule-line",
    style: "Warm Japanese minimalism. Craft materials, honest typography, natural material references.",
    layout: "2-column warm grid with subtle card surfaces. Sections breathe like pages in a reference book.",
    typography: "Inter + Amiri · 1.9 line-height · Warm ink tones · No italics.",
    palette: "Linen canvas (#F2EBD9), dark brown (#28201A), sage green (#4A5E3A), warm gold (#9C7E4A).",
    flow: "Two columns, Arabic and translation in natural bilingual rhythm.",
    material: "Natural oak wood frame, linen backing, matte UV-protected print.",
    psychology: "Warm natural tones reduce anxiety. Linen textures invite sustained, unhurried reading.",
    learning: "The warmth signals comfort and safety. Readers naturally linger longer, aiding gradual memorization.",
    setting: "Japanese-style interior, natural light reading nook, family prayer area.",
  },
  swiss: {
    name: "Swiss Editorial",
    swatch: "#C8102E",
    tagline: "Order is the foundation of understanding.",
    bg: "#FFFFFF",
    fg: "#0A0A0A",
    surface: "#F5F5F5",
    arabicColor: "#0A0A0A",
    accent: "#C8102E",
    gold: "#C8102E",
    muted: "#808080",
    border: "rgba(0,0,0,0.1)",
    isDark: false,
    layoutMode: "swiss",
    cols: 2,
    maxWidth: "880px",
    headingFont: "Inter, sans-serif",
    arabicFont: "Amiri, serif",
    bodyFont: "Inter, sans-serif",
    arabicSize: "24px",
    cardBg: "transparent",
    cardBorder: "none",
    cardRadius: "0",
    cardShadow: "none",
    cardPad: "28px 0 28px 80px",
    sectionGap: "0",
    colGap: "48px",
    dividerColor: "rgba(0,0,0,0.08)",
    groupStyle: "swiss-rule",
    style: "International Typographic Style. Müller-Brockmann grid discipline. Pure function.",
    layout: "Strict 2-column Swiss grid. Oversized red step numbers anchor each section as a baseline element.",
    typography: "Inter 300/600 · Amiri · All-caps labels · Red structural accents.",
    palette: "Pure white (#FFFFFF), near-black (#0A0A0A), Swiss red (#C8102E).",
    flow: "Step numbers form a vertical spine. Eyes scan numbers first, then read inward.",
    material: "Gallery aluminum frame, museum glass, white linen mount.",
    psychology: "The grid creates authority and trust. Rational structure signals reliable, scholarly information.",
    learning: "Strict hierarchy (step → position → Arabic → translation) can be internalized in the first week.",
    setting: "Home office, gallery wall, university mosque reading room, design studio.",
  },
  zen: {
    name: "Japanese Zen",
    swatch: "#2D3D2E",
    tagline: "In stillness, understanding comes.",
    bg: "#EEE8DC",
    fg: "#1A1510",
    surface: "transparent",
    arabicColor: "#1A1510",
    accent: "#2D3D2E",
    gold: "#7A6440",
    muted: "#9A8870",
    border: "rgba(44,62,45,0.1)",
    isDark: false,
    layoutMode: "zen",
    cols: 1,
    maxWidth: "680px",
    headingFont: "Playfair Display, serif",
    arabicFont: "Amiri, serif",
    bodyFont: "Playfair Display, serif",
    arabicSize: "32px",
    cardBg: "transparent",
    cardBorder: "none",
    cardRadius: "0",
    cardShadow: "none",
    cardPad: "48px 0",
    sectionGap: "0",
    colGap: "0",
    dividerColor: "rgba(44,62,45,0.08)",
    groupStyle: "serif-center",
    style: "Wabi-sabi minimalism. Ma (negative space) as active design element. Ink-like weight.",
    layout: "Single column, asymmetric margins. Step numbers float left in wide negative space.",
    typography: "Playfair Display headings & body · Amiri Arabic · 2.1 line-height · Maximum breathing room.",
    palette: "Washi paper (#EEE8DC), near-black ink (#1A1510), moss green (#2D3D2E), amber (#7A6440).",
    flow: "Each step isolated by generous vertical space. Enforced reading pauses encourage reflection.",
    material: "Bamboo-look frame, rice paper backing, matte finish.",
    psychology: "Asymmetry and white space create contemplation zones. The eye rests first, then reads.",
    learning: "The deliberate pace ensures each recitation settles in memory before the next begins.",
    setting: "Meditation room, dedicated prayer corner with floor cushions, Japanese-style study.",
  },
  scandi: {
    name: "Modern Scandinavian",
    swatch: "#3A6E68",
    tagline: "Functional beauty. Made for every day.",
    bg: "#E9ECF0",
    fg: "#1A1E26",
    surface: "#FFFFFF",
    arabicColor: "#1A1E26",
    accent: "#3A6E68",
    gold: "#6B8698",
    muted: "#788290",
    border: "rgba(26,30,38,0.07)",
    isDark: false,
    layoutMode: "cards",
    cols: 3,
    maxWidth: "1080px",
    headingFont: "Inter, sans-serif",
    arabicFont: "Amiri, serif",
    bodyFont: "Inter, sans-serif",
    arabicSize: "22px",
    cardBg: "#FFFFFF",
    cardBorder: "none",
    cardRadius: "8px",
    cardShadow: "0 1px 3px rgba(0,0,0,0.07), 0 4px 12px rgba(0,0,0,0.04)",
    cardPad: "24px",
    sectionGap: "14px",
    colGap: "14px",
    dividerColor: "rgba(26,30,38,0.06)",
    groupStyle: "pill",
    style: "Nordic functional design. White cards on a cool field. Information clearly compartmentalized.",
    layout: "3-column card grid on soft blue-gray field. Full-width sections span all columns.",
    typography: "Inter systematic sizing · Amiri · Teal accent for hierarchy.",
    palette: "Nordic blue-gray (#E9ECF0), white (#FFFFFF), teal (#3A6E68), steel blue (#6B8698).",
    flow: "Card grid allows scanning. Any specific step can be located in under 3 seconds.",
    material: "Birch wood frame, matte laminate print, protective UV glass.",
    psychology: "Cards compartmentalize information, making each step feel like a manageable unit.",
    learning: "Users can physically cover cards and test recall — the format naturally becomes a memory tool.",
    setting: "Scandinavian living room, children's learning area, family kitchen wall.",
  },
  luxury: {
    name: "Luxury Islamic Contemporary",
    swatch: "#C9A84C",
    tagline: "The words of the prayer, in their full majesty.",
    bg: "#0B1710",
    bgPattern: "radial-gradient(ellipse at 20% 30%, rgba(15,92,77,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(201,168,76,0.06) 0%, transparent 50%)",
    fg: "#EAE4D8",
    surface: "rgba(255,255,255,0.04)",
    arabicColor: "#F0EAE0",
    accent: "#C9A84C",
    gold: "#C9A84C",
    muted: "#6E8076",
    border: "rgba(201,168,76,0.15)",
    isDark: true,
    layoutMode: "standard",
    cols: 2,
    maxWidth: "860px",
    headingFont: "Playfair Display, serif",
    arabicFont: "Amiri, serif",
    bodyFont: "Playfair Display, serif",
    arabicSize: "28px",
    cardBg: "rgba(255,255,255,0.03)",
    cardBorder: "1px solid rgba(201,168,76,0.13)",
    cardRadius: "3px",
    cardShadow: "inset 0 1px 0 rgba(201,168,76,0.08)",
    cardPad: "28px 24px",
    sectionGap: "10px",
    colGap: "10px",
    dividerColor: "rgba(201,168,76,0.14)",
    groupStyle: "rule-line",
    style: "Premium dark editorial. Islamic manuscript tradition meets contemporary luxury design.",
    layout: "Deep emerald field. Cards with gold hairline borders. Centered gold dividers.",
    typography: "Playfair Display headings · Amiri Arabic · Warm ivory text · Gold labels.",
    palette: "Deep emerald (#0B1710), warm ivory (#EAE4D8), luminous gold (#C9A84C).",
    flow: "Centered reading path. Arabic text appears luminous against the dark ground.",
    material: "Black velvet frame, gold corner hardware, anti-reflective museum glass.",
    psychology: "A dark ground creates reverence and focused attention. Arabic text becomes monumental.",
    learning: "The drama and contrast draw daily attention. The poster becomes a room focal point.",
    setting: "Prayer room feature wall, bedroom accent wall, mosque corridor, luxury home interior.",
  },
};

const CONCEPT_LIST: { id: ConceptId }[] = [
  { id: "apple" }, { id: "muji" }, { id: "swiss" },
  { id: "zen" }, { id: "scandi" }, { id: "luxury" },
];

// ─── Position Icons ────────────────────────────────────────────────────────────

function PositionIcon({ position, color, size = 28 }: { position: Position; color: string; size?: number }) {
  const w = size;
  const h = Math.round(size * 1.5);
  const sw = 1.5;
  const op = 0.65;

  const icons: Record<Position, React.ReactNode> = {
    standing: (
      <>
        <circle cx={w * 0.5} cy={h * 0.1} r={w * 0.1} fill="none" stroke={color} strokeWidth={sw} opacity={op} />
        <line x1={w * 0.5} y1={h * 0.21} x2={w * 0.5} y2={h * 0.56} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.35} x2={w * 0.2} y2={h * 0.49} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.35} x2={w * 0.8} y2={h * 0.49} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.56} x2={w * 0.36} y2={h * 0.9} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.56} x2={w * 0.64} y2={h * 0.9} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
      </>
    ),
    ruku: (
      <>
        <circle cx={w * 0.14} cy={h * 0.28} r={w * 0.1} fill="none" stroke={color} strokeWidth={sw} opacity={op} />
        <line x1={w * 0.24} y1={h * 0.28} x2={w * 0.84} y2={h * 0.28} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.84} y1={h * 0.28} x2={w * 0.8} y2={h * 0.9} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.84} y1={h * 0.28} x2={w * 0.96} y2={h * 0.9} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.52} y1={h * 0.28} x2={w * 0.48} y2={h * 0.52} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.68} y1={h * 0.28} x2={w * 0.64} y2={h * 0.52} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
      </>
    ),
    sajdah: (
      <>
        <circle cx={w * 0.15} cy={h * 0.7} r={w * 0.1} fill="none" stroke={color} strokeWidth={sw} opacity={op} />
        <line x1={w * 0.25} y1={h * 0.7} x2={w * 0.6} y2={h * 0.7} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.6} y1={h * 0.7} x2={w * 0.72} y2={h * 0.42} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.72} y1={h * 0.42} x2={w * 0.58} y2={h * 0.85} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.72} y1={h * 0.42} x2={w * 0.9} y2={h * 0.85} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={0.02 * w} y1={h * 0.88} x2={0.98 * w} y2={h * 0.88} stroke={color} strokeWidth={0.7} opacity={0.2} />
      </>
    ),
    sitting: (
      <>
        <circle cx={w * 0.5} cy={h * 0.1} r={w * 0.1} fill="none" stroke={color} strokeWidth={sw} opacity={op} />
        <line x1={w * 0.5} y1={h * 0.21} x2={w * 0.5} y2={h * 0.52} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.35} x2={w * 0.22} y2={h * 0.62} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.35} x2={w * 0.78} y2={h * 0.62} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.52} x2={w * 0.18} y2={h * 0.78} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.5} y1={h * 0.52} x2={w * 0.82} y2={h * 0.78} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.06} y1={h * 0.78} x2={w * 0.32} y2={h * 0.78} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
        <line x1={w * 0.68} y1={h * 0.78} x2={w * 0.94} y2={h * 0.78} stroke={color} strokeWidth={sw} strokeLinecap="round" opacity={op} />
      </>
    ),
  };

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} fill="none" aria-hidden="true">
      {icons[position]}
    </svg>
  );
}

// ─── Group Label ───────────────────────────────────────────────────────────────

function GroupLabel({ label, theme }: { label: string; theme: ThemeConfig }) {
  const baseText = {
    fontFamily: theme.headingFont,
    letterSpacing: "0.11em",
    fontSize: "10px",
    fontWeight: 600,
    textTransform: "uppercase" as const,
  };

  if (theme.groupStyle === "pill") {
    return (
      <div className="flex items-center gap-4 mb-8 mt-10">
        <span
          style={{
            ...baseText,
            background: theme.accent + "18",
            color: theme.accent,
            padding: "4px 12px",
            borderRadius: "20px",
          }}
        >
          {label}
        </span>
        <div style={{ flex: 1, height: "1px", background: theme.dividerColor }} />
      </div>
    );
  }

  if (theme.groupStyle === "swiss-rule") {
    return (
      <div className="mb-8 mt-10" style={{ borderTop: `3px solid ${theme.accent}`, paddingTop: "10px" }}>
        <span style={{ ...baseText, color: theme.accent }}>{label}</span>
      </div>
    );
  }

  if (theme.groupStyle === "serif-center") {
    return (
      <div className="flex items-center gap-6 mb-10 mt-16">
        <div style={{ flex: 1, height: "1px", background: theme.dividerColor }} />
        <span
          style={{
            fontFamily: theme.headingFont,
            fontSize: "12px",
            color: theme.gold,
            letterSpacing: "0.08em",
            fontStyle: "italic",
          }}
        >
          {label}
        </span>
        <div style={{ flex: 1, height: "1px", background: theme.dividerColor }} />
      </div>
    );
  }

  // rule-line
  return (
    <div className="mb-7 mt-10">
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <div style={{ width: "24px", height: theme.isDark ? "1px" : "2px", background: theme.accent }} />
        <span style={{ ...baseText, color: theme.accent }}>{label}</span>
      </div>
    </div>
  );
}

// ─── Swiss Step Number ─────────────────────────────────────────────────────────

function SwissStepAnchor({ step, accent, muted, position }: {
  step: string; accent: string; muted: string; position: Position;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: "28px",
        width: "72px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "8px",
      }}
    >
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "44px",
          fontWeight: 300,
          color: accent,
          lineHeight: 1,
          letterSpacing: "-0.03em",
        }}
      >
        {step}
      </span>
      <PositionIcon position={position} color={muted} size={20} />
    </div>
  );
}

// ─── Section Card ──────────────────────────────────────────────────────────────

function SectionCard({ section, theme, isZen }: {
  section: SalahSection;
  theme: ThemeConfig;
  isZen?: boolean;
}) {
  const isSwiss = theme.layoutMode === "swiss";
  const isLuxury = theme.isDark;

  const titleStyle: React.CSSProperties = {
    fontFamily: theme.headingFont,
    fontSize: isZen ? "20px" : "14px",
    fontWeight: isZen ? 400 : isSwiss ? 600 : 600,
    color: theme.fg,
    letterSpacing: isSwiss ? "0.08em" : "0.01em",
    textTransform: isSwiss ? "uppercase" : undefined,
    lineHeight: 1.2,
    marginBottom: "3px",
  };

  const subtitleStyle: React.CSSProperties = {
    fontFamily: theme.bodyFont,
    fontSize: "11px",
    color: theme.muted,
    letterSpacing: isSwiss ? "0.07em" : "0.02em",
    textTransform: isSwiss ? "uppercase" : undefined,
  };

  const arabicStyle: React.CSSProperties = {
    fontFamily: theme.arabicFont,
    fontSize: theme.arabicSize,
    color: theme.arabicColor,
    lineHeight: 2.1,
    textAlign: "right",
    fontWeight: 400,
    marginBottom: "8px",
    direction: "rtl",
  };

  const translationStyle: React.CSSProperties = {
    fontFamily: theme.bodyFont,
    fontSize: isZen ? "14px" : "13px",
    color: theme.fg,
    lineHeight: isZen ? 1.9 : 1.7,
    fontStyle: isZen ? "italic" : undefined,
  };

  const noteStyle: React.CSSProperties = {
    fontFamily: theme.bodyFont,
    fontSize: "11px",
    color: theme.muted,
    lineHeight: 1.6,
    fontStyle: "italic",
    marginTop: "14px",
    paddingTop: "12px",
    borderTop: `1px solid ${theme.dividerColor}`,
  };

  const refStyle: React.CSSProperties = {
    fontFamily: "Inter, monospace",
    fontSize: "9px",
    color: isLuxury ? theme.gold + "70" : theme.muted,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    marginTop: "8px",
    opacity: 0.65,
  };

  // Zen layout: asymmetric with step/icon in wide left margin
  if (isZen) {
    return (
      <div
        style={{
          padding: theme.cardPad,
          borderTop: `1px solid ${theme.dividerColor}`,
          display: "flex",
          gap: "40px",
          alignItems: "flex-start",
        }}
      >
        {/* Left margin: step + icon */}
        <div style={{ width: "60px", flexShrink: 0, paddingTop: "4px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
          <span style={{ fontFamily: "Inter, monospace", fontSize: "10px", color: theme.muted, letterSpacing: "0.08em", opacity: 0.6 }}>
            {section.step}
          </span>
          <PositionIcon position={section.position} color={theme.muted} size={28} />
        </div>

        {/* Right: content */}
        <div style={{ flex: 1 }}>
          <h3 style={titleStyle}>{section.title}</h3>
          <p style={subtitleStyle}>{section.subtitle}</p>

          <div style={{ marginTop: "20px" }}>
            {section.parts.map((part, i) => (
              <div key={i}>
                {part.isSunnah && (
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", marginTop: i > 0 ? "20px" : "0" }}>
                    <div style={{ width: "18px", height: "1px", background: theme.gold }} />
                    <span style={{ fontFamily: theme.bodyFont, fontSize: "9.5px", color: theme.gold, letterSpacing: "0.1em", textTransform: "uppercase" as const }}>
                      {part.label || "Authentic Sunnah"}
                    </span>
                  </div>
                )}
                {part.label && !part.isSunnah && (
                  <p style={{ fontFamily: theme.bodyFont, fontSize: "10px", color: theme.muted, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: "6px", opacity: 0.7 }}>
                    {part.label}
                  </p>
                )}
                <p dir="rtl" style={{ ...arabicStyle, color: part.isSunnah ? theme.arabicColor + "99" : theme.arabicColor, fontSize: part.isSunnah ? "22px" : theme.arabicSize }}>
                  {part.arabic}
                </p>
                <p style={{ ...translationStyle, opacity: part.isSunnah ? 0.75 : 1 }}>
                  {part.translation}
                </p>
                {i < section.parts.length - 1 && (
                  <div style={{ height: "1px", background: theme.dividerColor, margin: "20px 0" }} />
                )}
              </div>
            ))}
          </div>

          {section.note && <p style={noteStyle}>{section.note}</p>}
          {section.ref && <p style={refStyle}>{section.ref}</p>}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: theme.cardBg,
        border: theme.cardBorder,
        borderRadius: theme.cardRadius,
        boxShadow: theme.cardShadow,
        padding: theme.cardPad,
        position: "relative",
        borderTop: isSwiss ? `3px solid ${theme.accent}` : undefined,
      }}
    >
      {/* Swiss oversized step anchor */}
      {isSwiss && (
        <SwissStepAnchor
          step={section.step}
          accent={theme.accent}
          muted={theme.muted}
          position={section.position}
        />
      )}

      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "16px" }}>
        {!isSwiss && (
          <>
            <span style={{ fontFamily: "Inter, monospace", fontSize: "10px", fontWeight: 500, color: theme.accent, letterSpacing: "0.07em", lineHeight: 1, marginTop: "3px", flexShrink: 0 }}>
              {section.step}
            </span>
            <PositionIcon position={section.position} color={theme.muted} size={22} />
          </>
        )}
        <div>
          <h3 style={titleStyle}>{section.title}</h3>
          <p style={subtitleStyle}>{section.subtitle}</p>
        </div>
      </div>

      {/* Parts */}
      <div>
        {section.parts.map((part, i) => (
          <div key={i}>
            {part.isSunnah && (
              <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: `${i > 0 ? "18px" : "8px"} 0 8px` }}>
                <div style={{ width: "16px", height: "1px", background: theme.gold }} />
                <span style={{ fontFamily: theme.bodyFont, fontSize: "9.5px", color: theme.gold, letterSpacing: "0.1em", textTransform: "uppercase" as const, fontWeight: 500 }}>
                  {part.label || "Authentic Sunnah"}
                </span>
              </div>
            )}
            {part.label && !part.isSunnah && (
              <p style={{ fontFamily: theme.bodyFont, fontSize: "10px", color: theme.muted, letterSpacing: "0.07em", textTransform: "uppercase" as const, marginBottom: "5px", opacity: 0.7 }}>
                {part.label}
              </p>
            )}
            <p dir="rtl" style={{
              ...arabicStyle,
              color: part.isSunnah ? (isLuxury ? theme.arabicColor + "99" : theme.arabicColor + "bb") : theme.arabicColor,
              fontSize: part.isSunnah ? `calc(${theme.arabicSize} - 4px)` : theme.arabicSize,
            }}>
              {part.arabic}
            </p>
            <p style={{ ...translationStyle, opacity: part.isSunnah ? 0.75 : 1 }}>
              {part.translation}
            </p>
            {i < section.parts.length - 1 && (
              <div style={{ height: "1px", background: theme.dividerColor, margin: "16px 0" }} />
            )}
          </div>
        ))}
      </div>

      {section.note && <p style={noteStyle}>{section.note}</p>}
      {section.ref && <p style={refStyle}>{section.ref}</p>}
    </div>
  );
}

// ─── Poster Header ─────────────────────────────────────────────────────────────

function PosterHeader({ theme }: { theme: ThemeConfig }) {
  const isZen = theme.layoutMode === "zen";
  const isSwiss = theme.layoutMode === "swiss";
  const isLuxury = theme.isDark;

  return (
    <header style={{ textAlign: isZen ? "left" : "center", paddingBottom: "48px", marginBottom: "8px" }}>
      {/* Bismillah */}
      <p
        dir="rtl"
        style={{
          fontFamily: theme.arabicFont,
          fontSize: isLuxury ? "30px" : isZen ? "28px" : "24px",
          color: isLuxury ? theme.gold : theme.arabicColor,
          lineHeight: 2.2,
          opacity: 0.75,
          marginBottom: "28px",
          textAlign: "right",
          direction: "rtl",
        }}
      >
        بِسْمِ اللهِ الرَّحْمَٰنِ الرَّحِيمِ
      </p>

      {/* Ornamental divider */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: isZen ? "flex-start" : "center", gap: "12px", marginBottom: "28px" }}>
        <div style={{ width: isZen ? "40px" : "72px", height: "1px", background: theme.gold, opacity: 0.45 }} />
        <div style={{ width: "5px", height: "5px", background: theme.gold, opacity: 0.45, transform: "rotate(45deg)" }} />
        <div style={{ width: isZen ? "40px" : "72px", height: "1px", background: theme.gold, opacity: 0.45 }} />
      </div>

      {/* Title */}
      <h1
        style={{
          fontFamily: theme.headingFont,
          fontSize: isZen || isLuxury ? "38px" : isSwiss ? "34px" : "30px",
          fontWeight: isZen || isLuxury ? 400 : isSwiss ? 300 : 600,
          color: theme.fg,
          letterSpacing: isSwiss ? "-0.02em" : isZen || isLuxury ? "0.01em" : "0.005em",
          lineHeight: 1.15,
          marginBottom: "14px",
        }}
      >
        The Words of Salah
      </h1>

      <p
        style={{
          fontFamily: theme.bodyFont,
          fontSize: "14px",
          color: theme.muted,
          lineHeight: 1.7,
          maxWidth: isZen ? "none" : "440px",
          margin: isZen ? "0 0 10px" : "0 auto 10px",
          fontStyle: isZen || isLuxury ? "italic" : undefined,
        }}
      >
        Understanding every recitation in a complete 2-Rak'ah prayer
      </p>

      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "10px",
          color: theme.muted,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          opacity: 0.55,
        }}
      >
        Arabic · Translation · Authentic Sunnah
      </p>

      {/* Bottom rule */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: isZen ? "flex-start" : "center", gap: "10px", marginTop: "32px" }}>
        <div style={{ width: "32px", height: "1px", background: theme.dividerColor }} />
        <div style={{ width: isSwiss ? "48px" : "64px", height: isSwiss ? "3px" : "1px", background: isSwiss ? theme.accent : theme.gold, opacity: 0.4 }} />
        <div style={{ width: "32px", height: "1px", background: theme.dividerColor }} />
      </div>
    </header>
  );
}

// ─── Poster Footer ─────────────────────────────────────────────────────────────

function PosterFooter({ theme }: { theme: ThemeConfig }) {
  return (
    <footer
      style={{
        marginTop: "56px",
        paddingTop: "32px",
        borderTop: `1px solid ${theme.dividerColor}`,
        textAlign: "center",
      }}
    >
      <p
        dir="rtl"
        style={{
          fontFamily: theme.arabicFont,
          fontSize: "20px",
          color: theme.isDark ? theme.gold : theme.arabicColor,
          lineHeight: 2,
          opacity: 0.55,
          marginBottom: "16px",
          direction: "rtl",
        }}
      >
        وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ
      </p>
      <p
        style={{
          fontFamily: theme.bodyFont,
          fontSize: "10.5px",
          color: theme.muted,
          fontStyle: "italic",
          marginBottom: "16px",
          opacity: 0.7,
        }}
      >
        "Establish the prayer, give the zakah, and bow with those who bow." — Al-Baqarah 2:43
      </p>
      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "9.5px",
          color: theme.muted,
          letterSpacing: "0.08em",
          opacity: 0.5,
        }}
      >
        All narrations from Sahih al-Bukhari · Sahih Muslim · Sunan Abu Dawud · Sunan al-Tirmidhi
      </p>
    </footer>
  );
}

// ─── Concept Info Drawer ───────────────────────────────────────────────────────

function ConceptInfo({ theme }: { theme: ThemeConfig }) {
  const [open, setOpen] = useState(false);
  const rows = [
    ["Design Style", theme.style],
    ["Layout", theme.layout],
    ["Typography", theme.typography],
    ["Colour Palette", theme.palette],
    ["Reading Flow", theme.flow],
    ["Frame & Material", theme.material],
    ["Psychology", theme.psychology],
    ["Learning Benefit", theme.learning],
    ["Ideal Setting", theme.setting],
  ];

  return (
    <div
      style={{
        marginTop: "24px",
        background: theme.isDark ? "rgba(255,255,255,0.04)" : theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: "8px",
        overflow: "hidden",
        transition: "all 0.25s ease",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 24px",
          fontFamily: theme.headingFont,
          color: theme.fg,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left" as const,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: theme.accent, flexShrink: 0 }} />
          <span style={{ fontSize: "13px", fontWeight: 600, color: theme.accent }}>{theme.name}</span>
          <span style={{ fontSize: "12px", color: theme.muted, fontStyle: "italic" }}>{theme.tagline}</span>
        </div>
        <span style={{ color: theme.muted, fontSize: "14px", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", display: "block" }}>↓</span>
      </button>

      {open && (
        <div style={{ padding: "0 24px 24px" }}>
          <div style={{ height: "1px", background: theme.border, marginBottom: "20px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px 32px" }}>
            {rows.map(([label, value]) => (
              <div key={label}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", color: theme.accent, letterSpacing: "0.14em", textTransform: "uppercase" as const, fontWeight: 600, marginBottom: "5px" }}>
                  {label}
                </p>
                <p style={{ fontFamily: theme.bodyFont, fontSize: "12px", color: theme.fg, lineHeight: 1.65, opacity: 0.82 }}>
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [concept, setConcept] = useState<ConceptId>("apple");
  const theme = THEMES[concept];
  const isZen = theme.layoutMode === "zen";

  const gridItems: React.ReactNode[] = [];
  SALAH.forEach((section) => {
    if (section.groupLabel) {
      gridItems.push(
        <div key={`grp-${section.step}`} style={{ gridColumn: "1 / -1" }}>
          <GroupLabel label={section.groupLabel} theme={theme} />
        </div>
      );
    }
    gridItems.push(
      <div
        key={section.step}
        style={{ gridColumn: section.fullWidth ? "1 / -1" : undefined }}
      >
        <SectionCard section={section} theme={theme} isZen={isZen} />
        {/* Hairline separator for flat-card layouts */}
        {theme.cardBg === "transparent" && !isZen && (
          <div style={{ height: "1px", background: theme.dividerColor }} />
        )}
      </div>
    );
  });

  const navBg = theme.isDark
    ? "rgba(11,23,16,0.93)"
    : theme.bg === "#FFFFFF"
    ? "rgba(255,255,255,0.94)"
    : theme.bg + "ee";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        backgroundImage: theme.bgPattern,
        backgroundSize: theme.bgPattern ? "20px 20px" : undefined,
        color: theme.fg,
        fontFamily: theme.bodyFont,
        transition: "background 0.4s ease, color 0.3s ease",
      }}
    >
      {/* ── Concept nav ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: navBg,
          borderBottom: `1px solid ${theme.border}`,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <div style={{ maxWidth: theme.maxWidth, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 0", overflowX: "auto" }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", fontWeight: 600, color: theme.muted, letterSpacing: "0.14em", textTransform: "uppercase", marginRight: "8px", flexShrink: 0 }}>
              Concept
            </span>
            {CONCEPT_LIST.map(({ id }) => {
              const t = THEMES[id];
              const isActive = id === concept;
              return (
                <button
                  key={id}
                  onClick={() => setConcept(id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? (theme.isDark ? "#0B1710" : "#fff") : theme.muted,
                    background: isActive ? theme.accent : "transparent",
                    border: "none",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                    transition: "all 0.2s ease",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: isActive ? (theme.isDark ? "#0B1710" : "#fff") : t.swatch,
                      flexShrink: 0,
                      opacity: isActive ? 0.6 : 1,
                    }}
                  />
                  {t.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Poster ── */}
      <div style={{ maxWidth: theme.maxWidth, margin: "0 auto", padding: "48px 24px 64px" }}>
        <PosterHeader theme={theme} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${theme.cols}, 1fr)`,
            gap: theme.sectionGap,
            columnGap: theme.colGap,
          }}
        >
          {gridItems}
        </div>

        <PosterFooter theme={theme} />
        <ConceptInfo theme={theme} />
      </div>
    </div>
  );
}
