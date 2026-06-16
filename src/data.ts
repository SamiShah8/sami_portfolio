import { Project, CurationItem, BotanicalFlower } from './types';

export const portfolioProjects: Project[] = [
  {
    id: '1',
    title: 'The Silent Architecture',
    category: 'STUDIO & FORM',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    spanClass: 'md:col-span-7 h-[350px] md:h-[500px]',
    year: '2025',
    tag: 'Minimalism'
  },
  {
    id: '2',
    title: 'Wabi-Sabi Vessels',
    category: 'EDITORIAL BOTANICALS',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200&auto=format&fit=crop&q=80',
    spanClass: 'md:col-span-5 h-[350px] md:h-[500px]',
    year: '2026',
    tag: 'Tactile Warmth'
  },
  {
    id: '3',
    title: 'Whisper of Silk & Wood',
    category: 'INTERIOR SCULPTING',
    imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&auto=format&fit=crop&q=80',
    spanClass: 'md:col-span-5 h-[350px] md:h-[550px] md:mt-[-40px]',
    year: '2025',
    tag: 'Organic Lines'
  },
  {
    id: '4',
    title: 'The Solitary Witness',
    category: 'LANDSCAPE SOUL',
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200&auto=format&fit=crop&q=80',
    spanClass: 'md:col-span-7 h-[350px] md:h-[550px] md:mt-[-40px]',
    year: '2026',
    tag: 'Cinematic Dawn'
  }
];

export const curationItems: CurationItem[] = [
  {
    id: 'florals',
    title: 'FLORALS',
    description: 'Moody, asymmetrical botanical arrangements documenting the seasonal decay.',
    iconType: 'flower',
    detailedText: 'Every bloom contains its own clock. I select wild, expressive stems that refuse to conform to standard arrangements. In editorial work, florals serve as dynamic, living sculptures that bring high-fashion garments or architectural spaces to life.'
  },
  {
    id: 'frames',
    title: 'FRAMES',
    description: 'Monochromatic, deep-shadow framing inspired by traditional French cinema.',
    iconType: 'frame',
    detailedText: 'To frame is to omit. By relying on heavy negative space and natural directional sunlight, we create breathing room. The camera is not just a tool for capturing light, but an instrument for crafting silence.'
  },
  {
    id: 'strokes',
    title: 'STROKES',
    description: 'Tactile ink treatments and organic textures simulating textured deckled paper.',
    iconType: 'feather',
    detailedText: 'The marriage of high-end digital design with tactile heritage is the core of AURA. We incorporate handcrafted watercolor washes, raw charcoal strokes, and subtle noise grain overlays that mimic the rich feeling of 300gsm cold-press paper.'
  },
  {
    id: 'steeping',
    title: 'STEEPING',
    description: 'Slow-brewed loose tea rituals as a framework for creative contemplation.',
    iconType: 'cup',
    detailedText: 'Slow living is not a lack of momentum—it is deep presence. Steeping raw white tea before each design sprint allows the mind to settle. The steam rising is a subtle reminder that the best brand transformations occur in deliberate, quiet intervals.'
  }
];

export const editorialQuotes = {
  heroTagline: 'THE ART OF SLOW LIVING',
  heroMainTitle: 'In bloom,',
  heroItalicTitle: 'always.',
  pullQuote: '"Beauty isn\'t something we create; it\'s something we notice when we finally slow down."',
  biography: 'I am a curator of moments and a storyteller of the subtle. Based in the quiet corners of the world, I specialize in editorial photography and brand narratives that breathe. My work is a love letter to artisanal craftsmanship and the romantic minimalism of everyday life.',
  secondaryBio: 'Through AURA, I help slow-growth brands find their visual soul, blending modern digital precision with the tactile warmth of high-end print aesthetics.'
};

export const botanicalFlowers: BotanicalFlower[] = [
  {
    id: 'lavender',
    name: 'French Lavender',
    scientificName: 'Lavandula angustifolia',
    colorName: 'Royal Violet & Indigo',
    hex: '#8b5cf6',
    symbolism: 'Serenity, Devotion, & Deep Healing',
    description: 'Harvested from the high terrace slopes of Provence, these fragrant violet spikes embody calm, creative contemplation, and quiet endurance.',
    imageUrl: 'https://images.unsplash.com/photo-1528826722302-d40246f2d287?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'marigold',
    name: 'Sunset Marigold',
    scientificName: 'Tagetes erecta',
    colorName: 'Radiant Orange & Amber',
    hex: '#f97316',
    symbolism: 'Warmth, Sacred Devotion, & Pure Joy',
    description: 'Brimming with high-contrast fiery orange energy, the marigold represents the sun’s cycle, filling any silent space with creative passion and radiant warmth.',
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'crimson-rose',
    name: 'Crimson Rose',
    scientificName: 'Rosa rubiginosa',
    colorName: 'Luxurious Velvet Scarlet',
    hex: '#ef4444',
    symbolism: 'Immortal Love, Mystery, & Passion',
    description: 'A traditional botanical marvel with velvet-soft crimson petals. This scarlet flower inspires intense sentiment, delicate balance, and romantic precision.',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'mimosa',
    name: 'Golden Mimosa',
    scientificName: 'Acacia dealbata',
    colorName: 'Sunny Buttercup Gold',
    hex: '#eab308',
    symbolism: 'Sensitivity, Sweetness, & New Dawn',
    description: 'The golden globes of the mimosa flower bloom early to announce spring. They carry a joyful, sunny golden glow that brightens even the deepest dark corners.',
    imageUrl: 'https://images.unsplash.com/photo-1550951158-b6311cc20364?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'hydrangea',
    name: 'Azure Hydrangea',
    scientificName: 'Hydrangea macrophylla',
    colorName: 'Dreamy Cyan & Cobalt Blue',
    hex: '#06b6d4',
    symbolism: 'Sincere Gratitude & Deep Emotion',
    description: 'Grown in moisture-rich acidic soils to produce its deep signature cobalt blue. Symbolizing understanding, it offers a refreshing cool color spectrum to the digital soul.',
    imageUrl: 'https://images.unsplash.com/photo-1546842931-886c185b4c8c?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'cherry-blossom',
    name: 'Sakura Petal',
    scientificName: 'Prunus serrulata',
    colorName: 'Delicate Blushing Pink',
    hex: '#ec4899',
    symbolism: 'Transience, Grace, & Awakening Life',
    description: 'The poetic cherry blossom blooms in short, breathtaking bursts. Its soft blushing-pink hue reminds us to cherish the temporary beauty of every single fleeting moment.',
    imageUrl: 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?w=800&auto=format&fit=crop&q=80'
  }
];
