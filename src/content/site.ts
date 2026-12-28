/** Site-wide details. Edit this file to change contact info, navigation or the domain. */
export const site = {
  /** DEMO: replace with the real domain before going live (used for SEO and the sitemap). */
  url: 'https://example.com',
  name: 'Jibon Ahmed',
  role: 'Graphic designer',
  location: 'Dhaka, Bangladesh',
  availability: 'Available for freelance and full-time work',
  description:
    'Jibon Ahmed is a graphic designer in Dhaka making social media posts, packaging, labels, logos and motion graphics in Bangla and English.',
  email: 'jibonj236@gmail.com',
  phone: '+880 1842-061411',
  whatsapp: 'https://wa.me/8801842061411',
  behance: 'https://www.behance.net/jibon_ahmed',
  facebook: 'https://www.facebook.com/jibon.236/',
} as const

export const nav = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Freebies', to: '/freebies' },
  { label: 'Contact', to: '/contact' },
] as const
