import secondImage from '../Images/Second Image.png';
import gomenImage from '../Images/Gomen.png';
import illustration1 from '../Images/Illustration1.jpeg';
import illustration2 from '../Images/Illustration2.jpeg';
import posterDesign1 from '../Images/PosterDesign1.jpeg';
import posterdesign2 from '../Images/PosterDesign2.jpeg'; 
import posterdesign3 from '../Images/PosterDesign3.jpeg';
import posterdesign4 from '../Images/PosterDesign4.jpeg';

export const CONFIG = {
  brand: ['XODS'],
  eyebrow: "Jonathan Farrel Wijaya's",
  hero: { lead: '', lines: ['PORTFOLIO', 'WEBSITE'] },
  email: 'jfarrel2006@gmail.com',
  about: {
    title: 'Hello, I’m Jonathan Farrel,\na creative designer',
    bio: [
      'I\u2019m an undergraduate graphic designer who wants to learn more. I see design as a way to express myself and explore issues around the world.',
      'I work as a creative designer for various clubs and organizations, which has helped me build my teamwork and management skills.'
    ],
    capabilities: ['Photography', 'Graphic Design', 'Creative Coding', 'Motion Graphics'],
    experience: [
      { yr: '2024 \u2013 now', role: 'Undergraduate Creative Designer', at: 'Sunway University' },
      { yr: '2021 \u2013 2024', role: 'Building Photography Profile', at: 'Self-employed' },
      { yr: '2019 \u2013 2021', role: 'Freelance Illustrator', at: 'Self-employed' }
    ]
  },
  work: {
    title: 'Selected work from 2020 on',
    photography: [
      { title: 'Golden Hour', tags: 'Portrait, Photography', year: '2025', href: '#' },
      { title: 'Quiet Streets', tags: 'Street photography', year: '2024', href: '#' },
      { title: 'Between Tides', tags: 'Landscape, Photography', year: '2023', href: '#' }
    ],
    illustrations: [
      { title: 'Wild Bloom', tags: 'Digital illustration', year: '2025', href: '#' },
      { title: 'Wings Of Prey', tags: 'Digital Illustration', year: '2025', href: '#', images: [illustration1, illustration2] },
      { title: 'Soft Shapes', tags: 'Character design', year: '2023', href: '#' }
    ],
    projects: [
      { title: 'Event Poster Design', tags: 'Designing for an event', year: '2026', href: '#', images: [posterDesign1, posterdesign2, posterdesign3, posterdesign4] },
      { title: 'Sports Event Posters', tags: 'Creating posters for an organization', year: '2026', href: '#', },
      { title: 'Lumen', tags: 'E-commerce launch', year: '2025', href: '#' },
      { title: 'Northbound', tags: 'Editorial site, motion', year: '2024', href: '#' },
      { title: 'Halcyon', tags: 'Mobile app, branding', year: '2023', href: '#' }
    ]
  },
  contact: {
    title: 'Let\u2019s make something together',
    socials: [
      { label: 'Instagram', href: '#' },
      { label: 'LinkedIn', href: '#' }
    ]
  }
};

/* ---- PALETTES (rose is the default; blue, green, and B&W are Settings options) ---- */
export const PALETTES = {
  blue: {
    bg: '#0a1a6b', accent: '#8dbbff', veil: '6,20,84', hue: 215,
    skyTop: [104,146,240], skyMid: [152,190,248], skyBot: [206,227,253],
    cloud: [228,240,255], tint: [176,166,250], glow: [238,244,255],
    rockLit: [84,102,186], rockDark: [40,50,120], fog: [176,204,250],
    hillTop: [36,84,214], hillBot: [14,34,132],
    water: [[152,184,246],[110,146,228],[62,92,190]],
    grassDark: [8,22,104], grassLight: [44,104,232],
    p1: [40,176,255], p3: [102,74,255]
  },
  green: {
    bg: '#04382b', accent: '#8df0c0', veil: '3,40,31', hue: 150,
    skyTop: [90,190,168], skyMid: [148,222,198], skyBot: [206,242,222],
    cloud: [232,255,244], tint: [150,226,214], glow: [238,255,246],
    rockLit: [56,128,112], rockDark: [24,68,66], fog: [170,226,208],
    hillTop: [20,128,82], hillBot: [6,58,44],
    water: [[152,220,200],[104,186,164],[54,132,120]],
    grassDark: [4,52,38], grassLight: [42,170,100],
    p1: [24,214,150], p3: [18,140,214]
  },
  rose: {
    bg: '#6b0a2e', accent: '#ffb3c9', veil: '84,6,38', hue: 345,
    skyTop: [236,106,150], skyMid: [250,158,186], skyBot: [254,212,224],
    cloud: [255,238,243], tint: [238,158,214], glow: [255,244,247],
    rockLit: [188,84,120], rockDark: [112,34,72], fog: [250,196,214],
    hillTop: [212,40,88], hillBot: [124,12,52],
    water: [[246,172,198],[228,122,162],[178,62,114]],
    grassDark: [98,8,42], grassLight: [238,78,124],
    p1: [255,136,150], p3: [222,62,152]
  },
  bw: {
    bg: '#181818', accent: '#e5e5e5', veil: '20,20,20', hue: 0,
    skyTop: [74,74,74], skyMid: [128,128,128], skyBot: [205,205,205],
    cloud: [242,242,242], tint: [176,176,176], glow: [255,255,255],
    rockLit: [124,124,124], rockDark: [42,42,42], fog: [186,186,186],
    hillTop: [88,88,88], hillBot: [28,28,28],
    water: [[198,198,198],[132,132,132],[76,76,76]],
    grassDark: [30,30,30], grassLight: [156,156,156],
    p1: [255,255,0], p3: [255,238,0]
  }
};

/* Where the glowing sculpture sits on each page */
export const CAMERA = {
  home:    { x: .50, y: .40, s: 1 },
  about:   { x: .91, y: .20, s: .62 },
  work:    { x: .91, y: .20, s: .62 },
  contact: { x: .91, y: .20, s: .62 }
};
