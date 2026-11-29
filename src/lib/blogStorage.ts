export type BlogCategory =
  | 'Dog Behavior'
  | 'Cat Care'
  | 'Pet Naming'
  | 'Pet Science'
  | 'Training & Tips';

export interface BlogSection {
  id: string;
  number?: number;
  heading: string;
  content: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  coverImageAlt: string;
  intro: string;
  sectionGroupTitle?: string;
  sections: BlogSection[];
  takeaway?: string;
  sourceNote?: string;
  tags: string[];
  featured?: boolean;
  isUserAdded?: boolean;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Dog Behavior',
  'Cat Care',
  'Pet Naming',
  'Pet Science',
  'Training & Tips',
];

const STORAGE_KEY = 'nameforpet_blogs_v1';

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog-dog-loves-you-8-signs',
    slug: '8-ways-your-dog-says-youre-my-person',
    title: 'Loves You, or Just Your Snacks? 8 Ways Your Dog Says "You\'re My Person"',
    excerpt:
      'Many owners secretly wonder whether their dog is sincerely attached or simply running a very effective treat-collection scheme. Science and everyday dog behavior point to one comforting answer: the bond is real.',
    category: 'Dog Behavior',
    author: 'NameForPet Editorial',
    publishedAt: '2026-11-29',
    readTime: '5 min read',
    coverImage: '/blog/dog-greeting-hero.jpg',
    coverImageAlt: 'Happy golden retriever greeting its owner joyfully at the door in warm morning sunlight',
    intro:
      'Yes, your dog loves you, and the evidence goes well beyond tail wags. Many owners secretly wonder whether their dog is sincerely attached or simply running a very effective treat-collection scheme. Science and everyday dog behavior both point to the same comforting answer: the bond is real.',
    sectionGroupTitle: '8 signs your dog is devoted to you',
    sections: [
      {
        id: 'sec-1',
        number: 1,
        heading: 'Your arrival is the highlight of their day',
        content:
          'The door opens and your dog erupts: jumping, wiggling, licking, tail spinning. That reaction shows how much they missed you, and it often happens no matter how short your absence was.',
        image: '/blog/dog-greeting-hero.jpg',
        imageAlt: 'Excited golden retriever greeting owner at home entryway',
        imageCaption: 'Even a quick trip to the mailbox can trigger a full hero\'s welcome.',
      },
      {
        id: 'sec-2',
        number: 2,
        heading: 'They crave closeness',
        content:
          'A gentle nudge, a snuggle on the sofa, or leaning their weight against your leg are all ways of saying "I want to be near you." Let them set the pace, though. Many dogs don\'t enjoy being squeezed in a tight hug, so offer affection in a way that keeps them comfortable.',
      },
      {
        id: 'sec-3',
        number: 3,
        heading: 'They choose to sleep near you',
        content:
          'In nature, dogs rest in groups and stay alert to danger even in their sleep. If yours curls up next to you or insists on sleeping in your room, they are telling you that they feel protected around you.',
        image: '/blog/dog-sleeping-closeness.jpg',
        imageAlt: 'Dog curled up peacefully sleeping beside its owner on a cozy linen sofa',
        imageCaption: 'Sleeping right beside you is one of the deepest signs of canine trust.',
      },
      {
        id: 'sec-4',
        number: 4,
        heading: 'They hold your gaze softly',
        content:
          'Among wild canines, a hard, direct stare is a challenge. A dog who looks into your eyes with a relaxed face and normal-sized pupils is doing the opposite: expressing trust and affection.',
      },
      {
        id: 'sec-5',
        number: 5,
        heading: 'They keep tabs on you',
        content:
          'One dog drops by for a quick hello and wanders off again. Another follows you to the kitchen, the sofa and even the bathroom door. Either way, they are keeping you in sight because you matter to them.',
      },
      {
        id: 'sec-6',
        number: 6,
        heading: 'They lick you',
        content:
          'Licking can mean several things, but usually it\'s friendly. Your dog may be asking for attention, inviting you to play, or sealing a cuddle with a little kiss.',
      },
      {
        id: 'sec-7',
        number: 7,
        heading: 'They hand over their toys',
        content:
          'Sometimes a toy is just bait to start a game. But when your dog carries a favorite to you and drops it at your feet, it\'s closer to a present. They are sharing their most valued belongings with someone they care about.',
        image: '/blog/dog-bringing-toy.jpg',
        imageAlt: 'Affectionate dog holding its favorite plush toy in its mouth to offer to its owner',
        imageCaption: 'Offering a prized toy is your dog\'s way of sharing their favorite treasure with you.',
      },
      {
        id: 'sec-8',
        number: 8,
        heading: 'Dinner comes first, and then it\'s you',
        content:
          'A dog who adores you will put you ahead of nearly everything. Food is the one rival. A full bowl can briefly win their full attention, and that\'s perfectly normal.',
      },
      {
        id: 'sec-9',
        heading: 'What research says about the bond',
        content:
          'Scientists have scanned the brains of trained dogs while presenting different smells. The dogs reacted more strongly to the scent of their own person than to any other smell, even food. Other findings suggest that some dogs value praise as much as treats, and a few even prefer it.\n\nBrain studies also show that dogs respond strongly to cheerful sounds such as praise, and that their brains process voices in ways that resemble ours. Dogs are tuned in to the tone of our voices and our moods, which helps explain why they became such close companions to people.',
      },
    ],
    takeaway:
      'You don\'t need to see all eight signs. Dogs show love in their own style, and even a few of these behaviors mean you\'re important to them. Next time doubt creeps in, look at how your dog greets you, where they sleep and what they bring you. The answer is usually right there.',
    sourceNote:
      'Based on the points in WebMD\'s article "How to Tell if Your Dog Loves You" (medically reviewed by Amy Flowers, DVM).',
    tags: ['Dog Behavior', 'Canine Bond', 'Dog Love Signs', 'Pet Science'],
    featured: true,
    isUserAdded: false,
  },
];

export function slugifyBlogTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `blog-${Date.now()}`;
}

export function getLocalBlogs(): BlogPost[] {
  if (typeof window === 'undefined') return INITIAL_BLOGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_BLOGS;
    const saved: BlogPost[] = JSON.parse(raw);
    const map = new Map<string, BlogPost>();
    for (const b of saved) {
      map.set(b.slug, b);
    }
    for (const b of INITIAL_BLOGS) {
      if (!map.has(b.slug)) {
        map.set(b.slug, b);
      }
    }
    return Array.from(map.values()).sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  } catch {
    return INITIAL_BLOGS;
  }
}

export function saveBlogLocally(post: BlogPost): BlogPost[] {
  if (typeof window === 'undefined') return INITIAL_BLOGS;
  try {
    const existing = getLocalBlogs();
    const filtered = existing.filter((b) => b.id !== post.id && b.slug !== post.slug);
    const updated = [{ ...post, isUserAdded: true }, ...filtered];
    const userOnly = updated.filter((b) => b.isUserAdded);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
    return updated;
  } catch {
    return INITIAL_BLOGS;
  }
}

export function deleteBlogLocally(idOrSlug: string): BlogPost[] {
  if (typeof window === 'undefined') return INITIAL_BLOGS;
  try {
    const existing = getLocalBlogs();
    const updated = existing.filter((b) => b.id !== idOrSlug && b.slug !== idOrSlug);
    const userOnly = updated.filter((b) => b.isUserAdded);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
    return updated;
  } catch {
    return INITIAL_BLOGS;
  }
}

export async function fetchAllBlogs(): Promise<BlogPost[]> {
  const local = getLocalBlogs();
  try {
    const res = await fetch('/api/blogs', { cache: 'no-store' });
    if (!res.ok) return local;
    const data = await res.json();
    if (data?.success && Array.isArray(data.blogs)) {
      const map = new Map<string, BlogPost>();
      for (const b of data.blogs as BlogPost[]) {
        map.set(b.slug, b);
      }
      for (const b of local) {
        if (!map.has(b.slug)) {
          map.set(b.slug, b);
        }
      }
      return Array.from(map.values()).sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }
  } catch {
    // Fallback gracefully to local + built-in blogs
  }
  return local;
}
