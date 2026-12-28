/**
 * Projects, in display order.
 * Titles, images and links come from Jibon's Behance profile.
 * DEMO: every `summary` and `brief` is written from what the artwork shows. Replace with the real story.
 */
export const categories = {
  social: { label: 'Social posts', tint: '#dfe8ff', ink: '#27419b', blurb: 'Ads, offers and carousels that hold up at thumb size.' },
  packaging: { label: 'Packaging', tint: '#ffe9ae', ink: '#6b4300', blurb: 'Pouches and boxes, from flat artwork to mockup.' },
  labels: { label: 'Labels', tint: '#ffdccb', ink: '#8a3208', blurb: 'Jar and bottle labels in clear, readable Bangla.' },
  logos: { label: 'Logos', tint: '#d3f1de', ink: '#14603a', blurb: 'Brand marks and Bangla lettering.' },
  motion: { label: 'Motion', tint: '#f7d9f0', ink: '#7c1b67', blurb: 'Animated graphics cut in Premiere Pro and After Effects.' },
} as const

export type CategoryId = keyof typeof categories

export interface Project {
  slug: string
  title: string
  category: CategoryId
  /** File name in assets-src/, without the extension. */
  cover: string
  coverAlt: string
  gallery: { image: string; alt: string }[]
  summary: string
  brief: string
  behance: string
  /** Shown on the home page. */
  featured?: boolean
}

const b = (path: string) => `https://www.behance.net/gallery/${path}`

export const projects: Project[] = [
  {
    slug: 'quickmart-delivery-post',
    title: 'QuickMart delivery post',
    category: 'social',
    cover: 'ecommerce',
    coverAlt: 'QuickMart post with a delivery rider on a yellow scooter leaving a phone screen',
    gallery: [],
    summary: 'A delivery rider bursts out of the phone: the whole offer in one picture.',
    brief: 'The headline promises your product at your door in one click. The scooter leaving the phone says the same thing without words.',
    behance: b('260474389/E-commerce-post-design-Bangla-post-design'),
    featured: true,
  },
  {
    slug: 'butterfly-food-house-logo',
    title: 'Butterfly Food House logo',
    category: 'logos',
    cover: 'butterfly',
    coverAlt: 'Butterfly Food House logo in red, yellow and blue, with one-colour versions below',
    gallery: [
      { image: 'butterfly-3', alt: 'A printed sheet of Butterfly stickers held in front of the design on screen' },
      { image: 'butterfly-2', alt: 'Sticker sheet with twelve Butterfly logos' },
    ],
    summary: 'A restaurant mark that works in full colour, one colour and as a sticker.',
    brief: 'The wings frame the restaurant name inside a round plate. One-colour versions keep it usable on bags, stickers and signs.',
    behance: b('247421273/Restaurant-logo-design-Food-brand-logo'),
    featured: true,
  },
  {
    slug: 'growth-skool-posts',
    title: 'Growth Skool posts',
    category: 'social',
    cover: 'growth',
    coverAlt: 'A slanted wall of green Growth Skool posts with a robot in a suit',
    gallery: [
      { image: 'growth-1', alt: 'Growth Skool carousel opening slide in Bangla' },
      { image: 'growth-2', alt: 'Growth Skool slide titled Why uniqueness wins, with chess pieces' },
      { image: 'growth-3', alt: 'Growth Skool slide in Bangla on using AI in business' },
    ],
    summary: 'Carousels for an ed-tech brand, built on one grid and one green.',
    brief: 'The series explains business ideas in Bangla, one thought to a slide. A pale grid, dark green type and glassy 3D shapes tie every slide together.',
    behance: b('254193739/Growth-Skool-branding'),
    featured: true,
  },
  {
    slug: 'potato-chips-packaging',
    title: 'Potato chips packaging',
    category: 'packaging',
    cover: 'chips',
    coverAlt: 'Two green potato chips pouches with yellow lettering and a potato illustration',
    gallery: [
      { image: 'chips-2', alt: 'Flat chips pouch artwork with width and height marked in inches' },
      { image: 'chips-3', alt: 'Print-ready front and back of the chips pouch' },
    ],
    summary: 'A green pouch with lettering you can read from the end of the aisle.',
    brief: 'The pack had to be easy to spot on a crowded shelf. Large yellow lettering carries the name, the potato shows what is inside, and the back keeps the nutrition table and barcode tidy.',
    behance: b('247419177/Chips-packaging-design-Bangla-packaging'),
    featured: true,
  },
  {
    slug: 'lachcha-semai-box',
    title: 'Lachcha semai box',
    category: 'packaging',
    cover: 'semai',
    coverAlt: 'A red semai box with gold lanterns and a bowl of semai on the front',
    gallery: [],
    summary: 'A festive red box with lanterns, gold lettering and a full bowl.',
    brief: 'Semai belongs to Eid, so the box uses lanterns and gold patterns on red. The bowl takes the lower half because it is what people look for first.',
    behance: b('247422007/Semai-packaging-design-Bangla-packaging'),
    featured: true,
  },
  {
    slug: 'panjabi-social-posts',
    title: 'Panjabi social posts',
    category: 'social',
    cover: 'panjabi',
    coverAlt: 'A slanted wall of Panjabi fashion posts in purple, teal and cream',
    gallery: [
      { image: 'panjabi-2', alt: 'Four Panjabi posts laid out in a square grid' },
      { image: 'panjabi-3', alt: 'The purple Panjabi post beside its preview on a phone' },
    ],
    summary: 'A set of fashion posts where each colour of Panjabi sets the mood.',
    brief: 'Each post takes its background from the garment, so the feed changes colour while the layout stays familiar. The word Panjabi sits large behind the model.',
    behance: b('260474363/Panjabi-social-media-post-design-Bangla-post-design'),
    featured: true,
  },
  {
    slug: 'curry-masala-label',
    title: 'Curry masala label',
    category: 'labels',
    cover: 'curry',
    coverAlt: 'A clear jar of curry masala with a white and brown label',
    gallery: [],
    summary: 'A clean white label that lets the colour of the spice do the selling.',
    brief: 'The jar is clear, so the label leaves room for the masala itself. A dark brown panel holds the name in Bangla.',
    behance: b('260473815/Curry-Masala-label-design-Bangla-label-design-(COPY)'),
  },
  {
    slug: 'tirtho-creation-logo',
    title: 'Tirtho Creation lettering',
    category: 'logos',
    cover: 'typography',
    coverAlt: 'Bangla lettering logo in orange and blue for a design and printing shop',
    gallery: [],
    summary: 'Custom Bangla lettering for a design and printing shop.',
    brief: 'Two words, two colours. The strokes are drawn to share one weight, and small cuts give the letters a tool-made edge.',
    behance: b('247422311/Bangla-typography-logo-design-Typography-Logo'),
  },
  {
    slug: 'motion-graphics-reel',
    title: 'Bangla motion graphics',
    category: 'motion',
    cover: 'motion',
    coverAlt: 'Motion graphics title card with Premiere Pro, Illustrator, Photoshop and After Effects icons',
    gallery: [],
    summary: 'A motion graphics edit in Bangla. Watch it on Behance.',
    brief: 'Type and graphics are designed in Illustrator and Photoshop, then animated and cut in After Effects and Premiere Pro.',
    behance: b('247425037/Motion-graphic-edit-Bangla-motion-graphics'),
  },
  {
    slug: 'mustard-oil-label',
    title: 'Mustard oil label',
    category: 'labels',
    cover: 'mustard',
    coverAlt: 'A large bottle of mustard oil with a green label, next to the flat label',
    gallery: [],
    summary: 'A green label with a golden drop, made for a large bottle.',
    brief: 'The drop of oil sits at the centre so the product reads at a glance. Green and yellow echo the mustard field.',
    behance: b('247352499/Mustard-oil-bottle-label-design-Bangla-label-design'),
  },
  {
    slug: 'womens-day-post',
    title: "Women's Day post",
    category: 'social',
    cover: 'womens',
    coverAlt: "Women's Day post with a teal ribbon shaped into the number eight",
    gallery: [],
    summary: 'A ribbon folds into an eight for the eighth of March.',
    brief: 'The number carries the date and frames the portraits inside it. Teal against magenta keeps the ribbon in front.',
    behance: b('247420237/Womens-Day-social-media-post-design-Bangla-pst-dsgn'),
  },
  {
    slug: 'cake-box-packaging',
    title: 'Cake box packaging',
    category: 'packaging',
    cover: 'cake',
    coverAlt: 'An open and a closed red cake box with a round window',
    gallery: [],
    summary: 'A red cake box with a window, so the cake shows before it opens.',
    brief: 'The lid folds over a clear window. Line patterns run across the panels and meet at the folds.',
    behance: b('247355027/Cake-box-packaging-design-Bangla-packaging'),
  },
]

export const featured = projects.filter((p) => p.featured)
export const findProject = (slug?: string) => projects.find((p) => p.slug === slug)
