
import illustration1 from '../Images/Illustration1.jpeg';
import illustration2 from '../Images/Illustration2.jpeg';
import illustration3 from '../Images/Illustration3.jpeg';
import posterDesign1 from '../Images/PosterDesign1.jpeg';
import posterdesign2 from '../Images/posterdesign2.jpeg';
import posterdesign3 from '../Images/posterdesign3.jpeg';
import posterdesign4 from '../Images/posterdesign4.jpeg';
import gameTherapyCover from '../Images/game-therapy-cover.png';
import illustration4 from '../Images/Illustration4.png';
import illustration5 from '../Images/illustration5.jpeg';
import illustration6 from '../Images/illustration6.jpeg';
import illustration7 from '../Images/illustration7.jpeg';
import differentMedias from '../Images/differentMedias.jpeg';
import uniqloPackaging1 from '../Images/packaging1.jpeg';
import uniqloPackaging2 from '../Images/packaging2.jpeg';
import hwaTaiPackaging1 from '../Images/hwaTaiPackaging1.png';
import hwaTaiPackaging2 from '../Images/hwaTaiPackaging2.png';
import event3 from '../Images/event3.jpeg';
import sports1 from '../Images/sports1.jpeg';
import sports2 from '../Images/sports2.jpeg';
import sports3 from '../Images/sports3.jpeg';
import sports4 from '../Images/sports4.jpeg';
import flower1 from '../Images/flower1.jpeg';
import flower2 from '../Images/flower2.jpeg';
import flower3 from '../Images/flower3.jpeg';
import flower4 from '../Images/flower4.jpeg';
import flower5 from '../Images/flower5.jpeg';
import finding1 from '../Images/finding1.jpeg';
import finding2 from '../Images/finding2.jpeg';
import finding3 from '../Images/finding3.jpeg';
import finding4 from '../Images/finding4.jpeg';
import finding5 from '../Images/finding5.jpeg';
import finding6 from '../Images/finding6.jpeg';
import portrait1 from '../Images/portrait1.jpeg';
import portrait2 from '../Images/portrait2.jpeg';
import portrait3 from '../Images/portrait3.jpeg';
import portrait4 from '../Images/portrait4.jpeg';
import portrait5 from '../Images/portrait5.jpeg';
import apologue1 from '../Images/apologue1.jpeg';
import apologue2 from '../Images/apologue2.jpeg';
import apologue3 from '../Images/apologue3.jpeg';
import apologue4 from '../Images/apologue4.jpeg';
import apologue5 from '../Images/apologue5.jpeg';
import face from '../Images/face.jpeg';

export const CONFIG = {
  brand: ['XODS'],
  eyebrow: "Jonathan Farrel Wijaya's",
  hero: { lead: '', lines: ['PORTFOLIO', 'WEBSITE'] },
  email: 'jfarrel2006@gmail.com',
  about: {
    title: 'Hello, I’m Jonathan Farrel,\na creative designer',
    face,
    bio: [
      'I\u2019m a Design Communication student who loves using art as a way to express myself and others. Graphic design and photography are my passions.',
      'I work as a creative designer for clubs and organizations, which has helped me build my teamwork and management skills.'
    ],
    capabilities: ['Photography', 'Graphic Design', 'Vibe Coding', 'Illustration'],
    toolsMedia: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Adobe After Effects', 'Figma', 'Visual Studio Code ', 'Ibis Paint', 'Canva'],
    camera: 'OLYMPUS E-M10 Mark II',
    experience: [
      { yr: '2025 \u2013 now', role: 'Graphic designer and photographer for PPI Sunway organization', at: 'Sunway University' },
      { yr: '2024 \u2013 now', role: 'Undergraduate Design Communication Student', at: 'Sunway University' },
      { yr: '2021 \u2013 now', role: 'Building Photography Profile', at: 'Self-employed' },
      { yr: '2021 \u2013 2023', role: ' Illustrator as a Hobbyist', at: 'Self-employed' }
    ]
  },
  work: {
    title: 'Selected work from 2020 on',
    photography: [
      { title: 'Flower Series', tags: 'Macro Shooting', year: '2026', href: '#', images: [flower1, flower2, flower3, flower4, flower5] },
      { title: 'Sports Photography', tags: 'Organization Sports Events', year: '2026', href: '#', images: [event3, sports1, sports2, sports3, sports4] },
      { title: 'Travel Photos', tags: 'Landscape, Background, etc', year: '2024-2026', href: '#', images: [finding1, finding2, finding3, finding4, finding5, finding6] },
      { title: 'Portraits', tags: 'Taking Images of People', year: '2024-2026', href: '#', images: [portrait1, portrait2, portrait3, portrait4, portrait5] }
    ],
    illustrations: [
      { title: 'Character designs', tags: 'Digital illustration', year: '2024-2026', href: '#', images: [illustration4, illustration5, illustration6, illustration7] },
      { title: 'Wings Of Prey', tags: 'Digital Illustration', year: '2025', href: '#', images: [illustration1, illustration2] },
      { title: 'Past Digital Drawings', tags: 'Digital Illustrations', year: '2022-2024', href: '#', images: [illustration3] },
      { title: 'Different media', tags: 'Pencil art, Watercolor, etc.', year: '2023-2026', href: '#', images: [differentMedias] }
    ],
    projects: [
      { title: 'Event Poster Design', tags: 'Designing for an event', year: '2026', href: '#', images: [posterDesign1, posterdesign2, posterdesign3, posterdesign4] },
      { title: 'Interactive Book Design', tags: 'Interactive Book PDF', year: '2025', href: '/G11_Jonathan-Farrel-Wijaya-Interactive-PDF.pdf', images: [gameTherapyCover] },
      { title: 'HWA TAI Packaging', tags: 'Packaging Design', year: '2025', href: '#', images: [hwaTaiPackaging1, hwaTaiPackaging2] },
      { title: 'UNIQLO PACKAGING\n& POP DESIGN', tags: 'Packaging Design', year: '2025', href: '#', images: [uniqloPackaging1, uniqloPackaging2] },
      {
        title: 'Branding Project',
        tags: 'Collaborating with an interior design student to help create their brand',
        year: '2023',
        href: '#',
        images: [apologue1, apologue2, apologue3, apologue4, apologue5]
      }
    ],
    otherWorks: []
  },
  contact: {
    title: 'Let\u2019s work together',
    workContact: { label: 'Work Contact', phone: '+60 1115676607' },
    socials: [
      { label: 'Instagram', href: 'https://www.instagram.com/jonath._.n?gwpx=MW0wYmxjcTRjejMwaw==' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jonathan-farrel-wijaya-545520411/' }
    ]
  }
};

/* ---- PALETTES (blue is the default; green and B&W are Settings options) ---- */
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
