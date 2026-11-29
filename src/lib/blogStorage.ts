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
  {
    id: 'blog-why-cats-love-small-boxes',
    slug: 'why-cats-love-sleeping-in-small-boxes',
    title: 'Why Do Cats Love Sleeping in Small Boxes? The Science Behind One of the Internet\'s Favorite Cat Habits',
    excerpt:
      'You bought an expensive cat bed. Your cat chose the cardboard box it came in. Here is what science says is really going on — from stress relief to ancient instincts to surprising optical illusions.',
    category: 'Cat Care',
    author: 'NameForPet Editorial',
    publishedAt: '2026-11-29',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1000&q=80',
    coverImageAlt: 'Fluffy tabby cat sitting smugly inside a cardboard delivery box',
    intro:
      'Every cat owner knows the scene: a delivery arrives, the box hits the floor, and within seconds there is a cat inside it, looking smug. It is not random. Researchers have found several good reasons, and they overlap in a surprisingly neat way.',
    sectionGroupTitle: 'Why cats and boxes are inseparable',
    sections: [
      {
        id: 'sec-quick-facts',
        heading: 'Quick Facts',
        content:
          "• A cat's comfortable \"thermoneutral\" zone is about 86–97 °F (30–36 °C) — warmer than most homes.\n• In a Utrecht University shelter study, cats with a hiding box were already less stressed by day 3.\n• In the \"If I Fits I Sits\" citizen-science study, 30 cats completed the experiment (out of 561 interested owners).",
      },
      {
        id: 'sec-1',
        number: 1,
        heading: 'A Box Is a Stress-Relief Room',
        content:
          'The strongest evidence comes from the Netherlands. Veterinary scientist Claudia Vinke and colleagues at Utrecht University split newly arrived shelter cats into two groups: one got a hiding box, the other did not. Their behavior was scored over two weeks using a cat stress scale.\n\nBy day three, the cats with boxes were measurably calmer, and their stress scores varied less. Cats without boxes sometimes did fine, but others showed much higher stress. By day 14 the no-box cats had mostly caught up, which suggests boxes help most during the scary first days in a new place. The study appeared in Applied Animal Behaviour Science.\n\nTakeaway: a box gives a cat control. They decide when to hide, when to peek out, and when to rejoin the world.',
        image: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=80',
        imageAlt: 'Calm ginger cat peeking out from inside a cozy cardboard box',
        imageCaption: 'Having a hideout to retreat to measurably lowers stress in shelter cats within days.',
      },
      {
        id: 'sec-2',
        number: 2,
        heading: 'Ancient Instincts: Predator and Prey',
        content:
          'Your cat is a skilled hunter, but also small enough to be hunted. Wild cats rest in tight, enclosed spots where nothing can approach from behind. A box with walls on every side recreates that safety. From inside, a cat can watch the room, stay hidden, and pounce when something interesting walks by. Think of it as a tiny, portable ambush hideout.',
      },
      {
        id: 'sec-3',
        number: 3,
        heading: 'Boxes Are Warm',
        content:
          'Cats are most comfortable at roughly 86–97 °F (30–36 °C). Curling up in a snug cardboard box traps body heat, and cardboard is a decent insulator. That is also why cats often ignore plastic tubs but adore a cardboard box, and why they flock to sunny spots and baskets of warm laundry.',
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80',
        imageAlt: 'Sleek black cat curled tightly into a small warm cardboard box',
        imageCaption: 'Cardboard insulates surprisingly well — perfect for a species that craves warmth.',
      },
      {
        id: 'sec-4',
        number: 4,
        heading: 'If It Looks Like a Box, a Cat Will Sit In It',
        content:
          'In a quirky citizen-science study titled "If I Fits I Sits," researchers at Hunter College tested whether cats would sit inside an optical illusion: a square that is not really drawn, only implied by corner shapes (a Kanizsa square). Cats chose these illusory squares about as often as real squares. Only 30 cats completed the study, so the sample is small, but it hints that cats really are drawn to the idea of an enclosed space.\n\nThat also explains the viral squares of tape on the floor.',
      },
      {
        id: 'sec-comparison',
        heading: 'Quick Comparison',
        content:
          "Stress relief — Calm, control, privacy — Strong (controlled shelter study)\nSafety instinct — Protected back and sides — Widely accepted, mostly observational\nWarmth — Heat retention — Solid physiology\nIllusion pull — Irresistible \"enclosed\" shape — Interesting, small sample",
      },
      {
        id: 'sec-faq',
        heading: 'Curious Questions, Answered',
        content:
          "Q: Why does my cat pick the box over the expensive bed?\nA: Boxes are snugger, warmer, and have walls to hide behind. Many beds are open and bulky, so they do not give the same sense of enclosure.\n\nQ: Is a cat hiding in a box always stressed?\nA: No. Many relaxed cats love boxes simply for comfort and privacy. But a cat that suddenly hides far more than usual, or stops eating, deserves a vet check.\n\nQ: Does size matter?\nA: Yes. The box should be just big enough for your cat to turn around and curl up. Snug beats spacious.\n\nQ: Do big cats do it too?\nA: Zoos often give lions and tigers cardboard boxes as enrichment, and they happily play in them. Boxes are a feline thing, big or small.",
      },
      {
        id: 'sec-tips',
        heading: 'How to Make the Perfect Cat Box',
        content:
          "1. Pick a sturdy cardboard box just a bit bigger than your cat when curled up.\n2. Cut a doorway or two so they can see out and escape easily.\n3. Add a soft blanket or old T-shirt for warmth and a familiar scent.\n4. Place it somewhere calm but not isolated, such as a corner of the living room.\n5. Keep a few boxes around and rotate them to keep things interesting.\n6. Remove tape, staples, and plastic bits, and avoid boxes with strong chemical smells.",
        image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=900&q=80',
        imageAlt: 'Cozy orange tabby cat snuggled perfectly inside a custom cat box with a soft blanket',
        imageCaption: 'A snug box with a soft blanket and familiar scent is the ultimate cat comfort zone.',
      },
    ],
    takeaway:
      'Cats love small boxes because they offer safety, warmth, and control all at once — and their brains seem happy to treat even a drawn square as a hideout. Next time your cat squeezes into something that is clearly too small, you will know it is not silly. It is smart cat engineering.',
    sourceNote:
      'Sources: Vinke et al., Utrecht University, Applied Animal Behaviour Science (2014); thermoneutral zone per U.S. National Research Council via ZME Science; "If I Fits I Sits" (Hunter College) via Discover Magazine and PBS NewsHour. This article is general information, not veterinary advice.',
    tags: ['Cat Behavior', 'Cat Care', 'Cat Science', 'Feline Instincts', 'Cat Box'],
    featured: false,
    isUserAdded: false,
  },
  {
    id: 'blog-does-your-dog-really-love-you',
    slug: 'does-your-dog-really-love-you-heres-how-to-know',
    title: "Does Your Dog Really Love You? Here's How to Know",
    excerpt:
      "If you've ever looked at your dog and wondered whether you're their favorite person or just the one who fills the food bowl, here are 9 science-backed signs your dog truly loves you.",
    category: 'Pet Science',
    author: 'NameForPet Editorial',
    publishedAt: '2026-11-29',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80',
    coverImageAlt: 'Sweet golden-brown dog looking softly into its owner eyes with raised puppy-eyes eyebrows',
    intro:
      "Short answer: very likely, yes. If you've ever looked at your dog and wondered whether you're their favorite person or just the one who fills the food bowl, you're in good company. Almost every dog owner asks this at some point. The good news is that your dog has probably been telling you the answer all along, in a language you can learn to read.",
    sectionGroupTitle: 'Science & 9 signs your dog loves you',
    sections: [
      {
        id: 'sec-science',
        heading: 'First, what does science say?',
        content:
          "Dogs may not feel love in exactly the way people do, but research suggests their bodies respond to us in a similar way. When you cuddle, talk to, or gaze at your dog, both of you get a boost of oxytocin, the hormone linked to bonding and trust. Their brain's reward system also lights up through dopamine, which is part of why time with you feels so good to them.\n\nIn other words, the bond isn't just in your imagination. It's measurable.",
      },
      {
        id: 'sec-1',
        number: 1,
        heading: 'Their tail says it first',
        content:
          "A relaxed, gently wagging tail held at a comfortable height usually means a happy dog. If the wag gets so big that their whole back end joins in, you're getting the full welcome.",
      },
      {
        id: 'sec-2',
        number: 2,
        heading: 'They look into your eyes',
        content:
          "Soft, relaxed eye contact is something dogs developed especially for living with humans. Wolves tend to treat a stare as a challenge, but your dog uses a calm gaze to connect. Bonus: those quiet moments trigger oxytocin in both of you, so you're strengthening your bond just by looking at each other.",
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80',
        imageAlt: 'Dog holding soft, loving eye contact with raised eyebrows',
        imageCaption: 'Quiet eye contact releases oxytocin — the bonding hormone — in both you and your dog.',
      },
      {
        id: 'sec-3',
        number: 3,
        heading: 'They celebrate your return',
        content:
          "Whether you were gone eight hours or eight minutes, your dog acts like the best thing in the world just walked in. That joy is about you, not just walks or treats. (If your dog seems panicky rather than happy when you leave and return, they may have separation anxiety, so keep your own comings and goings low-key and talk to your vet.)",
        image: '/blog/dog-greeting-hero.jpg',
        imageAlt: 'Joyful dog welcoming its owner home at the entryway',
        imageCaption: 'Whether you were gone eight hours or eight minutes, your return is pure celebration.',
      },
      {
        id: 'sec-4',
        number: 4,
        heading: 'They lick you',
        content:
          "Licking is learned in puppyhood, when pups lick their mother and littermates to show closeness. When your dog licks your hand or face, they're treating you like family.",
      },
      {
        id: 'sec-5',
        number: 5,
        heading: 'They bring you toys',
        content:
          "A slobbery ball dropped in your lap is a gift. Your dog is sharing their most prized possession and inviting you to play. Say yes when you can, since play is good exercise and a great bonding session. Not sure what they like? Try a mix of squeaky, rope, crinkly, and chew toys and see which one they go for.",
        image: '/blog/dog-bringing-toy.jpg',
        imageAlt: 'Dog gently holding a plush toy in its mouth as a gift',
        imageCaption: 'Sharing a favorite toy is both a present and an invitation to bond through play.',
      },
      {
        id: 'sec-6',
        number: 6,
        heading: 'They do the "puppy eyes" eyebrow lift',
        content:
          "Dogs make more facial expressions when someone is watching them, which suggests they do it to communicate. Raising the inner eyebrows makes their eyes look bigger and more baby-like, and researchers believe it tugs at our caring instincts. Yes, your dog may be working you a little, and it's adorable.",
      },
      {
        id: 'sec-7',
        number: 7,
        heading: 'They follow you from room to room',
        content:
          "If you can't go to the kitchen or bathroom without company, that's a sign you're their favorite person. If it starts to feel like too much, give them something to do, like a puzzle toy, so they can enjoy their own company too.",
      },
      {
        id: 'sec-8',
        number: 8,
        heading: 'They sleep close to you',
        content:
          "Sleeping is when animals are most vulnerable, so choosing to snooze beside you shows deep trust. Studies suggest dogs with a secure bond to their owners actually sleep better when nearby. It's about safety and comfort, not just warmth.",
        image: '/blog/dog-sleeping-closeness.jpg',
        imageAlt: 'Dog sleeping peacefully curled up beside its owner on a sofa',
        imageCaption: 'Dogs with a secure bond actually sleep more deeply when resting beside you.',
      },
      {
        id: 'sec-9',
        number: 9,
        heading: 'They wiggle with excitement',
        content:
          "Dogs are honest about their feelings. A full-body wiggle means they're too happy to stay still because you're around.",
      },
      {
        id: 'sec-10',
        heading: 'So, is your dog a big fan of yours?',
        content:
          "You don't need to tick every box. Dogs show affection in different ways, and personality matters too. Some are cuddlers, some are playful, and some love you quietly from across the room. If your dog does even a few of these things regularly, you can relax: they love you.",
      },
      {
        id: 'sec-11',
        heading: 'How to show love back',
        content:
          "Dogs may not grasp the idea of \"I love you,\" but they understand what you do:\n\n• Give them a favorite treat or a new toy\n• Play a game they enjoy\n• Offer a good belly rub\n• Spend calm, focused time together",
        image: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=1000&q=80',
        imageAlt: 'Happy dog relaxing on a soft rug while getting a gentle belly rub from its owner',
        imageCaption: 'A gentle belly rub and focused, calm time together speak volumes in dog language.',
      },
    ],
    takeaway:
      "You don't need to see every sign on this list. Whether your dog greets you with a full-body wiggle, brings you a favorite toy, or simply curls up beside you to sleep, their love is real and backed by science.",
    sourceNote:
      'Based on the points from PetMD\'s article "Does My Dog Love Me?" (reviewed by Jennifer Coates, DVM).',
    tags: ['Dog Love', 'Oxytocin', 'Dog Behavior', 'Pet Science', 'Puppy Eyes'],
    featured: false,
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
