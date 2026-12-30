const STORAGE_KEY = 'our-new-year-island-config-v1';

// Generates gorgeous romantic illustrated placeholder cards as data URLs
// so the photo frames and clock-tower mosaic ball look lovely immediately
// even before you upload your own photos!
export function makeMemoryCard(index, title, caption, palette) {
  const [c1, c2, accent, emoji] = palette;
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <defs>
      <linearGradient id="g${index}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="100%" stop-color="${c2}" />
      </linearGradient>
    </defs>
    <rect width="600" height="600" fill="url(#g${index})"/>
    <circle cx="480" cy="110" r="95" fill="${accent}" opacity="0.22"/>
    <circle cx="110" cy="490" r="130" fill="${accent}" opacity="0.16"/>
    <circle cx="300" cy="240" r="110" fill="rgba(255,255,255,0.14)" stroke="${accent}" stroke-width="3" stroke-dasharray="8 8"/>
    <text x="300" y="268" font-size="96" text-anchor="middle">${emoji}</text>
    <text x="300" y="405" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="#fff8ec" text-anchor="middle">${escapeXml(title)}</text>
    <text x="300" y="458" font-family="sans-serif" font-size="22" fill="rgba(255,248,236,0.88)" text-anchor="middle">${escapeXml(caption.slice(0, 38))}</text>
    <text x="300" y="545" font-family="sans-serif" font-size="16" letter-spacing="4" fill="${accent}" text-anchor="middle">MEMORY 0${index + 1} · ADD YOUR PHOTO</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function escapeXml(str) {
  return String(str).replace(/[<>&'"]/g, (ch) => (
    { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[ch]
  ));
}

const DEFAULT_PALETTES = [
  ['#1d2671', '#c33764', '#ffd89b', '💫'],
  ['#134e5e', '#71b280', '#fff0b3', '🌙'],
  ['#42275a', '#734b6d', '#ffc6a8', '☕'],
  ['#0f2027', '#2c5364', '#f7d794', '🌊'],
  ['#614385', '#516395', '#ffcfdf', '🎆'],
  ['#3a1c71', '#d76d77', '#ffaf7b', '🌅'],
  ['#232526', '#414345', '#f5d76e', '🎶'],
  ['#1f4037', '#99f2c8', '#ffeaa7', '🌿'],
  ['#4b1248', '#f0c27b', '#fff6dc', '🏮'],
  ['#141e30', '#243b55', '#f8cdda', '💖'],
];

export const DEFAULT_CONFIG = {
  senderName: 'Shubham',
  recipientName: 'My Love',
  year: 2027,
  subtitle: 'The last night of 2026, made just for you',
  letter: `Every laugh we shared, every late-night talk, every quiet moment where just sitting next to you felt like home — that is my favorite part of 2026.\n\nIf I could keep one thing from this year forever, it wouldn't be a place or a date. It would be us.\n\nThank you for being my safe harbor, my favorite adventure, and the reason midnight feels so bright. Here is to every sunrise waiting for us in 2027.`,
  finalMessage: `Happy New Year, my love! 🎆\n\nNo matter how fast time moves or where 2027 takes us, I promise to keep choosing you — in the loud celebrations, in the quiet chai evenings, and in every ordinary day in between.\n\nAlways yours.`,
  leaveSuggestions: ['Our silly fights', 'Overthinking', 'The distance', 'Late replies'],
  promiseSuggestions: ['See each other more', 'Never sleep angry', 'One big trip together', 'Always choose us'],
  starMemories: [
    'The first time we talked for hours and forgot to check the clock.',
    'That laugh of yours that instantly makes my worst day feel lighter.',
    'Every small random text that made me smile at my phone like an idiot.',
    'Knowing I always have someone in my corner, no matter what.',
    'Right here, right now — stepping into a brand-new year with you.',
  ],
  quizQuestions: [
    { q: 'Who said "I love you" first?', a: 'A', b: 'B', note: 'And it was the best moment ever.' },
    { q: 'Who takes longer to get ready?', a: 'A', b: 'B', note: 'Always worth the wait though!' },
    { q: 'Who falls asleep first on late-night calls?', a: 'A', b: 'B', note: 'Still stays on the line anyway.' },
    { q: 'Who gets more excited for food?', a: 'A', b: 'B', note: 'Snacks are basically a love language.' },
    { q: 'Who misses the other one more?', a: 'A', b: 'B', note: 'Trick question — it’s a tie! 💖' },
  ],
  wishes: [
    'Endless road trips together',
    'More sleepy Sunday mornings',
    'A thousand more sunsets with you',
    'Laughing till our stomachs hurt',
    'No distance, just warm hugs',
    'Two cups of chai on rainy days',
    'Always being each other’s home',
    'Dancing in the kitchen at 1 AM',
  ],
  photos: [
    { title: 'How It Started', caption: 'The spark that changed my whole year', url: '' },
    { title: 'Favorite Evening', caption: 'Time always slows down with you', url: '' },
    { title: 'Two Glasses of Chai', caption: 'My favorite kind of conversation', url: '' },
    { title: 'By the Water', caption: 'Calm waves and your smile', url: '' },
    { title: 'Under the Lights', caption: 'You outshine every lantern here', url: '' },
    { title: 'Golden Hour', caption: 'Chasing sunsets with my favorite person', url: '' },
    { title: 'Our Soundtrack', caption: 'Every song reminds me of you', url: '' },
    { title: 'Little Adventures', caption: 'Anywhere is better with you', url: '' },
    { title: 'Midnight Wishes', caption: 'All of mine start with your name', url: '' },
    { title: 'Here’s to 2027', caption: 'So many more memories to come', url: '' },
  ],
  // Character colors (matching AlwaysYou forest-teal hoodie + warm cream coat!)
  lookA: { shirt: '#246662', pants: '#23385d', hair: '#261e1a', skin: '#e6b899' },
  lookB: { shirt: '#d8bfa8', pants: '#472534', hair: '#3b241c', skin: '#f0cab0' },
};

export function resolvePhotoUrl(photo, idx) {
  if (photo.url && photo.url.trim()) return photo.url;
  const pal = DEFAULT_PALETTES[idx % DEFAULT_PALETTES.length];
  return makeMemoryCard(idx, photo.title || `Memory ${idx + 1}`, photo.caption || '', pal);
}

export function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_CONFIG),
      ...parsed,
      photos: DEFAULT_CONFIG.photos.map((def, i) => ({
        ...def,
        ...(parsed.photos?.[i] || {}),
      })),
      starMemories: DEFAULT_CONFIG.starMemories.map((def, i) => parsed.starMemories?.[i] ?? def),
      quizQuestions: Array.isArray(parsed.quizQuestions) && parsed.quizQuestions.length
        ? parsed.quizQuestions
        : structuredClone(DEFAULT_CONFIG.quizQuestions),
    };
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}

export function saveConfig(cfg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    return true;
  } catch {
    return false;
  }
}

export function resetConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return structuredClone(DEFAULT_CONFIG);
}
