// Public reading list. A new file in the repository is never published implicitly.
export const sections = ['fashion', 'hair', 'style', 'practice', 'library'] as const;
export type Section = (typeof sections)[number];

export const catalog: Record<Section, Record<string, string>> = {
  fashion: {
    'fashion/visual-balance': 'Reading a silhouette',
    'fashion/lab': 'Outfit comparison lab',
    'fashion/garments': 'A field guide to garment construction',
    'fashion/shoes': 'Five shoe shapes and how to wear them',
    'fashion/occasions': 'Dressing for six occasions',
    'fashion/outfit-basics': 'Two outfits from one pair of trousers',
    'fashion/fit-and-proportions': 'Fit and proportions',
    'fashion/colors-and-fabrics': 'Comparing colors and fabrics',
    'fashion/wardrobe-planning': 'What belongs in your wardrobe?',
    'fashion/accessories': 'Glasses, hats, watches and bags',
  },
  hair: {
    'hair/grooming': 'A practical grooming routine',
    'hair/fundamentals': 'Reading the shape of a haircut',
    'hair/hairstyles': 'How to compare hairstyles',
    'hair/glossary': "Men's haircut glossary: 30 terms",
    'hair/trials': 'Hair, cut and styling trials',
    'hair/barber-brief': 'What to ask your barber',
    'hair/daily-styling': 'Recreating a haircut at home',
    'hair/styling-tools': 'Choosing a styling iron',
    'hair/styling-products': 'Clay, wax, pomade, powder or spray?',
    'hair/hair-care': 'Caring for oily roots and dry ends',
    'hair/trial-plans': 'Three haircuts to try',
    'hair/tutorial-claims': 'Checking two haircut tutorials',
  },
  style: {
    'docs/atlas': 'Visual guide',
    'fashion/style-lineage': 'From campus to street',
    'fashion/style-cases': 'Four ways to build a silhouette',
    'fashion/styles-and-culture': 'Style, culture and personal preference',
  },
  practice: {
    'docs/journal': 'The private journal',
    'docs/start-here': 'Where to start',
    'experiments/README': 'Practice templates',
    'templates/outfit': 'Compare two outfits',
    'templates/swatch': 'Fabric sample record',
    'templates/wardrobe': 'Wardrobe inventory',
    'templates/purchase': 'Review a purchase',
    'templates/haircut': 'Haircut journal',
    'templates/styling': 'Compare styling routines',
    'templates/research-note': 'Research notebook',
    'docs/privacy': 'Public notes and private records',
  },
  library: {
    'references/buying': 'Comparing products and sellers',
    'references/books': 'Reading list',
    'references/resources': 'Courses, research and guidelines',
    'references/products': 'Product claims and labels',
    'references/pending': 'Sources awaiting verification',
    'references/chat-recommendations': 'Original reading recommendations',
    'docs/method': 'How we record evidence',
    CONTRIBUTING: 'Contributing',
    'docs/site': 'Building the site',
  },
};

export const bilingual = [
  'hair/trials',
  'templates/swatch',
  'fashion/lab',
  'hair/glossary',
  'docs/atlas',
  'docs/journal',
  'experiments/README',
  'docs/privacy',
  'CONTRIBUTING',
  'docs/site',
];
export const slug = (id: string) => id.toLowerCase().replace('/readme', '/index-guide');
