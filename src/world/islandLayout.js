export const ISLAND_RADIUS = 24;

// Slight organic wave around the island perimeter
export function coastRadius(angle) {
  return ISLAND_RADIUS
    + Math.sin(angle * 3 + 0.4) * 0.9
    + Math.cos(angle * 5 - 0.7) * 0.55;
}

// Single source of truth for all station positions on the island
export const POS = {
  start: [0, 0, 21.6],
  gate: [0, 0, 17.6],
  clock: [0, 0, 0],
  balloon: [-14.2, 0, -6.2],
  dance: [-14.6, 0, 4.4],
  tea: [-6.8, 0, -13.6],
  booth: [7.6, 0, -14.2],
  lanterns: [-11.5, 0, -14.8],
  bonfire: [13.2, 0, 10.6],
  fireworks: [-15.8, 0, 12.2],
  circles: [-2.4, 0, 5.2],
  sky: [9.8, 0, -5.6],
  quiz: [15.4, 0, -6.4],
  pop: [9.4, 0, 15.2],
  pierStart: [21.5, 0, 0],
  letter: [31.5, 0, 0],
  sunriseBench: [34.2, 0, 0],
  boat: [20.5, 0, 12.5],
};

// 5 Fallen stars scattered across the island
export const STAR_SPOTS = [
  [-5.6, 0, 11.4],
  [-15.8, 0, -1.0],
  [5.4, 0, -9.2],
  [16.2, 0, 4.6],
  [-2.8, 0, -16.8],
];

// 10 Memory photo frame spots (first 3 form Memory Lane!)
export const PHOTO_SPOTS = [
  { pos: [-2.8, 0, 14.5], yaw: Math.PI / 2, zone: 'Memory Lane' },
  { pos: [2.8, 0, 11.6], yaw: -Math.PI / 2, zone: 'Memory Lane' },
  { pos: [-2.8, 0, 8.6], yaw: Math.PI / 2, zone: 'Memory Lane' },
  { pos: [-11.5, 0, -8.5], yaw: 0.7, zone: 'Balloon Banner' },
  { pos: [4.2, 0, -16.0], yaw: 0.2, zone: 'Photo Booth' },
  { pos: [-12.0, 0, -11.5], yaw: 0.9, zone: 'Lantern Beach' },
  { pos: [23.8, 0, -2.1], yaw: 0, zone: 'Sunrise Pier' },
  { pos: [11.5, 0, 13.8], yaw: -2.4, zone: 'Bonfire Beach' },
  { pos: [14.8, 0, 8.8], yaw: -1.02, zone: 'Fireworks Corner' },
  { pos: [-10.8, 0, 6.2], yaw: 1.5, zone: 'Dance Floor' },
];

// Obstacle circles [x, z, radius] for smooth player collision
export const OBSTACLES = [
  [0, 0, 2.55], // clocktower
  [-14.2, -6.2, 1.85], // balloon basket
  [-6.8, -13.6, 1.65], // chai stall
  [7.6, -14.2, 1.95], // photo booth
  [13.2, 10.6, 1.55], // bonfire
  [15.4, -6.4, 1.45], // quiz kiosk
  [9.8, -5.6, 1.35], // sky desk
  [-15.8, 12.2, 1.25], // fireworks rack
  [-11.5, -14.8, 1.4], // lantern shrine
  [9.4, 15.2, 1.15], // wish balloons crate
];

export const LANDMARKS = [
  { id: 'clock', x: 0, z: 0, icon: '🕛', label: 'Clock Tower' },
  { id: 'gate', x: POS.gate[0], z: POS.gate[2], icon: '🎀', label: 'Entrance Gate' },
  { id: 'balloon', x: POS.balloon[0], z: POS.balloon[2], icon: '🎈', label: 'Hot-Air Balloon' },
  { id: 'dance', x: POS.dance[0], z: POS.dance[2], icon: '💃', label: 'Dance Floor' },
  { id: 'tea', x: POS.tea[0], z: POS.tea[2], icon: '☕', label: 'Chai Corner' },
  { id: 'booth', x: POS.booth[0], z: POS.booth[2], icon: '📸', label: 'Photo Booth' },
  { id: 'lanterns', x: POS.lanterns[0], z: POS.lanterns[2], icon: '🏮', label: 'Lantern Beach' },
  { id: 'letter', x: 28, z: 0, icon: '💌', label: 'Sunrise Pier' },
  { id: 'bonfire', x: POS.bonfire[0], z: POS.bonfire[2], icon: '🔥', label: 'Farewell Fire' },
  { id: 'fireworks', x: POS.fireworks[0], z: POS.fireworks[2], icon: '🎆', label: 'Fireworks Beach' },
  { id: 'circles', x: POS.circles[0], z: POS.circles[2], icon: '✨', label: 'Two Lights' },
  { id: 'sky', x: POS.sky[0], z: POS.sky[2], icon: '✍️', label: 'Sky Desk' },
  { id: 'quiz', x: POS.quiz[0], z: POS.quiz[2], icon: '❓', label: 'You or Me?' },
  { id: 'pop', x: POS.pop[0], z: POS.pop[2], icon: '🎯', label: 'Wish Balloons' },
  { id: 'boat', x: POS.boat[0], z: POS.boat[2], icon: '⛵', label: 'Little Boat' },
];

export const INTRO_SHOTS = [
  { pos: [0, 18, 42], to: [0, 12, 30], look: [0, 3.5, 0], ms: 2600, title: 'Our New Year Island' },
  { pos: [-22, 6, 4], to: [-18, 8, -2], look: [POS.balloon[0], 4.8, POS.balloon[2]], ms: 2300, title: 'The Midnight Balloon' },
  { pos: [14, 4.5, 19], to: [12, 3.5, 16], look: [POS.bonfire[0], 1.2, POS.bonfire[2]], ms: 2200, title: 'The Farewell Fire' },
  { pos: [20, 4.5, 10], to: [25, 3.2, 6], look: [33, 1.0, 0], ms: 2300, title: 'The Sunrise Pier' },
  { pos: [0, 3.8, 28], to: [0, 3.4, 26], look: [0, 1.4, 18], ms: 2000, title: '' },
];

export function buildStoryBeats(cfg) {
  return [
    {
      id: 'gate',
      icon: '🎀',
      label: 'Enter the island',
      target: POS.gate,
      thought: 'What’s through the gate?',
      dialogue: [
        { who: 'A', text: `It’s the last night of ${cfg.year - 1}, ${cfg.recipientName}. I saved it for us.` },
        { who: 'B', text: 'A whole island? Just for the two of us?' },
        { who: 'A', text: 'Just us. Come, it all begins through that gate.' },
      ],
    },
    {
      id: 'lane',
      icon: '🖼️',
      label: 'Look back at us',
      target: PHOTO_SPOTS[0].pos,
      thought: 'Are those our photos?',
      dialogue: [{ who: 'A', text: 'Before the new year, one last look at our memories.' }],
    },
    {
      id: 'stars',
      icon: '⭐',
      label: 'Find fallen stars',
      target: STAR_SPOTS[0],
      thought: 'Something is glowing over there…',
      dialogue: [
        { who: 'B', text: 'Wait… why has the big clock stopped?' },
        { who: 'A', text: 'Its five stars fell all over the island. No stars, no midnight.' },
        { who: 'B', text: 'Then let’s find them together!' },
      ],
    },
    {
      id: 'clock',
      icon: '🕛',
      label: 'Wake the clock',
      target: POS.clock,
      thought: 'The clock needs its stars!',
      dialogue: [{ who: 'B', text: 'We found all five! Back to the clock tower!' }],
    },
    {
      id: 'leave',
      icon: '🔥',
      label: 'Let something go',
      target: POS.bonfire,
      thought: 'Is that a bonfire?',
      dialogue: [
        { who: 'B', text: 'It’s ticking again! What do we do until midnight?' },
        { who: 'A', text: 'There’s a fire on the beach. Let’s burn what we don’t want to carry with us.' },
      ],
    },
    {
      id: 'letter',
      icon: '💌',
      label: 'Letter on the pier',
      target: POS.letter,
      thought: 'Something’s waiting on the pier…',
      dialogue: [{ who: 'A', text: 'I left something for you, out on the pier. Above the water.' }],
    },
    {
      id: 'wish',
      icon: '🏮',
      label: `Promise for ${cfg.year}`,
      target: POS.lanterns,
      thought: 'Look, floating lanterns!',
      dialogue: [{ who: 'B', text: 'Now it’s my turn. Come to the lantern beach, let’s make a promise.' }],
    },
    {
      id: 'midnight',
      icon: '🎆',
      label: 'Meet midnight',
      target: POS.clock,
      thought: 'It’s almost midnight!',
      dialogue: [
        { who: 'A', text: 'Look at the clock! It’s almost time.' },
        { who: 'B', text: 'Quick, back to the tower!' },
      ],
    },
    {
      id: 'dawn',
      icon: '🌅',
      label: 'Watch the first sunrise',
      target: POS.sunriseBench,
      thought: 'Shall we watch the sunrise on the pier?',
      dialogue: [{ who: 'B', text: 'Come sit with me at the end of the pier…' }],
    },
  ];
}

export const SIDE_QUESTS = [
  { id: 'x-balloon', icon: '🎈', label: 'Fly the hot-air balloon' },
  { id: 'x-boat', icon: '⛵', label: 'Sail the bay in the little boat' },
  { id: 'x-dance', icon: '💃', label: 'Dance together on the dance floor' },
  { id: 'x-chai', icon: '☕', label: 'Have two glasses of chai' },
  { id: 'x-booth', icon: '📸', label: 'Take a photo at the 2027 booth' },
  { id: 'x-bonfire', icon: '🔥', label: 'Sit together by the bonfire' },
  { id: 'x-firework', icon: '🎆', label: 'Light fireworks on the beach' },
  { id: 'x-circles', icon: '✨', label: 'Stand together in the two lights' },
  { id: 'x-quiz', icon: '❓', label: 'Play "You or Me?" quiz' },
  { id: 'x-pop', icon: '🎯', label: 'Pop the wish balloons' },
  { id: 'x-sky', icon: '✍️', label: 'Write a message in the sky' },
  { id: 'x-carry', icon: '🤗', label: 'Carry your partner around' },
];
