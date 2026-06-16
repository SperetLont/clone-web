export const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICES = [
  {
    title: ['Brand', 'Identity'],
    image: '/images/service-identity.webp',
    blurb: 'Logos, systems, and visual languages that make a brand instantly recognizable.',
  },
  {
    title: ['Brand', 'Strategy'],
    image: '/images/service-strategy.webp',
    blurb: 'Positioning, messaging, and roadmaps that give every decision a clear direction.',
  },
  {
    title: ['Creative', 'Direction'],
    image: '/images/service-direction.webp',
    blurb: 'Art direction and storytelling that turn ideas into unforgettable experiences.',
  },
]

export type Work = {
  title: string
  date: string
  category: string
  blurb: string
  main: string
  thumbs: [string, string]
}

export const WORKS: Work[] = [
  {
    title: 'Velocity Motors',
    date: 'Jun 2024',
    category: 'PACKAGING',
    blurb: 'A high-performance brand crafted for a new era of electric sports cars, fast and emotionally charged.',
    main: '/images/work-velocity.webp',
    thumbs: ['/images/work-velocity-2.webp', '/images/work-velocity-3.webp'],
  },
  {
    title: 'Lumen Atelier',
    date: 'Feb 2025',
    category: 'BRANDING',
    blurb: 'An immersive light-driven identity blending art, motion, and atmosphere into a single living system.',
    main: '/images/work-lumen.webp',
    thumbs: ['/images/work-lumen-2.webp', '/images/work-lumen-3.webp'],
  },
  {
    title: 'Nimble Apparel',
    date: 'Aug 2024',
    category: 'ILLUSTRATION',
    blurb: 'A bold, expressive wardrobe brand built around movement, texture, and confident everyday style.',
    main: '/images/work-nimble.webp',
    thumbs: ['/images/work-nimble-2.webp', '/images/work-nimble-3.webp'],
  },
]

export const PRICING = {
  monthly: [
    {
      name: 'Starter',
      blurb: 'Perfect for small teams exploring creative and general support.',
      price: 999,
      features: ['1 active project', 'Brand identity basics', 'Source files included', '48h average delivery'],
      featured: false,
    },
    {
      name: 'Studio',
      blurb: 'Designed for growing brands that need consistent creative output.',
      price: 1999,
      features: ['3 active projects', 'Full brand system', 'Strategy & art direction', 'Priority 24h delivery'],
      featured: true,
    },
    {
      name: 'Agency',
      blurb: 'End-to-end creative partnership for scaling businesses.',
      price: 2999,
      features: ['Unlimited projects', 'Dedicated creative lead', 'Campaigns & motion', 'Same-day priority support'],
      featured: false,
    },
  ],
}

export type Post = {
  title: string
  category: string
  read: string
  image: string
}

export const POSTS: Post[] = [
  {
    title: 'Designing motion that makes a brand feel alive',
    category: 'DESIGN',
    read: '5 min read',
    image: '/images/blog-1.webp',
  },
  {
    title: 'The quiet power of restraint in visual identity',
    category: 'BRANDING',
    read: '4 min read',
    image: '/images/blog-2.webp',
  },
  {
    title: 'Light, mood, and emotion in commercial imagery',
    category: 'CREATIVE',
    read: '6 min read',
    image: '/images/blog-3.webp',
  },
]

export const TESTIMONIAL = {
  brand: 'StyleStack',
  quote:
    'Damas elevated our brand far beyond expectations. The campaign they crafted felt authentic, fresh, and exactly what our audience needed.',
  name: 'Yakoub Kashmiri',
  role: 'Marketing Director',
  image: '/images/testimonial.webp',
}
