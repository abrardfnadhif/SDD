export interface Episode {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  publicationDate: string;
  duration: number;
  audioFile: string;
  coverImage: string;
  featured: boolean;
  showNotes?: string;
  category: string;
  tags?: string[];
  episodeNumber: number;
  season?: number;
  hosts: string[];
  guests?: string[];
  socialLinks?: {
    [key: string]: string;
  };
}

const episodes: Episode[] = [
  {
    id: 'ep001',
    slug: 'getting-started-with-podcasting',
    title: 'Getting Started with Podcasting',
    description:
      'Learn the basics of starting your own podcast with minimal equipment and maximum impact.',
    longDescription: `In this episode, we dive deep into the world of podcasting for beginners. We cover everything you need to know to get started, from selecting the right equipment to planning your content strategy.

We discuss microphone options for every budget, recording software that won't break the bank, and hosting platforms that make distribution easy. Plus, we share tips on how to find your unique voice and build an audience from scratch.

Whether you're looking to start a podcast as a hobby or with professional aspirations, this episode will give you the foundation you need to begin your podcasting journey.`,
    publicationDate: '2025-08-15T10:00:00Z',
    duration: 1845, // 30:45 in seconds
    audioFile: '/audio/ep001.mp3',
    coverImage: '/images/episodes/ep001.jpg',
    featured: true,
    showNotes: `## Equipment mentioned

- Blue Yeti microphone
- Audacity (free recording software)
- Zencastr (online recording platform)
- Libsyn and Anchor hosting options

## Resources

- [Podcasting Guide](https://example.com)
- [Equipment List](https://example.com/equipment)
- [Content Planning Template](https://example.com/template)`,
    category: 'Tutorial',
    tags: ['beginner', 'equipment', 'recording'],
    episodeNumber: 1,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Sarah Smith', 'Mike Williams'],
    socialLinks: {
      twitter:
        'https://twitter.com/share?text=Check out this episode on getting started with podcasting',
      facebook:
        'https://facebook.com/sharer/sharer.php?u=https://example.com/episodes/getting-started-with-podcasting',
    },
  },
  {
    id: 'ep002',
    slug: 'finding-your-podcasting-voice',
    title: 'Finding Your Podcasting Voice',
    description:
      'Discover techniques to develop your unique podcasting voice and style to stand out in a crowded market.',
    publicationDate: '2025-08-22T10:00:00Z',
    duration: 2130, // 35:30 in seconds
    audioFile: '/audio/ep002.mp3',
    coverImage: '/images/episodes/ep002.jpg',
    featured: false,
    category: 'Tutorial',
    tags: ['voice', 'style', 'branding'],
    episodeNumber: 2,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Voice Coach Patricia Lee'],
  },
  {
    id: 'ep003',
    slug: 'podcast-monetization-strategies',
    title: 'Podcast Monetization Strategies',
    description:
      'Explore different ways to monetize your podcast, from sponsorships to premium content and merchandise.',
    publicationDate: '2025-08-29T10:00:00Z',
    duration: 2340, // 39:00 in seconds
    audioFile: '/audio/ep003.mp3',
    coverImage: '/images/episodes/ep003.jpg',
    featured: false,
    category: 'Business',
    tags: ['monetization', 'sponsorship', 'business'],
    episodeNumber: 3,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
    guests: ['Marketing Expert Lisa Brown'],
  },
  {
    id: 'ep004',
    slug: 'interview-techniques-for-podcasters',
    title: 'Interview Techniques for Podcasters',
    description:
      'Master the art of conducting engaging interviews that keep your audience coming back for more.',
    publicationDate: '2025-09-05T10:00:00Z',
    duration: 1980, // 33:00 in seconds
    audioFile: '/audio/ep004.mp3',
    coverImage: '/images/episodes/ep004.jpg',
    featured: false,
    category: 'Skills',
    tags: ['interview', 'guests', 'techniques'],
    episodeNumber: 4,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Journalist Robert Chen'],
  },
  {
    id: 'ep005',
    slug: 'podcast-marketing-essentials',
    title: 'Podcast Marketing Essentials',
    description:
      'Learn effective strategies to promote your podcast and grow your audience across different platforms.',
    publicationDate: '2025-09-12T10:00:00Z',
    duration: 2520, // 42:00 in seconds
    audioFile: '/audio/ep005.mp3',
    coverImage: '/images/episodes/ep005.jpg',
    featured: false,
    category: 'Marketing',
    tags: ['marketing', 'growth', 'social media'],
    episodeNumber: 5,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
  },
  {
    id: 'ep006',
    slug: 'audio-editing-for-podcasters',
    title: 'Audio Editing for Podcasters',
    description:
      'A beginner-friendly guide to editing your podcast for professional sound quality.',
    publicationDate: '2025-09-19T10:00:00Z',
    duration: 2700, // 45:00 in seconds
    audioFile: '/audio/ep006.mp3',
    coverImage: '/images/episodes/ep006.jpg',
    featured: false,
    category: 'Technical',
    tags: ['editing', 'audio', 'production'],
    episodeNumber: 6,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Audio Engineer David Park'],
  },
  {
    id: 'ep007',
    slug: 'storytelling-in-podcasts',
    title: 'Storytelling in Podcasts',
    description:
      'Harness the power of storytelling to create compelling podcast episodes that resonate with listeners.',
    publicationDate: '2025-09-26T10:00:00Z',
    duration: 2250, // 37:30 in seconds
    audioFile: '/audio/ep007.mp3',
    coverImage: '/images/episodes/ep007.jpg',
    featured: false,
    category: 'Content',
    tags: ['storytelling', 'narrative', 'writing'],
    episodeNumber: 7,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Author Emma Wilson'],
  },
  {
    id: 'ep008',
    slug: 'podcast-seo-and-discoverability',
    title: 'Podcast SEO and Discoverability',
    description:
      'Optimize your podcast for search engines and improve discoverability on podcast platforms.',
    publicationDate: '2025-10-03T10:00:00Z',
    duration: 1920, // 32:00 in seconds
    audioFile: '/audio/ep008.mp3',
    coverImage: '/images/episodes/ep008.jpg',
    featured: false,
    category: 'Marketing',
    tags: ['SEO', 'discoverability', 'growth'],
    episodeNumber: 8,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
  },
  {
    id: 'ep009',
    slug: 'remote-podcast-recording',
    title: 'Remote Podcast Recording',
    description:
      'Best practices for recording high-quality podcast episodes with remote guests and co-hosts.',
    publicationDate: '2025-10-10T10:00:00Z',
    duration: 2040, // 34:00 in seconds
    audioFile: '/audio/ep009.mp3',
    coverImage: '/images/episodes/ep009.jpg',
    featured: false,
    category: 'Technical',
    tags: ['remote', 'recording', 'collaboration'],
    episodeNumber: 9,
    season: 1,
    hosts: ['Alex Johnson'],
  },
  {
    id: 'ep010',
    slug: 'podcast-analytics-and-metrics',
    title: 'Podcast Analytics and Metrics',
    description: 'Understanding podcast analytics and using data to improve your content strategy.',
    publicationDate: '2025-10-17T10:00:00Z',
    duration: 2160, // 36:00 in seconds
    audioFile: '/audio/ep010.mp3',
    coverImage: '/images/episodes/ep010.jpg',
    featured: false,
    category: 'Business',
    tags: ['analytics', 'metrics', 'data'],
    episodeNumber: 10,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
  },
  {
    id: 'ep011',
    slug: 'podcast-website-essentials',
    title: 'Podcast Website Essentials',
    description:
      'Create a professional website for your podcast that converts listeners into subscribers.',
    publicationDate: '2025-10-24T10:00:00Z',
    duration: 2280, // 38:00 in seconds
    audioFile: '/audio/ep011.mp3',
    coverImage: '/images/episodes/ep011.jpg',
    featured: false,
    category: 'Marketing',
    tags: ['website', 'design', 'conversion'],
    episodeNumber: 11,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Web Designer Olivia Garcia'],
  },
  {
    id: 'ep012',
    slug: 'podcast-networking-and-collaboration',
    title: 'Podcast Networking and Collaboration',
    description:
      'Build relationships with other podcasters and leverage collaborations to grow your audience.',
    publicationDate: '2025-10-31T10:00:00Z',
    duration: 1980, // 33:00 in seconds
    audioFile: '/audio/ep012.mp3',
    coverImage: '/images/episodes/ep012.jpg',
    featured: false,
    category: 'Growth',
    tags: ['networking', 'collaboration', 'community'],
    episodeNumber: 12,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
  },
  {
    id: 'ep013',
    slug: 'podcast-equipment-upgrade-guide',
    title: 'Podcast Equipment Upgrade Guide',
    description:
      'When and how to upgrade your podcasting equipment for better sound quality and production value.',
    publicationDate: '2025-11-07T10:00:00Z',
    duration: 2400, // 40:00 in seconds
    audioFile: '/audio/ep013.mp3',
    coverImage: '/images/episodes/ep013.jpg',
    featured: false,
    category: 'Technical',
    tags: ['equipment', 'upgrade', 'audio quality'],
    episodeNumber: 13,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Audio Specialist Thomas Wright'],
  },
  {
    id: 'ep014',
    slug: 'podcast-content-planning',
    title: 'Podcast Content Planning',
    description:
      'Develop a content strategy and editorial calendar to maintain consistency in your podcast.',
    publicationDate: '2025-11-14T10:00:00Z',
    duration: 2100, // 35:00 in seconds
    audioFile: '/audio/ep014.mp3',
    coverImage: '/images/episodes/ep014.jpg',
    featured: false,
    category: 'Content',
    tags: ['planning', 'strategy', 'consistency'],
    episodeNumber: 14,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
  },
  {
    id: 'ep015',
    slug: 'podcast-legal-considerations',
    title: 'Podcast Legal Considerations',
    description:
      'Navigate the legal aspects of podcasting, from copyright to music licensing and guest releases.',
    publicationDate: '2025-11-21T10:00:00Z',
    duration: 2580, // 43:00 in seconds
    audioFile: '/audio/ep015.mp3',
    coverImage: '/images/episodes/ep015.jpg',
    featured: false,
    category: 'Business',
    tags: ['legal', 'copyright', 'licensing'],
    episodeNumber: 15,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Entertainment Lawyer Sophia Martinez'],
  },
  {
    id: 'ep016',
    slug: 'podcast-audience-engagement',
    title: 'Podcast Audience Engagement',
    description:
      'Strategies to engage with your podcast audience and build a loyal community around your show.',
    publicationDate: '2025-11-28T10:00:00Z',
    duration: 2220, // 37:00 in seconds
    audioFile: '/audio/ep016.mp3',
    coverImage: '/images/episodes/ep016.jpg',
    featured: false,
    category: 'Community',
    tags: ['engagement', 'community', 'listeners'],
    episodeNumber: 16,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
  },
  {
    id: 'ep017',
    slug: 'podcast-distribution-platforms',
    title: 'Podcast Distribution Platforms',
    description:
      'Compare different podcast hosting and distribution platforms to find the best fit for your show.',
    publicationDate: '2025-12-05T10:00:00Z',
    duration: 2040, // 34:00 in seconds
    audioFile: '/audio/ep017.mp3',
    coverImage: '/images/episodes/ep017.jpg',
    featured: false,
    category: 'Technical',
    tags: ['distribution', 'hosting', 'platforms'],
    episodeNumber: 17,
    season: 1,
    hosts: ['Alex Johnson'],
  },
  {
    id: 'ep018',
    slug: 'podcast-branding-and-visual-identity',
    title: 'Podcast Branding and Visual Identity',
    description:
      'Create a strong brand and visual identity for your podcast to stand out in a crowded market.',
    publicationDate: '2025-12-12T10:00:00Z',
    duration: 2340, // 39:00 in seconds
    audioFile: '/audio/ep018.mp3',
    coverImage: '/images/episodes/ep018.jpg',
    featured: false,
    category: 'Marketing',
    tags: ['branding', 'design', 'identity'],
    episodeNumber: 18,
    season: 1,
    hosts: ['Alex Johnson'],
    guests: ['Brand Strategist Nina Thompson'],
  },
  {
    id: 'ep019',
    slug: 'podcast-accessibility',
    title: 'Podcast Accessibility',
    description:
      'Make your podcast more accessible to all listeners, including those with disabilities.',
    publicationDate: '2025-12-19T10:00:00Z',
    duration: 2160, // 36:00 in seconds
    audioFile: '/audio/ep019.mp3',
    coverImage: '/images/episodes/ep019.jpg',
    featured: false,
    category: 'Inclusivity',
    tags: ['accessibility', 'inclusion', 'transcripts'],
    episodeNumber: 19,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
    guests: ['Accessibility Consultant Ray Johnson'],
  },
  {
    id: 'ep020',
    slug: 'future-of-podcasting',
    title: 'The Future of Podcasting',
    description:
      'Explore emerging trends and technologies shaping the future of the podcasting industry.',
    publicationDate: '2025-12-26T10:00:00Z',
    duration: 2700, // 45:00 in seconds
    audioFile: '/audio/ep020.mp3',
    coverImage: '/images/episodes/ep020.jpg',
    featured: false,
    category: 'Industry',
    tags: ['future', 'trends', 'technology'],
    episodeNumber: 20,
    season: 1,
    hosts: ['Alex Johnson', 'Jamie Smith'],
    guests: ['Industry Analyst Kevin Lee', 'Tech Journalist Maya Patel'],
  },
];

export default episodes;
