import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pet Blog – Dog Behavior, Cat Care & Naming Guides | NameForPet',
  description:
    'Read science-backed guides on dog behavior, cat body language, pet bonding, and creative pet naming tips from the NameForPet editorial team.',
  keywords: [
    'pet blog',
    'dog behavior articles',
    'how to tell if your dog loves you',
    'pet care guides',
    'pet naming tips',
    'dog bonding science',
    'cat care blog',
  ],
  alternates: {
    canonical: 'https://www.nameforpet.com/blog',
  },
  openGraph: {
    title: 'Pet Blog – Dog Behavior, Cat Care & Naming Guides | NameForPet',
    description:
      'Explore heartwarming, science-backed articles on pet behavior, bonding, and naming your furry companion.',
    url: 'https://www.nameforpet.com/blog',
    siteName: 'NameForPet',
    type: 'website',
    images: [
      {
        url: 'https://www.nameforpet.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'NameForPet Pet Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pet Blog – Dog Behavior, Cat Care & Naming Guides | NameForPet',
    description:
      'Science-backed guides on dog behavior, cat care, and pet naming from NameForPet.',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
